// The numbers on /admin: visits and web vitals (Cloudflare Web Analytics, GraphQL Analytics API), assistant results (chat_log) and Google's page scores.
// Every night the finished days are saved in D1 as plain totals, because Cloudflare keeps its data for 6 months only (a sample after 7 days).
// Secrets: CF_API_TOKEN (Account Analytics Read), PAGESPEED_KEY. Vars: CF_ACCOUNT_ID, CF_SITE_TAG; CF_GRAPHQL_URL, PAGESPEED_URL and STATS_SINCE in tests only.
const json = (body, status = 200) => Response.json(body, { status });
const iso = (t) => new Date(t).toISOString().slice(0, 10),
  day = (n) => iso(Date.now() - n * 864e5), // n days ago, UTC
  after = (d) => iso(Date.parse(d) + 864e5);

const ready = (env) => env.CF_API_TOKEN && env.CF_ACCOUNT_ID && env.CF_SITE_TAG;
// parts: alias -> [dataset, order, limit, fields], all for the same days, without known bots (Google's nightly page test is one)
async function cloudflare(env, from, to, parts) {
  const query = `query ($account: string!, $site: string!, $from: Date!, $to: Date!) { viewer { accounts(filter: { accountTag: $account }) { ${Object.entries(
    parts,
  )
    .map(
      ([k, [set, order, limit, fields]]) =>
        `${k}: ${set}(limit: ${limit}, filter: { siteTag: $site, date_geq: $from, date_leq: $to, bot: 0 }, orderBy: [${order}]) { ${fields} }`,
    )
    .join(" ")} } } }`;
  const res = await fetch(
    env.CF_GRAPHQL_URL || "https://api.cloudflare.com/client/v4/graphql",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.CF_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          account: env.CF_ACCOUNT_ID,
          site: env.CF_SITE_TAG,
          from,
          to,
        },
      }),
    },
  );
  const r = res.ok ? await res.json() : {},
    acc = r.data?.viewer?.accounts?.[0];
  if (!acc)
    throw new Error(`analytics ${res.status} ${JSON.stringify(r.errors)}`);
  return acc;
}

const LISTS = {
  pages: "requestPath",
  refs: "refererHost",
  countries: "countryName",
  devices: "deviceType",
};
// { daily, pages, refs, countries, devices }, each [{ key, views, visits }]; days without visits are left out
async function visits(env, from, to, limit) {
  const dims = { daily: "date", ...LISTS },
    part = (dim, order, max) => [
      "rumPageloadEventsAdaptiveGroups",
      order,
      max,
      `count sum { visits } dimensions { ${dim} }`,
    ],
    acc = await cloudflare(
      env,
      from,
      to,
      Object.fromEntries(
        Object.entries(dims).map(([k, dim]) => [
          k,
          k === "daily"
            ? part(dim, "date_ASC", 200)
            : part(dim, "count_DESC", limit),
        ]),
      ),
    );
  return Object.fromEntries(
    Object.entries(dims).map(([k, dim]) => [
      k,
      acc[k]
        .map((g) => ({
          key: g.dimensions[dim] || "",
          views: g.count,
          visits: g.sum.visits,
        }))
        .filter((x) => k !== "refs" || x.visits), // no visits = a click inside the site, not an arrival
    ]),
  );
}

const lastSaved = async (env) =>
  (await env.DB.prepare("SELECT max(day) d FROM visits").first()).d;
// the first day of all, so the averages leave out the days before the launch
const firstDay = async (env, table) =>
  (await env.DB.prepare(`SELECT min(day) d FROM ${table}`).first()).d;
const since = (env) => env.STATS_SINCE || "2027-01-01"; // Release 2, when Web Analytics is switched on

