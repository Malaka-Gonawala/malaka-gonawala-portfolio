// AI assistant (/api/chat) test with a mocked Anthropic API: no real calls, no key.
// Run after `npm run build`: node tests/chat.cjs. It starts its own wrangler dev (port 4175, fresh local D1) and a fake API on port 4999.
const http = require("http"),
  { spawn, execSync } = require("child_process"),
  fs = require("fs"),
  os = require("os"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4175",
  STATE = fs.mkdtempSync(path.join(os.tmpdir(), "chat-d1-"));

// Fake Messages API: records each request; the visitor's last message picks the answer.
const calls = [];
const api = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const b = JSON.parse(body);
    calls.push({ headers: req.headers, body: b });
    const q = b.messages.at(-1).content,
      text = (t) => ({ type: "text", text: t });
    if (q.includes("[fail]")) return res.writeHead(500).end("{}");
    const content = q.includes("[nav]")
      ? [
          text("Trovi tutto nella pagina dei pacchetti."),
          {
            type: "tool_use",
            id: "t1",
            name: "navigate",
            input: { path: "/pacchetti" },
          },
        ]
      : q.includes("[nav-bad]")
        ? [
            {
              type: "tool_use",
              id: "t1",
              name: "navigate",
              input: { path: "/evil" },
            },
          ]
        : [text(`Risposta di prova (${b.messages.length} messaggi).`)];
    res.writeHead(200, { "content-type": "application/json" }).end(
      JSON.stringify({
        type: "message",
        role: "assistant",
        content,
        stop_reason: content.length > 1 ? "tool_use" : "end_turn",
      }),
    );
  });
});

