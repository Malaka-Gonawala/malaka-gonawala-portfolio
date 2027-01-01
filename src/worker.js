// /api/contact (contact form), /api/chat (AI assistant, chat.js), /api/admin/* (admin.js), and the first-visit language redirect for HTML pages. Everything else is served from dist/ as static assets.
// MAIL_TO (a verified Email Routing destination) is a secret set in the Cloudflare dashboard.
import { admin, panel, verified } from "./admin.js";
import { chat, old } from "./chat.js";
import { newCode, oldCodes, withCode } from "./code.js";
import { saveVisits, saveScores } from "./stats.js";

const ok = (status = 200) =>
  Response.json({ success: status === 200 }, { status });

// Anonymous visitor id for one day (assistant limits): SHA-256 of IP + browser + day + that day's random salt. The raw IP is never stored, and older salts are deleted (old() in chat.js).
async function visitor(req, db) {
  const day = new Date().toISOString().slice(0, 10);
  const [, salt] = await db.batch([
    db
      .prepare("INSERT OR IGNORE INTO salt VALUES (?, ?)")
      .bind(day, crypto.randomUUID()),
    db.prepare("SELECT s FROM salt WHERE day = ?").bind(day),
  ]);
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(
      (req.headers.get("CF-Connecting-IP") || "") +
        (req.headers.get("User-Agent") || "") +
        day +
        salt.results[0].s,
    ),
  );
  const vid = [...new Uint8Array(hash)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
  return { day, vid };
}

/* A first visit (no mg-lang cookie) goes to the same page in the language the browser ranks higher of IT and EN; other languages get EN.
   No Accept-Language header (crawlers) or a bot user agent: no redirect, so search engines see every page as it is. */