// Nightly: saves every finished day that is missing, oldest first, and the last saved day again (a few of its visits can arrive after midnight).
// A higher number wins, so saving a day twice changes nothing and a later sample never lowers it. At most 15 days a night (free plan: 50 requests per run).
export async function saveVisits(env) {
  if (!ready(env)) return;
  const from = (await lastSaved(env)) || since(env),
    to = day(1);
  if (from > to) return;
  const { daily } = await visits(env, from, to, 1);
  for (const d of daily.slice(0, 15)) {
    const { key } = d,
      r = await visits(env, key, key, 100),
      { visits: n, views } = r.daily[0] || d,
      up =
        "ON CONFLICT DO UPDATE SET visits = max(visits, excluded.visits), views = max(views, excluded.views)";
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO visits VALUES (?, ?, ?) ${up}`).bind(
        key,
        n,
        views,
      ),
      env.DB.prepare(
        `INSERT INTO visits_by SELECT ?, value ->> 0, value ->> 1, value ->> 2, value ->> 3 FROM json_each(?) WHERE true ${up}`,
      ).bind(
        key,
        JSON.stringify(
          Object.keys(LISTS).flatMap((k) =>
            r[k].map((x) => [k, x.key, x.visits, x.views]),
          ),
        ),
      ),
    ]);
  }
}

// every day from `from` to today, 0 where nothing happened
const filled = (from, daily) => {
  const by = new Map(daily.map((x) => [x.key, x])),
    out = [];
  for (let d = from; d <= day(0); d = after(d))
    out.push(by.get(d) || { key: d, views: 0, visits: 0 });
  return out;
};
const range = (url) => (url.searchParams.get("days") === "7" ? 7 : 30);
const failed = (e) => {
  console.error(e.message);
  return json({ error: "analytics" }, 502);
};

// ?days=7, 30 (Cloudflare) or all (D1, plus the days not saved yet from Cloudflare)
export async function stats(env, url) {
  if (!ready(env)) return json({ setup: false }); // the page shows its "not set up yet" state
  const all = url.searchParams.get("days") === "all";
  try {
    const last = all && (await lastSaved(env)),
      start = all ? (last ? after(last) : since(env)) : day(range(url) - 1),
      r = await visits(env, start, day(0), all ? 100 : 10);
    let from = start;
    if (all) {
      const [days, lists] = await env.DB.batch(
        [
          "SELECT day key, visits, views FROM visits ORDER BY day",
          "SELECT kind, key, sum(visits) visits, sum(views) views FROM visits_by GROUP BY kind, key",
        ].map((q) => env.DB.prepare(q)),
      );
      r.daily.unshift(...days.results);
      from = r.daily[0]?.key || day(0);
      for (const k of Object.keys(LISTS)) {
        const sum = new Map();
        for (const x of [...lists.results.filter((x) => x.kind === k), ...r[k]])
          sum.set(x.key, {
            key: x.key,
            views: x.views + (sum.get(x.key)?.views || 0),
            visits: x.visits + (sum.get(x.key)?.visits || 0),
          });
        r[k] = [...sum.values()].sort((a, b) => b.views - a.views).slice(0, 10);
      }
    }
    const first = all
      ? from
      : (await firstDay(env, "visits")) || r.daily[0]?.key;
    r.daily = filled(from, r.daily);
    const total = (k) => r.daily.reduce((t, d) => t + d[k], 0);
    return json({
      setup: true,
      from,
      first,
      days: r.daily.length,
      views: total("views"),
      visits: total("visits"),
      ...r,
    });
  } catch (e) {
    return failed(e);
  }
}

// Assistant results per day, newest first, from chat_log (chat.js). all = this month and the 11 before it, as chat_log keeps one year
export async function chatStats(env, url) {
  const now = new Date(),
    from =
      url.searchParams.get("days") === "all"
        ? iso(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11))
        : day(range(url) - 1);
  const { results } = await env.DB.prepare(
    "SELECT day, lang, kind, page, n FROM chat_log WHERE day >= ? ORDER BY day DESC, n DESC",
  )
    .bind(from)
    .all();
  return json({
    from,
    first: await firstDay(env, "chat_log"),
    days: (Date.parse(day(0)) - Date.parse(from)) / 864e5 + 1,
    rows: results,
  });
}

/* ---------- Velocità ---------- */
const PAGES = ["/", "/pacchetti", "/lavori/bendata", "/contatti", "/chi-sono"],
  CATS = ["performance", "accessibility", "best-practices", "seo"];

// Nightly: Google PageSpeed for the main pages, phone and computer. A page that fails keeps its last scores.
export async function saveScores(env) {
  if (!env.PAGESPEED_KEY) return;
  const runs = await Promise.allSettled(
    PAGES.flatMap((page) =>
      ["mobile", "desktop"].map(async (device) => {
        const q = new URLSearchParams({
          url: `https://malakagonawala.dev${page}?it`, // ?it: no language redirect (worker.js)
          strategy: device,
          fields: "lighthouseResult/categories/*/score", // the full answer is too big to read on the free plan
        });
        CATS.forEach((c) => q.append("category", c));
        const res = await fetch(
          `${env.PAGESPEED_URL || "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"}?${q}`,
          {
            headers: { "X-Goog-Api-Key": env.PAGESPEED_KEY },
            signal: AbortSignal.timeout(12e4), // one silent test must not hold back the other nine, nor the visits
          },
        );
        if (!res.ok) throw new Error(`pagespeed ${page} ${res.status}`);
        const c = (await res.json()).lighthouseResult.categories;
        return env.DB.prepare(
          "INSERT OR REPLACE INTO scores VALUES (?, ?, ?, ?, ?, ?)",
        ).bind(
          page,
          device,
          ...CATS.map((k) =>
            typeof c[k]?.score === "number"
              ? Math.round(c[k].score * 100)
              : null,
          ),
        );
      }),
    ),
  );
  const good = runs.filter((r) => r.value).map((r) => r.value);
  if (good.length) await env.DB.batch(good);
  const bad = runs.find((r) => r.reason);
  if (bad) throw bad.reason;
}