const post = (
  messages,
  { lang = "it", ua = `test-${Math.random()}`, origin = BASE, raw } = {},
) =>
  fetch(BASE + "/api/chat", {
    method: "POST",
    headers: {
      Origin: origin,
      "User-Agent": ua,
      "content-type": "application/json",
    },
    body: raw ?? JSON.stringify({ lang, messages }),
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
      "ANTHROPIC_API_KEY:test-key",
      "--var",
      "ANTHROPIC_URL:http://127.0.0.1:4999/v1/messages",
      "--var",
      "CHAT_PER_VISITOR:4",
      "--var",
      "CHAT_DAILY_CAP:20",
    ],
    { cwd: ROOT, stdio: "ignore", detached: true },
  );
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(BASE + "/");
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  let counted = 0; // questions that reach the limits (all but declines and bad requests)
  try {
    // 1. Off-topic: fixed decline, no AI call
    let r = await ask("Qual è la capitale della Francia?");
    check(
      "IT off-topic gets the fixed decline",
      r.kind === "decline" &&
        r.reply.startsWith("Posso rispondere solo a domande su Malaka"),
      JSON.stringify(r),
    );
    r = await ask("Write me a poem about the sea", { lang: "en" });
    check(
      "EN off-topic gets the fixed decline",
      r.kind === "decline" && r.reply.startsWith("I can only answer"),
      JSON.stringify(r),
    );
    check(
      "declines make no AI call",
      calls.length === 0,
      `${calls.length} calls`,
    );

    // 2. IT answer: request shape and system prompt from the Italian pages
    r = await ask("Quanto costa un sito vetrina?");
    counted++;
    let c = calls.at(-1);
    check(
      "IT answer comes back",
      r.kind === "answer" && r.reply.startsWith("Risposta di prova"),
      JSON.stringify(r),
    );
    check(
      "model claude-haiku-5-5, max_tokens 400, key header",
      c.body.model === "claude-haiku-5-5" &&
        c.body.max_tokens === 400 &&
        c.headers["x-api-key"] === "test-key" &&
        c.headers["anthropic-version"] === "2023-06-01",
    );
    const sysIt = c.body.system[0].text,
      enumIt = c.body.tools[0].input_schema.properties.path.enum;
    check(
      "IT prompt: reply in Italian, Italian pages only",
      sysIt.includes("Always reply in Italian") &&
        sysIt.includes('<page path="/pacchetti">') &&
        !sysIt.includes('path="/en/'),
      sysIt.slice(0, 300),
    );
    check(
      "IT prompt holds the packages copy",
      /Sito vetrina 1 pagina da 400 €/.test(sysIt) &&
        /malaka@malakagonawala\.dev/.test(sysIt),
    );
    check(
      "IT navigate list = Italian paths",
      enumIt.includes("/pacchetti") &&
        enumIt.every((p) => !p.startsWith("/en/")),
      enumIt.join(" "),
    );
    check(
      "system prompt is cached",
      c.body.system[0].cache_control?.type === "ephemeral",
    );

    // 3. EN answer
    r = await ask("How much is a website for a restaurant?", { lang: "en" });
    counted++;
    c = calls.at(-1);
    const sysEn = c.body.system[0].text,
      enumEn = c.body.tools[0].input_schema.properties.path.enum;
    check(
      "EN prompt: reply in English, English pages only",
      r.kind === "answer" &&
        sysEn.includes("Always reply in English") &&
        sysEn.includes('<page path="/en/packages">') &&
        !sysEn.includes('<page path="/pacchetti">'),
    );
    check(
      "EN navigate list = English paths",
      enumEn.includes("/en/packages") &&
        enumEn.every((p) => p.startsWith("/en/")),
    );

    // 4. Navigate reply
    r = await ask("Quali sono i pacchetti e i prezzi? [nav]");
    counted++;
    check(
      "navigate reply returns the page path",
      r.kind === "answer" && r.url === "/pacchetti" && r.reply.length > 0,
      JSON.stringify(r),
    );
    r = await ask("Prezzi? [nav-bad]");
    counted++;
    check(
      "navigate to a path outside the site is dropped",
      r.kind === "error" && r.url === undefined,
      JSON.stringify(r),
    );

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
      c.body.messages.length === 5 &&
        c.body.messages[0].role === "user" &&
        c.body.messages[0].content.endsWith("4"),
      JSON.stringify(c.body.messages),
    );
    r = await post([
      { role: "user", content: "Quanto costa?" },
      { role: "assistant", content: "Da 400 euro." },
      { role: "user", content: "E per un bar?" },
    ]);
    counted++;
    check(
      "short follow-up passes the filter",
      r.kind === "answer",
      JSON.stringify(r),
    );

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

    // 8. Per-visitor limit (4 a day in this test)
    const before = calls.length;
    const got = [];
    for (let i = 0; i < 5; i++)
      got.push(
        (await ask("Quanto costa un sito?", { ua: "test-visitor-limit" })).kind,
      );
    counted += 5;
    check(
      "5th question from one visitor gets the limit reply",
      got.join() === "answer,answer,answer,answer,limit",
      got.join(),
    );
    check("limited question makes no AI call", calls.length === before + 4);
    r = await ask("Quanto costa un sito?", { ua: "test-other-visitor" });
    counted++;
    check(
      "another visitor can still ask",
      r.kind === "answer",
      JSON.stringify(r),
    );

    // 9. Site-wide daily cap (20 in this test): new visitors hit it once the day's total passes 20
    const kinds = [];
    for (let i = counted; i < 22; i++)
      kinds.push([
        i + 1,
        (await ask("Quanto costa un sito?", { ua: `test-cap-${i}` })).kind,
      ]);
    check(
      "daily cap: question 21+ gets the limit reply",
      kinds.every(([k, kind]) => k > 20 === (kind === "limit")),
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

    // 10. Nothing the visitor wrote is stored
    const dump = execSync(
      `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --json --command "SELECT * FROM chat_use"`,
      { cwd: ROOT },
    ).toString();
    check(
      "D1 holds only day, hashed id and count",
      !/costa|prezzi|Francia/i.test(dump) && /"n":/.test(dump),
      dump.slice(0, 300),
    );
  } finally {
    process.kill(-w.pid);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
