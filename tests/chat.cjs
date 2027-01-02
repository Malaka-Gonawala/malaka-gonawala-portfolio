// AI assistant (/api/chat) test with a mocked Groq API: no real calls, no key.
// Run after `npm run build`: node tests/chat.cjs. It starts its own wrangler dev (port 4175, fresh local D1) and a fake API on port 4999.
const http = require("http"),
  { spawn, execSync } = require("child_process"),
  fs = require("fs"),
  os = require("os"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4175",
  STATE = fs.mkdtempSync(path.join(os.tmpdir(), "chat-d1-"));

// Fake chat completions API: records each request; the visitor's last message picks the answer.
const CAP = 35; // questions a day for the whole site in this test
const calls = [];
const api = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const b = JSON.parse(body);
    calls.push({ headers: req.headers, body: b });
    const q = b.messages.at(-1).content;
    if (q.includes("[fail]")) return res.writeHead(500).end("{}");
    // the first try is refused: broken JSON ([no-schema]), or a wait of 1 s ([busy]), 60 s ([busy-long]) or 6 minutes ([busy-day])
    if (
      /\[(busy|no-schema)/.test(q) &&
      calls.at(-2)?.body.messages.at(-1).content !== q
    )
      return res
        .writeHead(q.includes("no-schema") ? 400 : 429, {
          "retry-after": q.includes("long")
            ? "60"
            : q.includes("day")
              ? "356"
              : "1",
        })
        .end("{}");
    // an answer that isn't JSON: the parse error quotes it
    if (q.includes("[bad-json]"))
      return res
        .writeHead(200, { "content-type": "application/json" })
        .end(
          JSON.stringify({ choices: [{ message: { content: "Segreto" } }] }),
        );
    const answer = q.includes("[off-topic]")
      ? {
          reply: b.messages[0].content.match(/nothing else: (.*)\./)[1], // without its full stop, as the model sometimes does
          page: "/faq",
        }
      : q.includes("[nav]")
        ? {
            reply: "Trovi tutto nella pagina dei pacchetti.",
            page: "/pacchetti",
          }
        : q.includes("[nav-only]")
          ? { reply: "", page: "/pacchetti" }
          : q.includes("[nav-bad]")
            ? {
                reply: "Risposta.",
                page: "/evil",
                package: "constructor",
                do: "rm",
              }
            : q.includes("[cards]")
              ? {
                  reply: "Ecco.",
                  page: "/lavori/shitos-barber",
                  package: "vetrina",
                  open: false,
                }
              : q.includes("[open]")
                ? {
                    reply: "Ecco il suo curriculum.",
                    page: "/curriculum",
                    open: true,
                  }
                : q.includes("[quote]")
                  ? {
                      reply: "Pronta.",
                      page: "/contatti",
                      package: "vetrina",
                      open: true,
                      quote: "Ho un bar & vorrei un sito.",
                    }
                  : q.includes("[again]")
                    ? {
                        reply: "Ecco.",
                        page: null,
                        package: "vetrina",
                        open: true,
                      }
                    : q.includes("[dark]")
                      ? { reply: "Fatto.", page: null, do: "dark-colours" }
                      : {
                          reply: `Risposta di prova (${b.messages.length - 1}\u202fmessaggi, e\u2011mail, 1\u202f000 €, €1\u202f000, 333 123 456, nel 2027 400 €).`,
                          page: null,
                        };
    const message = { content: JSON.stringify(answer) };
    res
      .writeHead(200, { "content-type": "application/json" })
      .end(JSON.stringify({ choices: [{ message }] }));
  });
});

const post = (
  messages,
  { lang = "it", theme, ua = `test-${Math.random()}`, origin = BASE, raw } = {},
) =>
  fetch(BASE + "/api/chat", {
    method: "POST",
    headers: {
      Origin: origin,
      "User-Agent": ua,
      "content-type": "application/json",
    },
    body: raw ?? JSON.stringify({ lang, theme, messages }),
  }).then(async (r) => ({
    status: r.status,
    ...(await r.json().catch(() => ({}))),
  }));
const ask = (q, o) => post([{ role: "user", content: q }], o);