// Real visitors' web vitals (75th percentile, never stored) for the last 7 or 30 days, and the latest Google scores. null = no data
export async function speed(env, url) {
  const vit = (g) => {
    const q = g?.quantiles || {},
      ms = (x) => (x > 0 ? x / 1000 : null), // Cloudflare gives microseconds, and a negative number without data
      cls = q.cumulativeLayoutShiftP75;
    return {
      lcp: ms(q.largestContentfulPaintP75),
      inp: ms(q.interactionToNextPaintP75),
      cls: cls >= 0 ? (cls ?? null) : null,
    };
  };
  const part = (limit, dim) => [
    "rumWebVitalsEventsAdaptiveGroups",
    "count_DESC",
    limit,
    `count quantiles { largestContentfulPaintP75 interactionToNextPaintP75 cumulativeLayoutShiftP75 } ${dim}`,
  ];
  try {
    const r = ready(env)
        ? await cloudflare(env, day(range(url) - 1), day(0), {
            site: part(1, ""),
            pages: part(100, "dimensions { requestPath }"),
          })
        : { site: [], pages: [] },
      rows = env.PAGESPEED_KEY
        ? (await env.DB.prepare("SELECT * FROM scores").all()).results
        : [],
      score = (page, device) => {
        const x = rows.find((s) => s.page === page && s.device === device);
        return [x?.perf, x?.a11y, x?.best, x?.seo].map((n) => n ?? null);
      };
    return json({
      vitals: vit(r.site[0]),
      pages: rows.length
        ? PAGES.map((key) => ({
            key,
            phone: score(key, "mobile"),
            desk: score(key, "desktop"),
            ...vit(r.pages.find((g) => g.dimensions.requestPath === key)),
          }))
        : [],
    });
  } catch (e) {
    return failed(e);
  }
}
