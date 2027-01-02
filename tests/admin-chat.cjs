// /admin numbers in a real browser: Assistente (numbers, bars, outcomes, pages, empty and failed answers), Velocità, the periods, the start date.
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
const visits = (days, from) => {
  const daily = [...Array(days)].map((_, i) => ({
    key: iso(days - 1 - i),
    visits: 10 + ((i * 7) % 13),
    views: 20 + ((i * 7) % 13),
  }));
  return {
    setup: true,
    from: from || daily[0].key,
    days,
    visits: 300,
    views: 700,
    daily,
    pages: [{ key: "/", views: 300, visits: 100 }],
    refs: [{ key: "", views: 200, visits: 90 }],
    countries: [{ key: "Italia", views: 500, visits: 200 }],
    devices: [{ key: "mobile", views: 400, visits: 150 }],
  };
};
const vit = (lcp, inp, cls) => ({ lcp, inp, cls });
const speed = {
  vitals: vit(1834, 230, 0.31),
  pages: [
    {
      key: "/",
      phone: [88, 100, 96, 100],
      desk: [97, 100, 96, 100],
      ...vit(1834, 230, 0),
    },
    {
      key: "/contatti",
      phone: [null, null, null, null],
      desk: [45, 90, 90, 90],
      ...vit(null, null, null),
    },
  ],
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
        q = u.searchParams.get("days"),
        days = q === "all" ? 363 : +q;
      if (u.pathname === "/api/admin/stats")
        return o.stats
          ? o.stats(r, days)
          : r.fulfill({ json: o.noVisits ? { setup: false } : visits(days) });
      if (u.pathname === "/api/admin/chat")
        return o.chat ? o.chat(r, days) : r.fulfill({ json: chat(days) });
      if (u.pathname === "/api/admin/speed")
        return o.speed ? o.speed(r) : r.fulfill({ json: speed });
      if (u.pathname === "/api/admin/projects")
        return o.projects ? o.projects(r) : r.fulfill({ json: { groups: [] } });
      return fs.existsSync(f)
        ? r.fulfill({ path: f })
        : r.fulfill({ status: 404, body: "" });
    });
    await p.goto(BASE + "/admin.html");
    await p.waitForSelector("#chat > *", { state: "attached" });
    await p.waitForSelector("#speed > *", { state: "attached" });
    await p.click(`[data-tab="${o.tab || "chat"}"]`);
    return p;
  };
  const read = (p) =>
    p.evaluate(() => ({
      cards: [...document.querySelectorAll("#chat .lb")].map(
        (x) => x.textContent,
      ),
      num: [...document.querySelectorAll("#chat .num")].map(
        (x) => x.textContent,
      ),
      bars: [...document.querySelectorAll("#chat .ch-c i")].map((x) =>
        parseFloat(x.style.height),
      ),
      rows: [...document.querySelectorAll("#chat li.rowb")].map((x) => [
        x.querySelector("span").textContent,
        x.querySelector("b").textContent,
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
  same("cards", r.cards, [
    "Domande",
    "Con risposta",
    "Domande al giorno",
    "Esito",
    "Di cosa chiedono",
  ]);
  same("total and answered share", r.num, ["24", "71%"]);
  check(
    "30 bars, empty days at 0",
    r.bars.length === 30 && r.bars.filter((h) => h > 0).length === 7,
    r.bars.join(),
  );
  same("four outcomes", r.rows.slice(0, 4), [
    ["Con risposta", "17"],
    ["Fuori tema", "4"],
    ["Oltre il limite", "2"],
    ["Errori", "1"],
  ]);
  await p.hover("#chat li.rowb");
  same(
    "details on hover",
    (await p.innerText("#a-tip")).replace(/\s+/g, " "),
    "Con rispostaSul totale71%L'assistente ha risposto.",
  );
  same(
    "top five pages",
    r.rows.slice(4).map((x) => x[0] + " " + x[1]),
    ["/pacchetti 5", "/contatti 5", "/faq 3", "/en/packages 2", "/chi-sono 2"],
  );
  await p.click('[data-id="chat"] [data-days="7"]');
  await p.waitForFunction(
    () => document.querySelectorAll("#chat .ch-c").length === 7,
  );
  r = await read(p);
  same("7 giorni", r.num, ["12", "50%"]);
  await p.click('[data-id="chat"] [data-days="all"]');
  await p.waitForSelector("#chat .a-from");
  r = await read(p);
  same(
    "da sempre: one bar per month, 12 of them",
    [r.bars.length, r.num[0], await p.textContent("#chat .a-from")],
    [12, "24", "Ultimi 12 mesi"],
  );
  same(
    "the period holds on every page; Velocità has 30 days at most",
    await p.$$eval("[aria-pressed=true][data-days]", (L) =>
      L.map((x) => x.dataset.days),
    ),
    ["all", "all", "30"],
  );
  noErr(p);

  /* the average counts from the first day with data */
  p = await open({
    tab: "stats",
    stats: (x) =>
      x.fulfill({
        json: {
          ...visits(2), // the site is two days old
          daily: visits(2).daily.map((y) => ({ ...y, visits: 5 })),
        },
      }),
    chat: (x, d) =>
      x.fulfill({
        json: { ...chat(d, [R(1, "answer", "/", 3)]), first: iso(1) },
      }),
  });
  same(
    "average from the first day: visits, questions",
    [
      await p.getAttribute("#stats .crd", "data-i"),
      await p.getAttribute("#chat .crd", "data-i"),
    ].map((x) => x.match(/al giorno<em>([^<]*)/)[1]),
    ["5,0", "1,5"],
  );
  same(
    "30 giorni cut short: the start date shows",
    await p.textContent("#stats .a-from"),
    "Dal 28 dicembre 2026",
  );
  p = await open({ tab: "stats" });
  same(
    "a full 30 giorni has no start date",
    await p.$$eval("#stats .a-from", (x) => x.length),
    0,
  );

  /* the first day, with the Italian article */
  for (const [from, want] of [
    ["2027-01-01", "Dal 1º gennaio 2027"],
    ["2027-01-08", "Dall'8 gennaio 2027"],
    ["2027-01-11", "Dall'11 gennaio 2027"],
    ["2027-01-18", "Dal 18 gennaio 2027"],
  ]) {
    p = await open({
      tab: "stats",
      stats: (x, d) => x.fulfill({ json: visits(d, from) }),
    });
    await p.click('[data-id="stats"] [data-days="all"]');
    same(want, await p.textContent("#stats .a-from"), want);
  }

  /* Velocità */
  const sp = (p) =>
    p.evaluate(() => ({
      num: [...document.querySelectorAll("#speed .num")].map(
        (x) => x.textContent,
      ),
      words: [...document.querySelectorAll("#speed .a-wd")].map(
        (x) => x.textContent,
      ),
      rows: [...document.querySelectorAll("#speed li.rowb")].map(
        (x) => x.textContent,
      ),
      tip: document.querySelector("#speed li.rowb:last-child")?.dataset.i,
      msg: document.querySelector("#speed .a-msg")?.textContent,
    }));
  p = await open({ tab: "speed" });
  r = await sp(p);
  same("speed: numbers", r.num, ["88", "97", "1,8 s", "230 ms", "0,31"]);
  same("speed: ratings", r.words, [
    "Da migliorare",
    "Buono",
    "Buono",
    "Da migliorare",
    "Scarso",
  ]);
  same("speed: a page without a score", r.rows, [
    "/Telefono 88Computer 97",
    "/contattiTelefono –Computer 45",
  ]);
  check(
    "speed: no data is a dash in the details too",
    !/null|NaN/.test(r.tip) && r.tip.split("–").length === 7,
    r.tip,
  );
  noErr(p);
  p = await open({
    tab: "speed",
    speed: (x) =>
      x.fulfill({ json: { vitals: vit(null, null, null), pages: [] } }),
  });
  r = await sp(p);
  same(
    "speed: Google not connected, no vitals yet",
    [r.num, r.words, r.rows, r.msg],
    [["–", "–", "–"], [], [], "Il punteggio di Google non è ancora collegato."],
  );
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
    const pick = (d) => p.click(`[data-id="chat"] [data-days="${d}"]`);
    await pick(7);
    await p.waitForTimeout(100);
    slow = true;
    await pick(30);
    await pick(7);
    await p.waitForTimeout(800);
    same(
      `late ${status} answer is dropped`,
      [
        (await read(p)).bars.length,
        await p.$$eval("#stats .ch-c", (x) => x.length),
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
  check(
    "no pages: that card is left out",
    !r.cards.includes("Di cosa chiedono"),
  );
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
    await p.waitForSelector("#stats .num", { state: "attached" });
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
    p = await open({ chat: out, stats: out, speed: out, projects: out });
    await p.waitForSelector("#stats .a-msg", { state: "attached" });
    same(
      `login expired (${name}): every page`,
      await p.evaluate(
        (t) =>
          [...document.querySelectorAll("main *")].filter(
            (x) => !x.children.length && x.textContent.trim() === t,
          ).length,
        expired,
      ),
      4,
    );
    same(`header sent (${name})`, heads, Array(4).fill("XMLHttpRequest"));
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
  const none = {
    stats: (x) => x.fulfill({ json: { setup: true, views: 0 } }),
    chat: (x, d) => x.fulfill({ json: chat(d, []) }),
    speed: (x) =>
      x.fulfill({ json: { vitals: vit(null, null, null), pages: [] } }),
  };
  for (const phone of [false, true])
    for (const theme of ["dark", "light"])
      for (const empty of [false, true]) {
        p = await open({ phone, theme, ...(empty && none) });
        await p.evaluate(() => document.fonts.ready);
        await p.evaluate(axe);
        for (const tab of ["stats", "chat", "speed"]) {
          await p.click(`[data-tab="${tab}"]`);
          const name = `${tab}-${empty ? "empty-" : ""}${phone ? 390 : 1280}-${theme}`,
            o = await p.evaluate(
              async (t) => ({
                side: document.documentElement.scrollWidth > innerWidth,
                axe: (await axe.run("#" + t)).violations.map((v) => v.id),
              }),
              tab,
            );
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
      }
  await b.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
