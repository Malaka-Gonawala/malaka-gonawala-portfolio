// /admin numbers (src/stats.js) with a mocked Cloudflare GraphQL API and a mocked Google PageSpeed API: visits, the nightly save, all-time totals, web vitals, page scores.
// Run after `npm run build`: node tests/admin-stats.cjs. It starts wrangler dev on port 4177 with its own empty database, and the two fake APIs on port 4998. No real calls, no tokens.
// DEV_ADMIN=1 skips Cloudflare Access, on localhost only (see src/admin.js).
const http = require("http"),
  fs = require("fs"),
  os = require("os"),
  path = require("path"),
  { spawn, execFileSync } = require("child_process");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4177",
  DB = fs.mkdtempSync(path.join(os.tmpdir(), "admin-stats-"));
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);

/* ---------- fake APIs ---------- */
const data = {}; // day -> { "page|ref|country|device": [views, visits] }
const put = (n, rows) => (data[day(n)] = rows);
let calls = [], // GraphQL request bodies
  heads = [],
  google = [],
  fail = "", // GraphQL: "all", or one day that fails
  tens = false,
  vitals = {},
  badPage = "";
const DIM = [
  ["pages", "requestPath", 0],
  ["refs", "refererHost", 1],
  ["countries", "countryName", 2],
  ["devices", "deviceType", 3],
];
const api = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const send = (x, status = 200) =>
      res
        .writeHead(status, { "content-type": "application/json" })
        .end(JSON.stringify(x));
    const u = new URL(req.url, "http://x");
    if (u.pathname === "/psi") {
      google.push({ q: u.searchParams, key: req.headers["x-goog-api-key"] });
      if (badPage && u.searchParams.get("url").includes(badPage))
        return send({}, 500);
      const s = u.searchParams.get("strategy") === "mobile" ? 0.88 : 0.97;
      return send({
        lighthouseResult: {
          categories: {
            performance: { score: s },
            accessibility: { score: 1 },
            "best-practices": { score: 0.96 },
            seo: { score: null },
          },
        },
      });
    }
    const b = JSON.parse(body),
      { from, to } = b.variables;
    calls.push(b);
    heads.push(req.headers);
    if (fail === "all" || (from === fail && to === fail))
      return send({ data: null, errors: [{ message: "not authorized" }] });
    if (b.query.includes("rumWebVitalsEventsAdaptiveGroups"))
      return send({ data: { viewer: { accounts: [vitals] } } });
    const days = Object.keys(data)
        .filter((d) => d >= from && d <= to)
        .sort(),
      by = tens && from < day(6) ? 10 : 1, // like the real one: a period with days older than a week is counted in tens
      group = (dim, key, L) => ({
        count: L.reduce((t, x) => t + x[0], 0) * by,
        sum: { visits: L.reduce((t, x) => t + x[1], 0) * by },
        dimensions: { [dim]: key },
      }),
      acc = {
        daily: days.map((d) => group("date", d, Object.values(data[d]))),
      };
    for (const [k, dim, i] of DIM) {
      const rows = days.flatMap((d) =>
        Object.entries(data[d]).map(([a, v]) => [a.split("|")[i], v]),
      );
      acc[k] = [...new Set(rows.map((r) => r[0]))]
        .map((key) =>
          group(
            dim,
            key,
            rows.filter((r) => r[0] === key).map((r) => r[1]),
          ),
        )
        .sort((a, b) => b.count - a.count);
    }
    send({ data: { viewer: { accounts: [acc] } } });
  });
});

