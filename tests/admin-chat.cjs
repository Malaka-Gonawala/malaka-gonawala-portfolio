// /admin "Assistente" block in a real browser: numbers, day bars, outcomes, pages, empty and failed answers, 7/30 giorni.
// Run after `npm run build`: node tests/admin-chat.cjs. dist/ and the admin API are both answered in the browser, no server needed.
// SHOTS=folder also saves full-page screenshots.
const fs = require("fs"),
  path = require("path"),
  { chromium } = require("playwright");
const DIST = path.join(__dirname, "..", "dist"),
  BASE = "http://admin.test";
const iso = (i) =>
  new Date(Date.parse("2026-12-29") - i * 864e5).toISOString().slice(0, 10);
const R = (i, kind, page, n, lang = "it") => ({
  day: iso(i),
  lang,
  kind,
  page,
  n,
});
const ALL = [
  R(0, "answer", "/pacchetti", 4),
  R(0, "answer", "/en/packages", 2, "en"),
  R(1, "limit", "", 2),
  R(3, "decline", "", 3),
  R(3, "error", "/pacchetti", 1),
  R(10, "answer", "/contatti", 5),
  R(12, "answer", "/faq", 3),
  R(20, "answer", "/chi-sono", 2),
  R(29, "answer", "/lavori/bendata", 1),
  R(29, "decline", "/", 1),
];
const chat = (days, rows = ALL) => ({
  from: iso(days - 1),
  days,
  rows: rows.filter((r) => r.day >= iso(days - 1)),
});
const visits = (days) => {
  const daily = [...Array(days)].map((_, i) => ({
    key: iso(days - 1 - i),
    visits: 10 + ((i * 7) % 13),
  }));
  return {
    setup: true,
    days,
    visits: 300,
    views: 700,
    daily,
    pages: [{ key: "/", views: 300 }],
    refs: [{ key: "", views: 200 }],
    countries: [{ key: "Italia", views: 500 }],
    devices: [{ key: "mobile", views: 400 }],
  };
};
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  const b = await chromium.launch();
  const open = async (o = {}) => {
    const c = await b.newContext({
        viewport: o.phone
          ? { width: 390, height: 844 }
          : { width: 1280, height: 800 },
        deviceScaleFactor: process.env.SHOTS ? 2 : 1,
        colorScheme: o.theme || "dark",
      }),
      p = await c.newPage();
    p.errors = [];
    p.on("pageerror", (e) => p.errors.push(e.message));
    await p.route(BASE + "/**", (r) => {
      const u = new URL(r.request().url()),
        f = path.join(DIST, u.pathname),
        days = +u.searchParams.get("days");
      if (u.pathname === "/api/admin/stats")
        return o.stats
          ? o.stats(r, days)
          : r.fulfill({ json: o.noVisits ? { setup: false } : visits(days) });
      if (u.pathname === "/api/admin/chat")
        return o.chat ? o.chat(r, days) : r.fulfill({ json: chat(days) });
      if (u.pathname === "/api/admin/projects")
        return o.projects ? o.projects(r) : r.fulfill({ json: { groups: [] } });
      return fs.existsSync(f)
        ? r.fulfill({ path: f })
        : r.fulfill({ status: 404, body: "" });
    });
    await p.goto(BASE + "/admin.html");
    await p.waitForSelector("#chat > *");
    return p;
  };
  const read = (p) =>
    p.evaluate(() => ({
      cards: [...document.querySelectorAll("#chat .g3 > .crd")].map(
        (c) => c.querySelector(".lb").textContent,
      ),
      num: [...document.querySelectorAll("#chat .num")].map(
        (x) => x.textContent,
      ),
      rects: [...document.querySelectorAll("#chat rect")].map(
        (x) => +x.getAttribute("height"),
      ),
      rows: [...document.querySelectorAll("#chat .rowb")].map((x) => [
        x.querySelector("span").textContent,
        x.querySelector("b").textContent,
        x.querySelector("i").style.width,
      ]),
      msg: document.querySelector("#chat .a-msg")?.textContent,
      visits: document.querySelector("#stats .num")?.textContent,
    }));
  const same = (name, got, want) =>
    check(
      name,
      JSON.stringify(got) === JSON.stringify(want),
      JSON.stringify(got),
    );
  const noErr = (p) =>
    check("no page errors", !p.errors.length, p.errors.join());

  /* 30 days, then 7 */
  let p = await open(),
    r = await read(p);
  same("three cards", r.cards, ["Domande", "Esito", "Di cosa chiedono"]);
  same("total and answered share", r.num, ["24", "71%"]);
  check(
    "30 bars, empty days at 0",
    r.rects.length === 30 && r.rects.filter((h) => h > 0).length === 7,
    r.rects.join(),
  );
  same("four outcomes, scaled to all questions", r.rows.slice(0, 4), [
    ["Con risposta", "17", "71%"],
    ["Fuori tema", "4", "17%"],
    ["Oltre il limite", "2", "8%"],
    ["Errori", "1", "4%"],
  ]);
  same(
    "top five pages",
    r.rows.slice(4).map((x) => x[0] + " " + x[1]),
    ["/pacchetti 5", "/contatti 5", "/faq 3", "/en/packages 2", "/chi-sono 2"],
  );
  await p.click('[data-days="7"]');
  await p.waitForFunction(
    () => document.querySelectorAll("#chat rect").length === 7,
  );
  r = await read(p);
  same("7 giorni", r.num, ["12", "50%"]);
  noErr(p);

  /* a slow 30-day answer, good or failed, must not replace the 7-day one, in either block */
  for (const status of [200, 500]) {
    let slow = false;
    const late = (json) => async (x, days) => {
      const old = days === 30 && slow;
      if (old) await new Promise((ok) => setTimeout(ok, 500));
      await x.fulfill({ status: old ? status : 200, json: json(days) });
    };
    p = await open({ chat: late(chat), stats: late(visits) });
    await p.click('[data-days="7"]');
    await p.waitForTimeout(100);
    slow = true;
    await p.click('[data-days="30"]');
    await p.click('[data-days="7"]');
    await p.waitForTimeout(800);
    same(
      `late ${status} answer is dropped`,
      [
        (await read(p)).rects.length,
        await p.$$eval("#stats rect", (x) => x.length),
      ],
      [7, 7],
    );
  }

  /* no questions, no pages, bad text */
  p = await open({ chat: (x, d) => x.fulfill({ json: chat(d, []) }) });
  same(
    "no questions",
    (await read(p)).msg,
    "Nessuna domanda in questo periodo.",
  );
  noErr(p);
  p = await open({
    chat: (x, d) => x.fulfill({ json: chat(d, [R(1, "decline", "", 2)]) }),
  });
  r = await read(p);
  same("no pages: third card left out", r.cards, ["Domande", "Esito"]);
  same("nothing answered: 0%", r.num, ["2", "0%"]);
  p = await open({
    chat: (x, d) =>
      x.fulfill({ json: chat(d, [R(1, "answer", "/<img src=x>", 1)]) }),
  });
  same(
    "page text is escaped",
    [(await read(p)).rows[4][0], await p.$$eval("#chat img", (x) => x.length)],
    ["/<img src=x>", 0],
  );

  /* failures stay in this block; the block stays without Cloudflare */
  for (const [status, msg] of [
    [200, "Statistiche non disponibili. Riprova tra poco."], // an answer without rows
    [500, "Statistiche non disponibili. Riprova tra poco."],
    [403, "Sessione scaduta. Accedi di nuovo."],
  ]) {
    p = await open({ chat: (x) => x.fulfill({ status, json: {} }) });
    await p.waitForSelector("#stats .num");
    r = await read(p);
    same(`${status}: message here only`, [r.msg, r.visits], [msg, "300"]);
    noErr(p);
  }

  /* expired Access login: 401 to our header, or a redirect to the login page. Every admin call says so */
  const expired = "Sessione scaduta. Accedi di nuovo.";
  for (const [name, a] of [
    ["401", { status: 401, body: "" }],
    [
      "redirect",
      { status: 302, headers: { location: "https://login.test/" }, body: "" },
    ],
  ]) {
    const heads = [],
      out = (x) => (
        heads.push(x.request().headers()["x-requested-with"]),
        x.fulfill(a)
      );
    p = await open({ chat: out, stats: out, projects: out });
    await p.waitForSelector("#stats .a-msg");
    same(
      `login expired (${name}): Statistiche, Assistente, Progetti`,
      await p.evaluate(
        (t) =>
          [...document.querySelectorAll("main *")].filter(
            (x) => !x.children.length && x.textContent.trim() === t,
          ).length,
        expired,
      ),
      3,
    );
    same(`header sent (${name})`, heads, Array(3).fill("XMLHttpRequest"));
    noErr(p);
  }
  p = await open({ noVisits: true });
  same("Cloudflare not connected: block still there", (await read(p)).num, [
    "24",
    "71%",
  ]);

  /* reloading asks first only when the add form has text in it */
  p = await open();
  let asks = 0;
  p.on("dialog", (x) => (asks++, x.accept()));
  await p.reload();
  same("empty form: reload does not ask", asks, 0);
  await p.click('[data-tab="proj"]');
  await p.click('[data-go="add"]');
  await p
    .locator("form input:not([type]):visible, form textarea:visible")
    .first()
    .pressSequentially("a");
  await p.reload();
  same("filled form: reload asks", asks, 1);

  /* layout and accessibility */
  const axe = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
  for (const phone of [false, true])
    for (const theme of ["dark", "light"])
      for (const empty of [false, true]) {
        p = await open({
          phone,
          theme,
          chat: empty && ((x, d) => x.fulfill({ json: chat(d, []) })),
        });
        await p.waitForSelector("#stats .num");
        await p.evaluate(() => document.fonts.ready);
        const name = `${empty ? "empty-" : ""}${phone ? 390 : 1280}-${theme}`;
        await p.evaluate(axe);
        const o = await p.evaluate(async () => ({
          side: document.documentElement.scrollWidth > innerWidth,
          axe: (await axe.run("#chat")).violations.map((v) => v.id),
        }));
        check(
          `${name}: no sideways scroll, axe clean`,
          !o.side && !o.axe.length,
          JSON.stringify(o),
        );
        if (process.env.SHOTS)
          await p.screenshot({
            path: `${process.env.SHOTS}/${name}.png`,
            fullPage: true,
          });
      }
  await b.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
