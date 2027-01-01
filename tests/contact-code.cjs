// The contact form's email code and limits (src/code.js), in the browser and in the Worker, with a fake Resend: no email is sent.
// Run after `npm run build`: node tests/contact-code.cjs. It starts its own wrangler dev (port 4176, fresh local D1) and the fake API on port 4996.
const { chromium } = require("playwright"),
  http = require("http"),
  { spawn, execSync } = require("child_process"),
  fs = require("fs"),
  os = require("os"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4176",
  STATE = fs.mkdtempSync(path.join(os.tmpdir(), "code-d1-")),
  SHOTS = process.env.SHOTS; // a folder: saves pictures of each step
let fails = 0,
  down = false;
const same = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(
    `${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + JSON.stringify(got)}`,
  );
  if (!ok) fails++;
};
const mails = [];
const api = http.createServer((req, res) => {
  let b = "";
  req.on("data", (c) => (b += c));
  req.on("end", () => {
    if (down) return res.writeHead(500).end("{}");
    mails.push({ ...JSON.parse(b), key: req.headers.authorization });
    res.end('{"id":"x"}');
  });
});
const d1 = (sql) =>
  JSON.parse(
    execSync(
      `npx -y wrangler@4 d1 execute portfolio-site --local --persist-to ${STATE} --json --command "${sql}"`,
      { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] },
    ),
  ).map((x) => x.results);
const post = async (email, code = "", ip = "1.1.1.1", ref = "/contatti") =>
  (
    await fetch(BASE + "/api/contact", {
      method: "POST",
      headers: { Origin: BASE, Referer: BASE + ref, "CF-Connecting-IP": ip },
      body: new URLSearchParams({
        name: "Anna Segreta",
        message: "Ciao http://spam.it",
        email,
        code,
      }),
    })
  ).status;
const last = () => mails.at(-1).subject.match(/\d{6}/)[0],
  wrong = () => (last() === "000000" ? "111111" : "000000");