/* ---------- wrangler ---------- */
const d1 = (...a) =>
  execFileSync(
    "npx",
    ["-y", "wrangler@4", "d1", ...a, "--local", "--persist-to", DB],
    { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
const sql = (q) =>
  JSON.parse(d1("execute", "portfolio-site", "--json", "--command", q))[0]
    .results;
const start = async (vars) => {
  const w = spawn(
    "npx",
    [
      "-y",
      "wrangler@4",
      "dev",
      "--port",
      "4177",
      "--persist-to",
      DB,
      ...["DEV_ADMIN:1", ...vars].flatMap((v) => ["--var", v]),
    ],
    { cwd: ROOT, stdio: "ignore", detached: true },
  );
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(BASE + "/");
      return w;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  throw new Error("wrangler did not start");
};
const stop = (w) =>
  new Promise((r) => {
    process.kill(-w.pid);
    setTimeout(r, 2000);
  });
const get = (p) =>
  fetch(`${BASE}/api/admin/${p}`).then(async (r) => ({
    status: r.status,
    ...(await r.json()),
  }));
const cron = () =>
  fetch(BASE + "/cdn-cgi/handler/scheduled").then((r) => r.text());

let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const same = (name, got, want) =>
  check(
    name,
    JSON.stringify(got) === JSON.stringify(want),
    JSON.stringify(got),
  );

(async () => {
  api.listen(4998);
  d1("migrations", "apply", "portfolio-site");

  /* 1. nothing set up yet */
  let w = await start([]);
  try {
    let r = await get("stats");
    same('no token: "not set up yet"', [r.status, r.setup], [200, false]);
    r = await get("speed");
    same(
      "no token, no key: empty speed page",
      [r.status, r.vitals, r.pages],
      [200, { lcp: null, inp: null, cls: null }, []],
    );
    await cron();
    same(
      "no token, no key: no API call",
      [calls.length, google.length],
      [0, 0],
    );
  } finally {
    await stop(w);
  }

  /* 2. connected */
  const vars = [
    "CF_API_TOKEN:test-token",
    "CF_ACCOUNT_ID:acc123",
    "CF_SITE_TAG:site456",
    "CF_GRAPHQL_URL:http://127.0.0.1:4998/graphql",
    "PAGESPEED_URL:http://127.0.0.1:4998/psi",
    `STATS_SINCE:${day(20)}`,
  ];
  put(9, {
    "/||Italy|mobile": [10, 4],
    "/faq|google.com|Italy|desktop": [2, 1],
  });
  put(8, { "/|google.com|France|desktop": [5, 3] });
  put(6, { "/pacchetti||Italy|mobile": [7, 2] }); // nothing 7 days ago
  put(0, { "/||Italy|mobile": [3, 1] });
  w = await start(vars);
  try {
    let r = await get("stats");
    const c = calls[0],
      asked = () =>
        calls
          .splice(0)
          .map((x) => [x.variables.from, x.variables.to])
          .sort();
    same(
      "30 days by default, never before the first counted day",
      [r.setup, r.days, r.from],
      [true, 21, day(20)],
    );
    check(
      "token, account and site sent",
      heads.at(-1).authorization === "Bearer test-token" &&
        JSON.stringify(c.variables) ===
          JSON.stringify({
            ...c.variables,
            account: "acc123",
            site: "site456",
          }),
      JSON.stringify(c.variables),
    );
    same("the last 7 days asked on their own", asked(), [
      [day(20), day(7)],
      [day(6), day(0)],
    ]);
    check(
      "all five groups asked, bots left out",
      ["date", ...DIM.map((x) => x[1])].every((x) =>
        c.query.includes(`dimensions { ${x} }`),
      ) && c.query.split("bot: 0").length === 6,
    );
    same("totals", [r.views, r.visits], [27, 11]);
    same(
      "every day listed, 0 without visits",
      [r.daily.length, r.daily.at(-1), r.daily.at(-2)],
      [
        21,
        { key: day(0), views: 3, visits: 1 },
        { key: day(1), views: 0, visits: 0 },
      ],
    );
    same("top page", r.pages[0], { key: "/", views: 18, visits: 8 });
    r = await get("stats?days=7");
    same("7 days", [r.days, r.from, r.views], [7, day(6), 10]);
    same("7 days: one question", asked(), [[day(6), day(0)]]);
    r = await get("stats?days=999");
    same("any other range falls back to 30", r.days, 21);

    /* all time before the first save */
    r = await get("stats?days=all");
    same(
      "all, nothing saved: all from Cloudflare",
      [r.from, r.days, r.views],
      [day(20), 21, 27],
    );
    const old = { 9: data[day(9)], 8: data[day(8)] };
    put(9, {});
    put(8, {});
    tens = true;
    r = await get("stats");
    same(
      "nothing saved, no visits for over a week, then some: still exact",
      [r.views, r.visits, r.pages.map((x) => x.views)],
      [10, 3, [7, 3]],
    );
    tens = false;
    for (const n in old) put(n, old[n]);

    /* nightly save: a failing day stops there, the next night fills what is missing */
    sql(`INSERT INTO chat_use VALUES ('2000-01-01', 'x', 1)`);
    fail = day(8);
    await cron();
    same(
      "a Cloudflare failure keeps the days saved before it",
      sql("SELECT day, visits, views FROM visits"),
      [{ day: day(9), visits: 5, views: 12 }],
    );
    same(
      "and never stops the clean-up",
      sql("SELECT count(*) n FROM chat_use")[0].n,
      0,
    );
    fail = "";
    await cron();
    const saved = () => [
      sql("SELECT * FROM visits ORDER BY day"),
      sql("SELECT * FROM visits_by ORDER BY day, kind, key"),
    ];
    const one = saved();
    same(
      "missed days filled, today left out",
      one[0].map((x) => x.day),
      [day(9), day(8), day(6)],
    );
    check(
      "lists saved, direct visits as an empty referrer",
      one[1].some(
        (x) =>
          x.day === day(9) &&
          x.kind === "refs" &&
          x.key === "" &&
          x.views === 10,
      ) && one[1].length === 7 + 4 + 4,
      JSON.stringify(one[1]),
    );
    await cron();
    same("a rerun changes nothing", saved(), one);
    calls = [];
    const real = data[day(6)];
    put(6, { "/pacchetti||Italy|mobile": [1, 1] });
    await cron();
    same("a later, lower sample changes nothing", saved(), one);
    same(
      "only the last saved day is read again",
      calls.map((x) => x.variables.from),
      [day(6), day(6)],
    );
    put(6, { "/pacchetti||Italy|mobile": [8, 3] });
    await cron();
    same("late visits are added", saved()[0].at(-1).views, 8);
    data[day(6)] = real;

    /* all time from the database, plus today */
    put(9, {});
    r = await get("stats?days=all");
    same(
      "all: saved days plus the newer ones from Cloudflare",
      [r.from, r.days, r.views, r.visits, calls.at(-1).variables.from],
      [day(20), 21, 28, 12, day(5)],
    );
    const everything = r;
    tens = true;
    r = await get("stats");
    same("30 days = all while the site is younger", r, everything);
    r = await get("stats?days=7");
    same(
      "7 days: saved days and lists from its first day only",
      [r.from, r.days, r.views, r.pages],
      [
        day(6),
        7,
        11,
        [
          { key: "/pacchetti", views: 8, visits: 3 },
          { key: "/", views: 3, visits: 1 },
        ],
      ],
    );
    tens = false;
    same("all: lists added up", everything.pages, [
      { key: "/", views: 18, visits: 8 },
      { key: "/pacchetti", views: 8, visits: 3 },
      { key: "/faq", views: 2, visits: 1 },
    ]);
    fail = "all";
    for (const q of ["stats", "stats?days=all", "speed"]) {
      r = await get(q);
      same(
        `${q}: API error gives 502`,
        [r.status, r.error],
        [502, "analytics"],
      );
    }
    fail = "";

    /* web vitals */
    const g = (l, i, c, page) => ({
      count: 1,
      quantiles: {
        largestContentfulPaintP75: l,
        interactionToNextPaintP75: i,
        cumulativeLayoutShiftP75: c,
      },
      dimensions: { requestPath: page },
    });
    vitals = {
      site: [g(1834000, 88000, 0)],
      pages: [g(2100000, -1, null, "/")],
    };
    r = await get("speed?days=7");
    same(
      "vitals in ms, a real 0 stays, no key: no scores",
      [r.vitals, r.pages, calls.at(-1).variables.from],
      [{ lcp: 1834, inp: 88, cls: 0 }, [], day(6)],
    );
    vitals = { site: [g(-1, -1, -1)], pages: [] };
    same("negative = no data", (await get("speed")).vitals, {
      lcp: null,
      inp: null,
      cls: null,
    });

    /* assistant */
    const d = new Date(),
      first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 11));
    r = await get("chat?days=all");
    same(
      "assistant, all: 12 calendar months",
      [
        r.from,
        new Date(Date.parse(r.from) + (r.days - 1) * 864e5)
          .toISOString()
          .slice(0, 10),
      ],
      [first.toISOString().slice(0, 10), day(0)],
    );
    sql(`INSERT INTO chat_log VALUES ('${day(3)}', 'it', 'answer', '/', 2)`);
    r = await get("chat");
    same("assistant: first day", r.first, day(3));
    same("assistant, 30 days", [r.from, r.days], [day(29), 30]);
  } finally {
    await stop(w);
  }

  /* 2b. an older site: 40 saved days plus today, Cloudflare counting in tens */
  sql(
    `DELETE FROM visits; DELETE FROM visits_by; ${Array.from(
      { length: 40 },
      (_, i) =>
        `INSERT INTO visits VALUES ('${day(i + 1)}', 1, 2); INSERT INTO visits_by VALUES ('${day(i + 1)}', 'pages', '/', 1, 2);`,
    ).join(" ")}`,
  );
  for (let i = 1; i <= 40; i++) put(i, { "/||Italy|mobile": [2, 1] });
  tens = true;
  w = await start([...vars.slice(0, -1), `STATS_SINCE:${day(40)}`]);
  try {
    for (const [q, days, n] of [
      ["30", 30, 29],
      ["7", 7, 6],
      ["all", 41, 40],
    ]) {
      const r = await get(`stats?days=${q}`);
      same(
        `${q}: the saved days of the period and today, never the sample`,
        [r.days, r.visits, r.views, r.pages],
        [
          days,
          n + 1,
          n * 2 + 3,
          [{ key: "/", views: n * 2 + 3, visits: n + 1 }],
        ],
      );
    }
    /* then a week without visits: the last saved day is now a sample for Cloudflare */
    for (let i = 1; i <= 8; i++) delete data[day(i)];
    sql(
      `DELETE FROM visits WHERE day > '${day(9)}'; DELETE FROM visits_by WHERE day > '${day(9)}'`,
    );
    await cron();
    same(
      "nightly save: a day older than a week is not replaced by its sample",
      sql("SELECT day, visits, views FROM visits ORDER BY day DESC LIMIT 1"),
      [{ day: day(9), visits: 1, views: 2 }],
    );
  } finally {
    await stop(w);
  }

  /* 3. Google key set */
  w = await start([...vars, "PAGESPEED_KEY:g-key"]);
  try {
    same("key set, before the first night", (await get("speed")).pages, []);
    badPage = "/contatti";
    await cron();
    check(
      "five pages, phone and computer, scores only, key not in the address",
      google.length === 10 &&
        google.every(
          (x) =>
            x.key === "g-key" &&
            !x.q.has("key") &&
            x.q.get("fields") === "lighthouseResult/categories/*/score" &&
            x.q.getAll("category").length === 4,
        ),
      JSON.stringify(google.map((x) => String(x.q))),
    );
    vitals = { site: [g0()], pages: [] };
    const r = await get("speed");
    same("home first, missing score stays empty", r.pages[0], {
      key: "/",
      phone: [88, 100, 96, null],
      desk: [97, 100, 96, null],
      lcp: null,
      inp: null,
      cls: null,
    });
    same(
      "a page Google couldn't test is empty, the others are there",
      r.pages.map((x) => x.key + " " + x.phone[0]),
      [
        "/ 88",
        "/pacchetti 88",
        "/lavori/bendata 88",
        "/contatti null",
        "/chi-sono 88",
      ],
    );
    const en = await fetch(BASE + "/?it", {
      headers: { "Accept-Language": "en" },
      redirect: "manual",
    });
    same("Google's test address has no language redirect", en.status, 200);
  } finally {
    await stop(w);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
const g0 = () => ({ count: 0, quantiles: {} });
