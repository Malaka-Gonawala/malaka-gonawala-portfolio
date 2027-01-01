// The contact form's email check: a 6-digit code goes to the visitor's address (Resend, free plan: 100 emails a UTC day), and each address can send 3 messages in 7 days.
// Secret: RESEND_KEY. Var: RESEND_URL (local tests only).
const WEEK = 3, // messages per address in 7 days
  PER_MAIL = 5, // codes per address in 24 hours
  PER_IP = 10, // codes per IP address and UTC day
  PER_DAY = 90, // codes for the whole site per UTC day, under Resend's 100
  MINUTES = 15, // how long a code works
  TRIES = 5; // wrong codes before a new one is needed

// What the Privacy page promises to delete, run by the daily Cron Trigger (worker.js)
export const oldCodes = (db) =>
  [
    "DELETE FROM form_code WHERE at < unixepoch() - 86400",
    "DELETE FROM form_sent WHERE at < unixepoch() - 604800",
  ].map((q) => db.prepare(q));

// A code that can't be turned back into the address without the secret
const tag = async (env, x) => {
  const enc = new TextEncoder(),
    key = await crypto.subtle.importKey(
      "raw",
      enc.encode(env.RESEND_KEY),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    );
  return [
    ...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(x))),
  ]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};
// anna+1@… is the same inbox as anna@…, and Gmail also ignores dots
const inbox = (email) => {
  const at = email.lastIndexOf("@"),
    host = email
      .slice(at + 1)
      .toLowerCase()
      .replace(/^googlemail\.com$/, "gmail.com"),
    name = email.slice(0, at).toLowerCase().replace(/\+.*/, "");
  return `${host === "gmail.com" ? name.replace(/\./g, "") : name}@${host}`;
};

const full = async (db, id) =>
  (
    await db
      .prepare(
        "SELECT count(*) n FROM form_sent WHERE id = ? AND at > unixepoch() - 604800",
      )
      .bind(id)
      .first()
  ).n >= WEEK;

// Sends a new code. 428: sent (not a 2xx, so a page from before the codes never takes it for "message delivered"), 429: 3 messages this week already, 503: too many codes asked, 502: the email didn't leave
export async function newCode(req, env, email, en) {
  const db = env.DB,
    id = await tag(env, inbox(email));
  if (await full(db, id)) return 429;
  const ip = req.headers.get("CF-Connecting-IP") || "",
    day = new Date().toISOString().slice(0, 10),
    // one home or office shares the first half of an IPv6 address
    who = await tag(
      env,
      day +
        (ip.includes(":")
          ? ip.replace("::", ":0:0:0:0:").split(":").slice(0, 4).join(":")
          : ip),
    ),
    code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(
      6,
      "0",
    );
  const row = await db
    .prepare(
      `INSERT INTO form_code (id, who, code, at) SELECT ?1, ?2, ?3, unixepoch()
       WHERE (SELECT count(*) FROM form_code WHERE id = ?1 AND at > unixepoch() - 86400) < ${PER_MAIL}
         AND (SELECT count(*) FROM form_code WHERE who = ?2) < ${PER_IP}
         AND (SELECT count(*) FROM form_code WHERE at >= unixepoch('now', 'start of day')) < ${PER_DAY}
       RETURNING rowid r`,
    )
    .bind(id, who, await tag(env, id + code)) // the code itself isn't stored either
    .first();
  if (!row) return 503;
  // nothing the visitor typed goes in this email: it can reach someone who never asked for it
  const r = await fetch(env.RESEND_URL || "https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${env.RESEND_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Malaka Gonawala <malaka@malakagonawala.dev>",
      to: [email],
      subject: en
        ? `${code} is the code to write to Malaka`
        : `${code} è il codice per scrivere a Malaka`,
      text: en
        ? `Hi,\n\nyour code is ${code}. Type it in the chat on the contact page to send me your message. It works for ${MINUTES} minutes.\n\nIf you didn't ask for it, ignore this email: no message is sent without the code.\n\nMalaka Gonawala\nmalakagonawala.dev`
        : `Ciao,\n\nil tuo codice è ${code}. Scrivilo nella chat della pagina Contatti per inviarmi il messaggio. Vale ${MINUTES} minuti.\n\nSe non l'hai chiesto tu, ignora questa email: senza il codice non parte nessun messaggio.\n\nMalaka Gonawala\nmalakagonawala.dev`,
    }),
  }).catch((e) => ({ status: e.name }));
  if (r.ok) return 428;
  console.error("code not sent", r.status);
  // it never arrived, so it doesn't count for that address (it still does for the connection and the day)
  await db
    .prepare("UPDATE form_code SET id = '' WHERE rowid = ?")
    .bind(row.r)
    .run();
  return 502;
}

// Checks the code, then runs send() and counts the message. 200, 422: wrong or old code, 429: 3 messages this week already, 502: not sent
export async function withCode(env, email, code, send) {
  const db = env.DB,
    id = await tag(env, inbox(email)),
    hash = await tag(env, id + code);
  // only the newest code counts; a wrong try is counted and the right code is used up in the same step, so it can't send twice
  const row = await db
    .prepare(
      `UPDATE form_code SET tries = CASE code WHEN ?2 THEN 99 ELSE tries + 1 END
       WHERE rowid = (SELECT max(rowid) FROM form_code WHERE id = ?1) AND tries < ${TRIES} AND at > unixepoch() - ${MINUTES * 60}
       RETURNING rowid r, code`,
    )
    .bind(id, hash)
    .first();
  if (row?.code !== hash) return 422;
  // the message takes its place in the week before it leaves, so two at once can't both be the third
  const place = await db
    .prepare(
      `INSERT INTO form_sent SELECT ?1, unixepoch()
       WHERE (SELECT count(*) FROM form_sent WHERE id = ?1 AND at > unixepoch() - 604800) < ${WEEK} RETURNING rowid r`,
    )
    .bind(id)
    .first();
  if (!place) return 429;
  if (await send()) return 200;
  // not sent: the place in the week is free again and the same code still works
  await db.batch([
    db.prepare("DELETE FROM form_sent WHERE rowid = ?").bind(place.r),
    db.prepare("UPDATE form_code SET tries = 0 WHERE rowid = ?").bind(row.r),
  ]);
  return 502;
}