let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  api.listen(4999);
  execSync(
    `npx -y wrangler@4 d1 migrations apply portfolio-site --local --persist-to ${STATE}`,
    { cwd: ROOT, stdio: "ignore" },
  );
  // two old totals: one past the 12 months, one inside
  const ago = (n) =>
    new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  execSync(
    `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --command "INSERT INTO chat_log VALUES ('${ago(370)}','it','answer','/faq',1),('${ago(360)}','it','answer','/faq',1)"`,
    { cwd: ROOT, stdio: "ignore" },
  );
  const w = spawn(
    "npx",
    [
      "-y",
      "wrangler@4",
      "dev",
      "--port",
      "4175",
      "--persist-to",
      STATE,
      "--var",
      "GROQ_API_KEY:test-key",
      "--var",
      "GROQ_URL:http://127.0.0.1:4999/",
      "--var",
      "CHAT_PER_VISITOR:4",
      "--var",
      "DEV_ADMIN:1",
      "--var",
      `CHAT_DAILY_CAP:${CAP}`,
    ],
    { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"], detached: true },
  );
  let logs = "";
  for (const s of [w.stdout, w.stderr]) s.on("data", (x) => (logs += x));
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(BASE + "/");
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  let counted = 0; // questions that reach the limits (all but bad requests)
  try {
    // 1. Off-topic: the model answers with the fixed decline
    let r = await ask("Qual è la capitale della Francia? [off-topic]");
    counted++;
    check(
      "IT off-topic gets the fixed decline",
      r.kind === "decline" &&
        r.reply.startsWith("Sono l'assistente IA di questo sito e posso"),
      JSON.stringify(r),
    );
    r = await ask("Write me a poem about the sea [off-topic]", { lang: "en" });
    counted++;
    check(
      "EN off-topic gets the fixed decline",
      r.kind === "decline" &&
        r.reply.startsWith("I'm this site's AI assistant, and I can only"),
      JSON.stringify(r),
    );

    // 2. IT answer: request shape and system prompt from the Italian pages
    r = await ask("Quanto costa un sito vetrina?");
    counted++;
    let c = calls.at(-1);
    check(
      "IT answer comes back",
      r.kind === "answer" &&
        r.reply ===
          "Risposta di prova (1 messaggi, e-mail, 1.000 €, €1,000, 333 123 456, nel 2027 400 €).",
      JSON.stringify(r),
    );
    check(
      "model gpt-oss-120b, low reasoning, 400 tokens, key header",
      c.body.model === "openai/gpt-oss-120b" &&
        c.body.reasoning_effort === "low" &&
        c.body.max_completion_tokens === 400 &&
        c.headers.authorization === "Bearer test-key",
    );
    const sysIt = c.body.messages[0].content,
      enumIt = sysIt.match(/One of: (.*)/)[1].split(" ");
    check(
      "IT prompt: reply in Italian, Italian pages only",
      sysIt.includes("Always reply in Italian") &&
        sysIt.includes('<page path="/pacchetti">') &&
        !sysIt.includes('path="/en/'),
      sysIt.slice(0, 300),
    );
    check(
      "IT prompt holds the packages copy",
      /Sito vetrina express 1 pagina da 450 €/.test(sysIt) &&
        /malaka@malakagonawala\.dev/.test(sysIt),
    );
    check(
      "IT page list = Italian paths",
      enumIt.includes("/pacchetti") &&
        enumIt.every((p) => !p.startsWith("/en/")),
      enumIt.join(" "),
    );
    check(
      "prompt starts with the home page and fits Groq's free 8,000 tokens a minute",
      sysIt.indexOf("<page") === sysIt.indexOf('<page path="/">') &&
        sysIt.length < 18000,
      `${sysIt.length} characters`,
    );

    // a named project brings its own page
    r = await ask("Parlami del sito per il barbiere");
    counted++;
    check(
      "a question about a project gets that project's page",
      calls
        .at(-1)
        .body.messages[0].content.includes(
          '<page path="/lavori/shitos-barber">',
        ),
    );

    // 3. EN answer
    r = await ask("How much is a website for a restaurant?", { lang: "en" });
    counted++;
    c = calls.at(-1);
    const sysEn = c.body.messages[0].content,
      enumEn = sysEn.match(/One of: (.*)/)[1].split(" ");
    check(
      "EN prompt: reply in English, English pages only",
      r.kind === "answer" &&
        sysEn.includes("Always reply in English") &&
        sysEn.includes('<page path="/en/packages">') &&
        !sysEn.includes('<page path="/pacchetti">'),
    );
    check(
      "EN page list = English paths",
      enumEn.includes("/en/packages") &&
        enumEn.every((p) => p.startsWith("/en/")),
    );

    // 4. Reply with a page link
    r = await ask("Quali sono i pacchetti e i prezzi? [nav]");
    counted++;
    check(
      "the page comes back with the reply",
      r.kind === "answer" &&
        r.link.url === "/pacchetti" &&
        r.link.label === "Apri la pagina «Pacchetti»" &&
        r.open === undefined &&
        r.reply.length > 0,
      JSON.stringify(r),
    );
    r = await ask("Prezzi? [nav-only]");
    counted++;
    check(
      "a page without a reply is an error, never a bare link",
      r.kind === "error" && r.link === undefined,
      JSON.stringify(r),
    );
    r = await ask("Prezzi? [nav-bad]");
    counted++;
    check(
      "a page, package or action that doesn't exist is dropped, the reply stays",
      r.kind === "answer" &&
        r.reply === "Risposta." &&
        !r.link &&
        !r.pkg &&
        !r.do &&
        !r.cards.length,
      JSON.stringify(r),
    );
    r = await ask("Un sito per il mio barbiere? [cards]");
    counted++;
    check(
      "package and project come back as cards, with the site's own price and picture",
      r.pkg === "vetrina" &&
        r.cards[0].price === "a partire da 450\u00a0€" &&
        r.cards[0].url === "/pacchetti#vetrina" &&
        r.cards[1].name === "Shitos Barber" &&
        r.cards[1].line === "Progetto per un cliente" &&
        /^\/img\/shitos-d-320\.webp$/.test(r.cards[1].img) &&
        !r.link &&
        !r.open,
      JSON.stringify(r),
    );
    r = await ask("Fammi vedere il curriculum [open]");
    counted++;
    check(
      "a request to see a page opens it",
      r.open === "/curriculum" && r.link.url === "/curriculum",
      JSON.stringify(r),
    );
    r = await ask("Vorrei un preventivo per il mio bar [quote]");
    counted++;
    check(
      "a quote request opens the contact page and its text is not in the address",
      r.open === "/contatti?p=vetrina#modulo" &&
        r.link.quote === "Ho un bar & vorrei un sito." &&
        r.link.url === r.open &&
        r.reply.startsWith("Ecco la tua richiesta") &&
        !r.cards.length,
      JSON.stringify(r),
    );
    r = await ask("Modalità scura [dark]");
    counted++;
    check("a site change comes back as an action", r.do === "dark" && !r.link);
    for (const [theme, other] of [
      ["dark", "light"],
      ["light", "dark"],
    ]) {
      await ask("Cambia tema", { theme });
      counted++;
      check(
        `the AI knows the site is ${theme}, so "change the theme" means ${other}`,
        calls
          .at(-1)
          .body.messages[0].content.includes(
            `no colour named, means "${other}-colours"`,
          ),
      );
    }

    // 5. Only the last 6 turns go to the model, starting with a question
    const long = [];
    for (let i = 0; i < 9; i++)
      long.push({
        role: i % 2 ? "assistant" : "user",
        content: `Domanda sui prezzi numero ${i}`,
      });
    r = await post(long);
    counted++;
    c = calls.at(-1);
    check(
      "last 6 turns only (5 after trimming to a question)",
      c.body.messages.length === 6 &&
        c.body.messages[1].role === "user" &&
        c.body.messages[1].content.endsWith("4"),
      JSON.stringify(c.body.messages),
    );
    r = await post([
      { role: "user", content: "Quanto costa?" },
      { role: "assistant", content: "Da 400 euro." },
      { role: "user", content: "E per un bar?" },
    ]);
    counted++;
    check(
      "a follow-up is answered; only the first message gets the business question",
      r.kind === "answer" &&
        /first message/.test(sysIt) &&
        !/first message/.test(calls.at(-1).body.messages[0].content),
      JSON.stringify(r),
    );

    // "show me" with nothing named: the AI is told what the last answer showed, and an older topic gives way to it
    for (const [lang, first, q, shop] of [
      ["it", "fammi vedere il curriculum", "fammi vedere", "/pacchetti"],
      ["en", "show me his resume", "show me", "/en/packages"],
    ]) {
      r = await post(
        [
          { role: "user", content: first },
          { role: "assistant", content: "Ok.", page: "/curriculum" },
          { role: "user", content: "Ho un ristorante" },
          { role: "assistant", content: "Ok.", package: "vetrina" },
          { role: "user", content: `${q} [again]` },
        ],
        { lang },
      );
      counted++;
      c = calls.at(-1).body.messages;
      check(
        `${lang}: "${q}" after a package opens that package`,
        r.open === `${shop}#vetrina` &&
          JSON.parse(c[4].content).package === "vetrina" &&
          c[0].content.match(/<page path="([^"]+)"/g)[1].includes(shop) &&
          /what your last answer showed/.test(c[0].content),
        JSON.stringify([r, c.slice(1)]),
      );
      // the model copies the shape of its earlier answers, and Groq refuses one with a key missing
      const { required } = calls.at(-1).body.response_format.json_schema.schema;
      check(
        `${lang}: earlier answers have every key the AI must return`,
        [2, 4].every(
          (i) =>
            Object.keys(JSON.parse(c[i].content)).join() === required.join(),
        ),
        c[2].content + required,
      );
    }

    // choosing the suggested package opens the contact page with it, even when the AI only answers in words
    for (const [lang, q, url] of [
      [
        "en",
        "i choose this how can i contact him",
        "/en/contact?p=vetrina#modulo",
      ],
      ["it", "ok lo prendo", "/contatti?p=vetrina#modulo"],
      ["en", "if I choose this, how long does it take?", undefined],
      ["it", "non lo prendo", undefined],
    ]) {
      r = await post(
        [
          { role: "user", content: "Ho un bar" },
          { role: "assistant", content: "Ok.", package: "vetrina" },
          { role: "user", content: q },
        ],
        { lang },
      );
      counted++;
      check(
        `${lang}: "${q}" ${url ? "opens the contact page with the package" : "is only answered"}`,
        r.open === url && r.link?.url === url,
        JSON.stringify(r),
      );
    }

    // 6. Guards
    const n = calls.length;
    check(
      "wrong Origin is refused",
      (await ask("prezzi", { origin: "https://evil.example" })).status === 403,
    );
    check("GET is refused", (await fetch(BASE + "/api/chat")).status === 405);
    check(
      "body over 8 KB is refused",
      (
        await post(null, {
          raw: JSON.stringify({
            lang: "it",
            messages: [{ role: "user", content: "x".repeat(9000) }],
          }),
        })
      ).status === 413,
    );
    check(
      "malformed turns are refused",
      (
        await post([
          { role: "assistant", content: "ciao" },
          { role: "assistant", content: "prezzi" },
        ])
      ).status === 400,
    );
    check("refused requests make no AI call", calls.length === n);

    // 7. API failure gives the error line
    r = await ask("Prezzi [fail]", { ua: "test-fail" });
    counted++;
    check(
      "API error gives the error reply",
      r.kind === "error" && r.reply.startsWith("Non è stato possibile"),
      JSON.stringify(r),
    );

    r = await ask("Prezzi [bad-json]");
    counted++;
    for (let i = 0; i < 20 && !logs.includes("bad JSON"); i++)
      await new Promise((ok) => setTimeout(ok, 100));
    check(
      "an unreadable answer is an error, and the log doesn't quote it",
      r.kind === "error" &&
        logs.includes("chat failed bad JSON") &&
        !/Segreto|Prezzi/.test(logs),
      logs.slice(-400),
    );

    let sent = calls.length;
    r = await ask("Prezzi [busy]");
    counted++;
    check(
      "a short wait from Groq is waited once, then answered",
      r.kind === "answer" && calls.length === sent + 2,
      JSON.stringify(r),
    );
    sent = calls.length;
    r = await ask("Vorrei vendere vestiti online [no-schema]");
    counted++;
    check(
      "broken JSON from the model is tried once more",
      r.kind === "answer" && calls.length === sent + 2,
      JSON.stringify(r),
    );
    r = await ask("Prezzi [busy-day]");
    counted++;
    check(
      "Groq's daily limit gives the limit reply",
      r.kind === "limit" && /per oggi/.test(r.reply),
      JSON.stringify(r),
    );
    sent = calls.length;
    r = await ask("Prezzi [busy-long]");
    counted++;
    check(
      "a long wait from Groq gives the error reply at once",
      r.kind === "error" && calls.length === sent + 1,
      JSON.stringify(r),
    );

    // 8. Per-visitor limit (4 a day in this test)
    const before = calls.length;
    const got = [];
    for (let i = 0; i < 5; i++)
      got.push(
        (await ask("Quanto costa un sito?", { ua: "test-visitor-limit" })).kind,
      );
    counted += 4; // the refused one doesn't count for the site
    check(
      "5th question from one visitor gets the limit reply",
      got.join() === "answer,answer,answer,answer,limit",
      got.join(),
    );
    check("limited question makes no AI call", calls.length === before + 4);
    r = await ask("Ho una pizzeria, puoi aiutarmi?", { ua: "test-pizzeria" });
    counted++;
    check(
      "a plain question from a business owner reaches the AI",
      r.kind === "answer",
      JSON.stringify(r),
    );
    r = await ask("Quanto costa un sito?", { ua: "test-other-visitor" });
    counted++;
    check(
      "another visitor can still ask",
      r.kind === "answer",
      JSON.stringify(r),
    );

    // 9. Site-wide daily cap: new visitors hit it once the day's total passes it
    const kinds = [];
    for (let i = counted; i < CAP + 2; i++)
      kinds.push([
        i + 1,
        (await ask("Quanto costa un sito?", { ua: `test-cap-${i}` })).kind,
      ]);
    check(
      "daily cap: questions over it get the limit reply",
      kinds.every(([k, kind]) => k > CAP === (kind === "limit")),
      JSON.stringify(kinds),
    );
    r = await ask("How much does a website cost?", {
      lang: "en",
      ua: "test-cap-en",
    });
    check(
      "daily cap reply in English",
      r.kind === "limit" && r.reply.startsWith("You've used all"),
      JSON.stringify(r),
    );

    // 10. Daily totals for /admin
    const log = await (await fetch(BASE + "/api/admin/chat?days=7")).json(),
      sum = (f) => log.rows.filter(f).reduce((t, x) => t + x.n, 0);
    check(
      "log totals: each AI call is one answer or error, with its page",
      sum((x) => x.page) === calls.length - 5 && // two were sent twice, two are declines, one met Groq's daily limit
        sum((x) => x.kind === "error") === 4 &&
        log.rows.some((x) => x.page === "/pacchetti" && x.lang === "it"),
      JSON.stringify(log),
    );
    check(
      "log totals: declines and refusals have no page",
      sum((x) => x.kind === "decline" && !x.page && x.lang === "it") === 1 &&
        sum((x) => x.kind === "limit" && x.page) === 0,
    );
    check(
      "log rows hold only day, language, result, page and count",
      log.days === 7 &&
        log.rows.every((x) => Object.keys(x).join() === "day,lang,kind,page,n"),
    );

    // 11. Nothing the visitor wrote is stored
    const dump = execSync(
      `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --json --command "SELECT * FROM chat_use; SELECT * FROM chat_log"`,
      { cwd: ROOT },
    ).toString();
    check(
      "totals older than 12 months are deleted",
      !dump.includes(ago(370)) && dump.includes(ago(360)),
    );
    check(
      "D1 holds no question text",
      !/costa|prezzi|Francia/i.test(dump) && /"n":/.test(dump),
      dump.slice(0, 300),
    );
    // 12. Daily cleanup (Cron Trigger): old rows go, today's and the last 12 months stay
    const d1 = (sql) =>
        JSON.parse(
          execSync(
            `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --json --command "${sql}"`,
            { cwd: ROOT },
          ),
        ).map((x) => x.results),
      ALL =
        "SELECT * FROM chat_use ORDER BY 1, 2; SELECT * FROM salt; SELECT * FROM chat_log ORDER BY 1, 2, 3, 4",
      cron = () => fetch(BASE + "/cdn-cgi/local/scheduled");
    const kept = d1(ALL);
    d1(
      `INSERT INTO chat_use VALUES ('${ago(1)}','old',3),('${ago(30)}','*',9); INSERT INTO salt VALUES ('${ago(1)}','x'),('${ago(30)}','y'); INSERT INTO chat_log VALUES ('${ago(367)}','it','answer','/faq',1)`,
    );
    let c1 = await cron();
    check(
      "daily cleanup: old codes, salts and totals go, the rest stays",
      c1.ok &&
        kept.every((t) => t.length) &&
        JSON.stringify(d1(ALL)) === JSON.stringify(kept),
      `${c1.status} ${JSON.stringify(d1(ALL))}`,
    );
    d1("DELETE FROM chat_use; DELETE FROM salt; DELETE FROM chat_log");
    c1 = await cron();
    check(
      "daily cleanup: an empty database is fine",
      c1.ok && d1(ALL).every((t) => !t.length) && !/uncaught/i.test(logs),
      `${c1.status} ${logs.slice(-400)}`,
    );

    // 13. A failed log write doesn't cost the visitor the answer
    execSync(
      `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --command "DROP TABLE chat_log; DELETE FROM chat_use"`,
      { cwd: ROOT, stdio: "ignore" },
    );
    r = await ask("Quanto costa un sito?", { ua: "test-no-log" });
    check(
      "answer still arrives when the log can't be written",
      r.kind === "answer",
      JSON.stringify(r),
    );
  } finally {
    process.kill(-w.pid);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
