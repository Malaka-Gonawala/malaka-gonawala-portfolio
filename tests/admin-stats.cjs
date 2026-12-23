// /admin visit stats (/api/admin/stats) with a mocked Cloudflare GraphQL API: no real calls, no token.
// Run after `npm run build`: node tests/admin-stats.cjs. It starts wrangler dev twice on port 4177 (without and with the analytics vars) and a fake API on port 4998.
// DEV_ADMIN=1 skips Cloudflare Access, on localhost only (see src/admin.js).
const http = require("http"),
  { spawn } = require("child_process"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4177";

const calls = [];
let fail = false;
const row = (dim, key, count, visits) => ({
  count,
  sum: { visits },
  dimensions: { [dim]: key },
});
const api = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    calls.push({ headers: req.headers, body: JSON.parse(body) });
    if (fail)
      return res
        .writeHead(200)
        .end(
          JSON.stringify({
            data: null,
            errors: [{ message: "not authorized" }],
          }),
        );
    res.writeHead(200, { "content-type": "application/json" }).end(
      JSON.stringify({
        data: {
          viewer: {
            accounts: [
              {
                days: [
                  row("date", "2026-12-22", 40, 12),
                  row("date", "2026-12-23", 60, 18),
                ],
                pages: [
                  row("requestPath", "/", 50, 20),
                  row("requestPath", "/pacchetti", 30, 9),
                ],
                refs: [
                  row("refererHost", "", 70, 20),
                  row("refererHost", "google.com", 30, 10),
                ],
                countries: [row("countryName", "IT", 90, 27)],
                devices: [
                  row("deviceType", "mobile", 70, 21),
                  row("deviceType", "desktop", 30, 9),
                ],
              },
            ],
          },
        },
      }),
    );
  });
});

const start = (vars) => {
  const w = spawn(
    "npx",
    [
      "-y",
      "wrangler@4",
      "dev",
      "--port",
      "4177",
      "--var",
      "DEV_ADMIN:1",
      ...vars.flatMap((v) => ["--var", v]),
    ],
    { cwd: ROOT, stdio: "ignore", detached: true },
  );
  return (async () => {
    for (let i = 0; i < 60; i++) {
      try {
        await fetch(BASE + "/");
        return w;
      } catch {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
    throw new Error("wrangler did not start");
  })();
};
const stop = (w) =>
  new Promise((r) => {
    process.kill(-w.pid);
    setTimeout(r, 2000);
  });
const get = (q = "") =>
  fetch(`${BASE}/api/admin/stats${q}`).then(async (r) => ({
    status: r.status,
    ...(await r.json()),
  }));

let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);

(async () => {
  api.listen(4998);
  // 1. Nothing set up yet
  let w = await start([]);
  try {
    const r = await get();
    check(
      'no token: "not set up yet" state',
      r.status === 200 && r.setup === false,
      JSON.stringify(r),
    );
    check("no token: no API call", calls.length === 0);
  } finally {
    await stop(w);
  }

  // 2. Token, account and site set (fake API)
  w = await start([
    "CF_API_TOKEN:test-token",
    "CF_ACCOUNT_ID:acc123",
    "CF_SITE_TAG:site456",
    "CF_GRAPHQL_URL:http://127.0.0.1:4998/graphql",
  ]);
  try {
    let r = await get();
    const c = calls.at(-1);
    check(
      "30 days by default",
      r.setup === true && r.days === 30 && r.from === day(29),
      JSON.stringify(r).slice(0, 200),
    );
    check(
      "token sent as Bearer",
      c.headers.authorization === "Bearer test-token",
    );
    check(
      "account, site and dates sent",
      c.body.variables.account === "acc123" &&
        c.body.variables.site === "site456" &&
        c.body.variables.from === day(29) &&
        c.body.variables.to === day(0),
      JSON.stringify(c.body.variables),
    );
    check(
      "query asks the Web Analytics dataset for all five groups",
      ["date", "requestPath", "refererHost", "countryName", "deviceType"].every(
        (d) => c.body.query.includes(`dimensions { ${d} }`),
      ) && c.body.query.includes("rumPageloadEventsAdaptiveGroups"),
    );
    check(
      "totals",
      r.views === 100 && r.visits === 30,
      `${r.views} ${r.visits}`,
    );
    check(
      "top pages",
      r.pages[0].key === "/" &&
        r.pages[0].views === 50 &&
        r.pages[1].key === "/pacchetti",
    );
    check(
      "referrers, countries, devices",
      r.refs[1].key === "google.com" &&
        r.countries[0].key === "IT" &&
        r.devices[0].key === "mobile" &&
        r.devices[0].visits === 21,
    );
    r = await get("?days=7");
    check(
      "7 days",
      r.days === 7 && calls.at(-1).body.variables.from === day(6),
    );
    r = await get("?days=999");
    check("any other range falls back to 30", r.days === 30);
    fail = true;
    r = await get();
    check(
      "API error gives 502",
      r.status === 502 && r.error === "analytics",
      JSON.stringify(r),
    );
  } finally {
    await stop(w);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