(async () => {
  await new Promise((r) => api.listen(4996, r));
  execSync(
    `npx -y wrangler@4 d1 migrations apply portfolio-site --local --persist-to ${STATE}`,
    { cwd: ROOT, stdio: "ignore", env: { ...process.env, CI: "1" } },
  );
  const w = spawn(
    "npx",
    ["-y", "wrangler@4", "dev", "--port", "4176", "--persist-to", STATE].concat(
      [
        "RESEND_KEY:test-key",
        "RESEND_URL:http://127.0.0.1:4996/",
        "MAIL_TO:me@example.com",
      ].flatMap((v) => ["--var", v]),
    ),
    { cwd: ROOT, detached: true, stdio: ["ignore", "pipe", "pipe"] },
  );
  let out = "";
  w.stdout.on("data", (c) => (out += c));
  w.stderr.on("data", (c) => (out += c));
  const b = await chromium.launch();
  try {
    for (let i = 0; i < 60; i++) {
      if (
        await fetch(BASE + "/contatti").then(
          (r) => r.ok,
          () => 0,
        )
      )
        break;
      await new Promise((r) => setTimeout(r, 500));
    }
    /* the Worker */
    same(
      "no code yet: one is sent",
      [await post("anna@x.it"), mails.length],
      [428, 1],
    );
    same(
      "to that address, with the key",
      [mails[0].to, mails[0].key],
      [["anna@x.it"], "Bearer test-key"],
    );
    same(
      "nothing the visitor typed is in it",
      /Segreta|spam/.test(JSON.stringify(mails[0])),
      false,
    );
    await post("eng@x.it", "", "1.1.1.9", "/en/contact");
    same(
      "English page, English email",
      mails.at(-1).subject.includes("is the code to write"),
      true,
    );
    same(
      "no code asked for that address",
      await post("other@x.it", "123456"),
      422,
    );
    await post("anna@x.it");
    const old = mails[0].subject.match(/\d{6}/)[0];
    if (old !== last())
      same("an older code no longer works", await post("anna@x.it", old), 422);
    same("wrong code", await post("anna@x.it", wrong()), 422);
    same("right code: sent", await post("anna@x.it", last()), 200);
    same("a code works once", await post("anna@x.it", last()), 422);
    for (const e of ["Anna+2@x.it", "ANNA@x.it"]) {
      await post(e);
      same(`same inbox: ${e}`, await post(e, last()), 200);
    }
    same(
      "4th message in a week: refused, no code sent",
      [await post("anna@x.it"), mails.length],
      [429, 5],
    );
    await post("g.mail@gmail.com", "", "2.2.2.2");
    for (let i = 0; i < 5; i++)
      await post("gmail@googlemail.com", wrong(), "2.2.2.2");
    same(
      "5 wrong tries: even the right code is refused",
      await post("gmail@gmail.com", last(), "2.2.2.2"),
      422,
    );
    let n = mails.length;
    const five = [];
    for (let i = 0; i < 6; i++)
      five.push(await post("bomb@x.it", "", "3.3.3." + i));
    same(
      "one address gets 5 codes a day at most",
      [five, mails.length - n],
      [[428, 428, 428, 428, 428, 503], 5],
    );
    const ten = [];
    for (let i = 0; i < 11; i++)
      ten.push(await post(`u${i}@x.it`, "", `2001:db8:1:2::${i + 1}`));
    same(
      "one connection asks for 10 codes a day at most",
      [ten.filter((x) => x === 428).length, ten[10]],
      [10, 503],
    );
    down = true;
    const failed = [];
    for (let i = 0; i < 6; i++)
      failed.push(await post("down@x.it", "", "4.4.4." + i));
    same("email service down", failed, Array(6).fill(502));
    down = false;
    same(
      "codes that never left don't block the address",
      await post("down@x.it", "", "4.4.4.9"),
      428,
    );
    await post("race@x.it", "", "5.5.5.5");
    const both = await Promise.all(
      [1, 2, 3, 4, 5].map(() => post("race@x.it", last(), "5.5.5.5")),
    );
    same(
      "one code used 5 times at once sends one message",
      both.filter((x) => x === 200).length,
      1,
    );
    n = mails.length;
    const odd = [];
    for (const e of [
      "Click-http://evil.example<victim@gmail.com>",
      "<victim@gmail.com>",
      '"a"<victim@gmail.com>',
      "victim@gmail.com,",
      "a@x.it,victim@gmail.com",
      "mailto:victim@gmail.com",
      "(a)victim@gmail.com",
      "victim\u200b@gmail.com",
    ])
      odd.push(await post(e, "", "9.9.9.9"));
    same(
      "only a plain address is accepted",
      [odd, mails.length - n],
      [Array(8).fill(400), 0],
    );
    const short = [];
    for (let i = 0; i < 11; i++)
      short.push(await post(`s${i}@x.it`, "", `2a01:4f8::${i + 1}`));
    same("a short IPv6 address has the same limit", short[10], 503);
    const dump = JSON.stringify(
      d1("SELECT * FROM form_code; SELECT * FROM form_sent"),
    );
    same(
      "no addresses or codes in the database",
      /@|x\.it|1\.1\.1|2001/.test(dump) || dump.includes(`"${last()}"`),
      false,
    );

    /* an old code, a full day, the clean-up */
    await post("late@x.it", "", "6.6.6.6");
    d1(
      "UPDATE form_code SET at = at - 901 WHERE rowid = (SELECT max(rowid) FROM form_code)",
    );
    same(
      "a code stops after 15 minutes",
      await post("late@x.it", last(), "6.6.6.6"),
      422,
    );
    d1(
      "WITH RECURSIVE c(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM c WHERE n < 90) INSERT INTO form_code SELECT 'z' || n, 'z', '0', unixepoch(), 0 FROM c",
    );
    same(
      "the whole site stops at 90 codes a day",
      await post("new@x.it", "", "7.7.7.7"),
      503,
    );
    d1(
      "UPDATE form_code SET at = at - 90000; UPDATE form_sent SET at = at - 604900",
    );
    await fetch(BASE + "/cdn-cgi/local/scheduled");
    same(
      "the nightly clean-up empties both",
      d1(
        "SELECT (SELECT count(*) FROM form_code) + (SELECT count(*) FROM form_sent) n",
      )[0][0].n,
      0,
    );

    /* the chat */
    for (const [path, lang, email] of [
      ["/contatti", "it", "anna@esempio.it"],
      ["/en/contact", "en", "anna@example.com"],
    ]) {
      const c = await b.newContext({
          viewport: { width: 390, height: 844 },
          deviceScaleFactor: SHOTS ? 2 : 1,
          colorScheme: lang === "it" ? "dark" : "light",
          reducedMotion: "reduce",
          extraHTTPHeaders: {},
        }),
        p = await c.newPage(),
        errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await c.addCookies([{ name: "mg-lang", value: lang, url: BASE }]);
      await c.route(/gc\.zgo|goatcounter/, (r) => r.abort());
      const ready = () =>
          p.waitForFunction(() =>
            document
              .querySelector(".ct3-log[aria-busy=false]")
              ?.querySelector(".bub"),
          ),
        say = async (v) => {
          await p.fill("#cmp", v);
          await p.press("#cmp", "Enter");
          await ready();
        },
        lastIn = () => p.locator(".ct3-log .bub.in").last().innerText(),
        shot = async (x) => {
          if (SHOTS) {
            await p.addStyleTag({
              content: ".hd,.as-l,[class^=as-]{display:none!important}",
            });
            await p.waitForTimeout(700);
            await p
              .locator(".ct3-app")
              .screenshot({ path: `${SHOTS}/${x}-${lang}.png` });
          }
        },
        M = async () =>
          p.evaluate(() => ({
            ...JSON.parse(document.querySelector(".ct3-f").dataset.q),
            ...JSON.parse(document.querySelector(".ct3-f").dataset.msgs),
          }));
      await p.goto(BASE + path + "?p=vetrina");
      await ready();
      const m = await M();
      await say("Anna");
      await say("Un bar a Milano");
      await p.click(".ct3-qr button");
      await ready();
      await say("sbagliata@x.it");
      n = mails.length;
      await p.click(".ct3-go");
      await p.waitForSelector("#cmp[inputmode=numeric]");
      await ready();
      same(
        `${lang} chat: asks for the code`,
        [await lastIn(), mails.length - n],
        [m.code.replace("{m}", "sbagliata@x.it"), 1],
      );
      same(
        `${lang} chat: the field has the focus and its own name`,
        await p.evaluate(() => [
          document.activeElement.id,
          document.querySelector("[for=cmp]").textContent ===
            document.getElementById("cmp").placeholder,
        ]),
        ["cmp", true],
      );
      await p.click(".ct3-qr button >> nth=1");
      await ready(); // change email
      await say(email);
      await p.click(".ct3-go");
      await p.waitForSelector("#cmp[inputmode=numeric]");
      await ready();
      await shot("1-code");
      same(`${lang} chat: the new address gets one`, mails.at(-1).to, [email]);
      await p.fill("#cmp", "12");
      await p.press("#cmp", "Enter");
      same(`${lang} chat: too short`, await p.innerText("#cmp-e"), m.e_code);
      await p.fill("#cmp", wrong());
      await p.press("#cmp", "Enter");
      await p.waitForFunction(
        (t) => document.querySelector(".ct3-log").innerText.includes(t),
        m.bad,
      );
      await ready();
      await shot("2-wrong");
      await p.click(".ct3-qr button >> nth=0");
      await p.waitForTimeout(600);
      await ready(); // a new code
      same(`${lang} chat: says it's a new code`, await lastIn(), m.code2);
      await p.fill("#cmp", last().replace(/(...)/, "$1 "));
      await p.press("#cmp", "Enter");
      await p.waitForFunction(
        (t) => document.querySelector(".ct3-log").innerText.includes(t),
        m.sent,
      );
      await ready();
      await shot("3-sent");
      same(
        `${lang} chat: nothing kept`,
        await p.evaluate(() => [
          sessionStorage.getItem("mg-form"),
          document.getElementById("code").value,
        ]),
        ["{}", ""],
      );
      for (let i = 0; i < 2; i++) {
        await post(email, "", "8.8.8." + i);
        await post(email, last(), "8.8.8." + i);
      }
      await p.goto(BASE + path + "?p=vetrina");
      await ready();
      await say("Anna");
      await say("Un altro");
      await p.click(".ct3-qr button");
      await ready();
      await say(email);
      await p.click(".ct3-go");
      await p.waitForFunction(
        (t) => document.querySelector(".ct3-log").innerText.includes(t),
        m.week,
      );
      await ready();
      await shot("4-week");
      same(
        `${lang} chat: the address is a link`,
        await p.locator(".ct3-log .bub.in a").last().getAttribute("href"),
        "mailto:malaka@malakagonawala.dev",
      );
      same(
        `${lang} chat: 4th message, no retry button`,
        await p.locator(".ct3-qr button").allInnerTexts(),
        [
          m.again === undefined
            ? ""
            : await p.evaluate(
                () =>
                  JSON.parse(document.querySelector(".ct3-f").dataset.q).again,
              ),
        ],
      );
      same(`${lang} chat: no page errors`, errors, []);
      await c.close();
    }
  } catch (e) {
    console.log(e, out.slice(-3000));
    fails++;
  } finally {
    await b.close();
    process.kill(-w.pid);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