const page = async (req, env, url) => {
  const h = req.headers;
  // the bare address, opened from outside the site, comes up in the language chosen last time
  if (
    url.pathname === "/" &&
    !/^(same-origin)?$/.test(h.get("Sec-Fetch-Site") || "") && // missing on iPhones before iOS 16.4: no redirect, or the logo on an Italian page would open the English home
    /(^|;\s*)mg-lang=en/.test(h.get("Cookie") || "")
  )
    return new Response(null, {
      status: 302,
      headers: { Location: "/en/" + url.search, Vary: "Cookie" },
    });
  const res = await env.ASSETS.fetch(req),
    al = h.get("Accept-Language");
  if (
    res.status !== 200 ||
    !al ||
    url.search === "?it" || // Google's nightly page test (stats.js)
    /(^|;\s*)mg-lang=/.test(h.get("Cookie") || "") ||
    /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|whatsapp|inspectiontool/i.test(
      h.get("User-Agent") || "",
    )
  )
    return res;
  const tags = al
      .split(",")
      .map((s) => s.trim().split(";q="))
      .filter(([, q = 1]) => +q > 0)
      .sort((a, b) => (b[1] ?? 1) - (a[1] ?? 1))
      .map(([t]) => t.slice(0, 2).toLowerCase()),
    rank = (l) => tags.indexOf(l) + 1 || 99,
    want = rank("it") < rank("en") ? "it" : "en";
  if (want === (/^\/en(\/|$)/.test(url.pathname) ? "en" : "it")) return res;
  const alt = (await res.clone().text()).match(
    `hrefLang="${want}" href="([^"]+)"`,
  )?.[1];
  if (!alt) return res;
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL(alt).pathname + url.search,
      "Set-Cookie": `mg-lang=${want}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,
      Vary: "Accept-Language, Cookie",
    },
  });
};

export default {
  // daily Cron Trigger (wrangler.jsonc): old assistant and contact form data goes even on days when nobody writes anything; then the numbers for /admin. One failure never stops the others
  async scheduled(_, env) {
    const bad = (
      await Promise.allSettled([
        env.DB.batch([...old(env.DB), ...oldCodes(env.DB)]),
        saveVisits(env),
        saveScores(env),
      ])
    ).filter((r) => r.reason);
    bad.forEach((r) => console.error("nightly job failed", r.reason.message));
    if (bad.length) throw bad[0].reason; // Cloudflare lists the run as failed
  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // /admin: only through Cloudflare Access; anyone else gets the ordinary 404 page, so nothing shows that it exists
    if (url.pathname.startsWith("/admin")) {
      const who = await verified(req, env, url);
      if (who) return panel(req, env, url, who);
      const r = await env.ASSETS.fetch(new URL("/404", url));
      return new Response(r.body, { status: 404, headers: r.headers });
    }
    if (!url.pathname.startsWith("/api/")) return page(req, env, url);
    if (url.pathname.startsWith("/api/admin/")) return admin(req, env, url);
    if (!["/api/contact", "/api/chat"].includes(url.pathname)) return ok(404);
    if (req.method !== "POST") return ok(405);
    if (req.headers.get("Origin") !== url.origin) return ok(403);
    if (url.pathname === "/api/chat") return chat(req, env, url, visitor, ctx);

    let f;
    try {
      f = await req.formData();
    } catch {
      return ok(400);
    }
    // the limits are the maxlength values on the contact page
    const v = (k, max) =>
      String(f.get(k) || "")
        .replace(/\r\n/g, "\n") // a form sends each new line as two characters: count it as one, like maxlength does
        .trim()
        .slice(0, max);
    if (f.get("botcheck")) return ok(); // honeypot: pretend it worked
    const name = v("name", 100).replace(/\s+/g, " "),
      email = v("email", 200),
      message = v("message", 5000).replace(/<\/?[a-z][^<>]*>/gi, ""); // tags a sender types never show up in the email
    if (
      !name ||
      !message ||
      !/^(?!.*\.\.)[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(\.[a-z\d-]+)+$/i.test(
        email,
      )
    )
      return ok(400);

    // first the code goes to the visitor's address, then the same form comes back with it (code.js)
    const en = /\/en(\/|$)/.test(
        new URL(req.headers.get("Referer") || url).pathname,
      ),
      code = v("code", 20).replace(/\D/g, "");
    if (!code) return ok(await newCode(req, env, email, en));

    const tipo = v("tipo", 100).replace(/\s+/g, " "),
      sito = v("sito", 300),
      o = { timeZone: "Europe/Rome" },
      now = new Date(),
      when = `${now.toLocaleDateString("it-IT", { ...o, dateStyle: "full" })} alle ${now.toLocaleTimeString("it-IT", { ...o, timeStyle: "short" })}`;
    /* a short letter Malaka can read at a glance: who, what they need, their site, then their own words */
    const rows = [
      ["Cosa cerca", tipo || "Non l'ha indicato"],
      [
        "Sito attuale",
        !sito || /^(no|nessuno|none|non ce l'ho|niente)\.?$/i.test(sito)
          ? "Non ha ancora un sito"
          : sito,
      ],
      ["Email", `${email} (basta premere Rispondi)`],
      [
        "Lingua della pagina",
        en ? "inglese (rispondi in inglese)" : "italiano",
      ],
    ];
    const intro = `${name} ti ha scritto dal modulo di contatto del sito ${when}.`,
      end = "Ricorda: hai promesso una risposta entro 24 ore.",
      esc = (x) => x.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const send = async () => {
      try {
        await env.EMAIL.send({
          to: env.MAIL_TO,
          from: {
            email: "malaka@malakagonawala.dev",
            name: "Malaka Gonawala",
          },
          replyTo: { email, name },
          subject: `Nuova richiesta da ${name}${tipo ? ` · ${tipo}` : ""}`,
          text: `${intro}\n\n${rows.map(([k, x]) => `${k}: ${x}`).join("\n")}\n\nIl suo messaggio:\n\n${message}\n\n${end}`,
          html: `<div style="font:16px/1.5 system-ui,sans-serif;max-width:36rem"><p>${esc(intro)}</p><table style="border-collapse:collapse">${rows.map(([k, x]) => `<tr><th style="text-align:left;padding:4px 16px 4px 0;color:#666;font-weight:normal">${k}</th><td style="padding:4px 0">${esc(x)}</td></tr>`).join("")}</table><p style="margin:24px 0 4px;color:#666">Il suo messaggio:</p><blockquote style="margin:0;padding:12px 16px;border-left:3px solid #b30000;background:#f6f1e6;white-space:pre-wrap">${esc(message)}</blockquote><p style="color:#666">${end}</p></div>`,
        });
      } catch (e) {
        console.error("send failed", e.code, e.message);
        return false;
      }
      return true;
    };
    return ok(await withCode(env, email, code, send));
  },
};
