// /api/admin/*: only for Malaka, behind Cloudflare Access. Every request must carry a valid Access JWT.
// Vars: CF_ACCOUNT_ID, CF_SITE_TAG (stats, below), ACCESS_TEAM (e.g. "name.cloudflareaccess.com"), ACCESS_AUD, GH_REPO ("owner/repo"), GH_BRANCH, GH_API (tests only). Secrets: GITHUB_TOKEN, CF_API_TOKEN.
import { PROJECTS, BENDATA, groupEn } from "./content/projects.js";

const json = (body, status = 200) => Response.json(body, { status });
const b64url = (s) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) =>
    c.charCodeAt(0),
  );

let certs; // cached per Worker instance
export async function verified(req, env, url) {
  // local dev only: DEV_ADMIN=1 in .dev.vars skips Access, and only on localhost
  if (env.DEV_ADMIN === "1" && url.hostname === "localhost") return true;
  const jwt = req.headers.get("Cf-Access-Jwt-Assertion");
  if (!jwt || !env.ACCESS_TEAM || !env.ACCESS_AUD) return false;
  try {
    const [h, p, sig] = jwt.split(".");
    const head = JSON.parse(new TextDecoder().decode(b64url(h)));
    const claims = JSON.parse(new TextDecoder().decode(b64url(p)));
    const aud = [].concat(claims.aud);
    if (
      head.alg !== "RS256" ||
      claims.iss !== `https://${env.ACCESS_TEAM}` ||
      !aud.includes(env.ACCESS_AUD) ||
      !(claims.exp > Date.now() / 1000)
    )
      return false;
    certs ??= (
      await (
        await fetch(`https://${env.ACCESS_TEAM}/cdn-cgi/access/certs`)
      ).json()
    ).keys;
    const jwk = certs.find((k) => k.kid === head.kid);
    if (!jwk) return ((certs = undefined), false); // keys rotated: refetch next time
    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    return await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      b64url(sig),
      new TextEncoder().encode(`${h}.${p}`),
    );
  } catch {
    return false;
  }
}

// Visit stats from Cloudflare Web Analytics (GraphQL Analytics API). Secret CF_API_TOKEN (Account Analytics Read), vars CF_ACCOUNT_ID and CF_SITE_TAG.
// Until those are set the page shows its "not set up yet" state ({ setup: false }).
const GROUPS = {
  days: ["date", "date_ASC", 31],
  pages: ["requestPath", "count_DESC", 10],
  refs: ["refererHost", "count_DESC", 10],
  countries: ["countryName", "count_DESC", 10],
  devices: ["deviceType", "count_DESC", 5],
};
async function stats(env, url) {
  if (!env.CF_API_TOKEN || !env.CF_ACCOUNT_ID || !env.CF_SITE_TAG)
    return json({ setup: false });
  const days = url.searchParams.get("days") === "7" ? 7 : 30,
    day = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10),
    from = day(days - 1);
  const query = `query ($account: string!, $site: string!, $from: Date!, $to: Date!) { viewer { accounts(filter: { accountTag: $account }) { ${Object.entries(
    GROUPS,
  )
    .map(
      ([k, [dim, order, limit]]) =>
        `${k}: rumPageloadEventsAdaptiveGroups(limit: ${limit}, filter: { siteTag: $site, date_geq: $from, date_leq: $to }, orderBy: [${order}]) { count sum { visits } dimensions { ${dim} } }`,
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
          to: day(0),
        },
      }),
    },
  );
  const r = res.ok ? await res.json() : {},
    acc = r.data?.viewer?.accounts?.[0];
  if (!acc) {
    console.error("analytics failed", res.status, JSON.stringify(r.errors));
    return json({ error: "analytics" }, 502);
  }
  // Each group becomes [{ key, views, visits }]; the days give the totals.
  const out = { setup: true, from, days };
  for (const [k, [dim]] of Object.entries(GROUPS))
    out[k === "days" ? "daily" : k] = acc[k].map((g) => ({
      key: g.dimensions[dim] || "",
      views: g.count,
      visits: g.sum.visits,
    }));
  out.views = out.daily.reduce((t, d) => t + d.views, 0);
  out.visits = out.daily.reduce((t, d) => t + d.visits, 0);
  return json(out);
}

// Assistant results per day, newest first, from chat_log (chat.js).
async function chatStats(env, url) {
  const days = url.searchParams.get("days") === "7" ? 7 : 30,
    from = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10);
  const { results } = await env.DB.prepare(
    "SELECT day, lang, kind, page, n FROM chat_log WHERE day >= ? ORDER BY day DESC, n DESC",
  )
    .bind(from)
    .all();
  return json({ from, days, rows: results });
}

const MAX = { full: 600e3, small: 150e3 }; // bytes per webp: full size and 640 px wide
const isWebp = (b) =>
  b.length > 12 &&
  String.fromCharCode(...b.slice(0, 4), ...b.slice(8, 12)) === "RIFFWEBP";
const str = (x, max) =>
  typeof x === "string" && x.trim().length > 0 && x.length <= max;
const link = (x) => typeof x === "string" && /^https:\/\/\S{3,300}$/.test(x);

// The form sends: field "project" (JSON, shape below) and files img0, img0s, img1, img1s, ... (full webp + 640 px webp per shot).
function check(p) {
  const lang = (c) =>
    c &&
    str(c.kick, 80) &&
    str(c.pitch, 300) &&
    Array.isArray(c.chaps) &&
    c.chaps.length >= 1 &&
    c.chaps.length <= 8 &&
    c.chaps.every((x) => str(x?.[0], 80) && str(x?.[1], 3000)) &&
    str(c.stack, 500) &&
    ["a11y", "codeNote", "credit", "note"].every(
      (k) => c[k] === undefined || str(c[k], 1500),
    );
  return (
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(p?.slug) &&
    p.slug.length <= 40 &&
    p.slug !== "bendata" &&
    str(p.name, 40) &&
    (p.group === undefined || str(p.group, LIMIT.name)) &&
    (p.groupEn === undefined || str(p.groupEn, LIMIT.name)) &&
    link(p.live) &&
    (p.code === undefined || link(p.code)) &&
    (p.credit === undefined || (str(p.credit[0], 80) && link(p.credit[1]))) &&
    lang(p.it) &&
    lang(p.en) &&
    Array.isArray(p.shots) &&
    p.shots.length >= 1 &&
    p.shots.length <= 10 &&
    p.shots.some((s) => s?.kind === "d") &&
    p.shots.every(
      (s) =>
        ["p", "d"].includes(s?.kind) &&
        str(s.it, 80) &&
        str(s.en, 80) &&
        str(s.ai, 200) &&
        str(s.ae, 200) &&
        [s.w, s.h].every((n) => Number.isInteger(n) && n >= 200 && n <= 4000),
    )
  );
}

async function addProject(req, env) {
  if (!ready(env)) return json({ error: "not configured" }, 503);
  let f, p;
  try {
    f = await req.formData();
    p = JSON.parse(f.get("project"));
  } catch {
    return json({ error: "bad form" }, 400);
  }
  if (!check(p)) return json({ error: "invalid fields" }, 400);

  // name the files like the existing ones: slug-p1, slug-d1 ... phones first (the cover is -d1)
  const n = { p: 0, d: 0 },
    files = [];
  const order = p.shots
    .map((s, i) => [s, i])
    .sort((a, b) => (a[0].kind === "p" ? 0 : 1) - (b[0].kind === "p" ? 0 : 1));
  const shots = [];
  for (const [s, i] of order) {
    const file = `${p.slug}-${s.kind}${++n[s.kind]}`;
    for (const [field, name, max] of [
      [`img${i}`, `${file}.webp`, MAX.full],
      [`img${i}s`, `${file}-640.webp`, MAX.small],
    ]) {
      const blob = f.get(field);
      const b =
        blob instanceof Blob && new Uint8Array(await blob.arrayBuffer());
      if (!b || b.length > max || !isWebp(b))
        return json({ error: `${field}: webp up to ${max / 1e3} KB` }, 400);
      files.push([`public/img/${name}`, b]);
    }
    shots.push([file, s.it, s.en, s.w, s.h, s.ai, s.ae]); // alt text last: hand-written projects use the caption as alt
  }

  // one commit for the whole project (Git Data API), so Workers Builds redeploys once
  try {
    return await commit(env, async (read) => {
      const [added, ord] = await Promise.all([read(ADDED), read(ORDER)]);
      if ([...PROJECTS, ...added].some((x) => x.slug === p.slug))
        return json({ error: "slug already used" }, 409);
      const { slug, name, live, code, credit, it, en } = p;
      added.push({ slug, name, shots, live, code, credit, it, en });
      // a new project goes last in the group picked in the form (a new name makes a new group at the end); without one, the last group
      const g = p.group?.trim().toLowerCase(),
        grp = g ? ord.find((x) => x.name.toLowerCase() === g) : ord.at(-1);
      if (grp) grp.slugs.push(slug);
      else if (ord.length >= LIMIT.max)
        return json({ error: "too many groups" }, 400);
      else
        ord.push({
          name: p.group.trim(),
          en: p.groupEn?.trim(),
          slugs: [slug],
        });
      return {
        message: `Add project ${name} from /admin`,
        files: [...files, [ADDED, enc(added)], [ORDER, enc(ord)]],
        ok: { slug },
      };
    });
  } catch (e) {
    console.error("admin commit failed", e.message);
    return json({ error: "github failed" }, 502);
  }
}

/* ---------- GitHub (Git Data API) ---------- */
const ADDED = "src/content/added.json",
  ORDER = "src/content/order.json";
const enc = (x) => new TextEncoder().encode(JSON.stringify(x, null, 2) + "\n");
const gh =
  (env) =>
  (path, body, method = body ? "POST" : "GET") =>
    fetch(
      `${env.GH_API || "https://api.github.com"}/repos/${env.GH_REPO}/${path}`,
      {
        method,
        headers: {
          Authorization: `Bearer ${env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-admin",
        },
        body: body && JSON.stringify(body),
      },
    ).then(async (r) => {
      if (!r.ok) throw new Error(`${path} ${r.status}`);
      return r.json();
    });
// the branch head, and a reader for its JSON files
async function head(env) {
  const g = gh(env);
  const ref = await g(`git/ref/heads/${env.GH_BRANCH}`);
  const read = async (path) =>
    JSON.parse(
      new TextDecoder().decode(
        b64url(
          (await g(`contents/${path}?ref=${ref.object.sha}`)).content.replace(
            /\n/g,
            "",
          ),
        ),
      ),
    );
  return { g, ref, read };
}
// change(read) returns a Response (stop) or { message, files, ok }, written as one commit on top of the head
async function commit(env, change) {
  const { g, ref, read } = await head(env);
  const c = await change(read);
  if (c instanceof Response) return c;
  const base = await g(`git/commits/${ref.object.sha}`);
  const tree = await g("git/trees", {
    base_tree: base.tree.sha,
    tree: await Promise.all(
      c.files.map(async ([path, b]) => ({
        path,
        mode: "100644",
        type: "blob",
        sha: (
          await g("git/blobs", {
            content: btoa(
              Array.from(b, (x) => String.fromCharCode(x)).join(""),
            ),
            encoding: "base64",
          })
        ).sha,
      })),
    ),
  });
  const made = await g("git/commits", {
    message: c.message,
    tree: tree.sha,
    parents: [ref.object.sha],
  });
  await g(`git/refs/heads/${env.GH_BRANCH}`, { sha: made.sha }, "PATCH");
  return json({ ok: true, commit: made.sha, ...c.ok });
}

/* ---------- project order (groups) ---------- */
// order.json = [{ name, en, slugs }] (name = Italian): groups in order, each with its projects in order. Read at the repo head, so a just-added project shows before the redeploy.
const LIMIT = { max: 20, name: 40 };
const catalogue = (added) =>
  [
    [BENDATA, "built-in"],
    ...PROJECTS.filter((p) => !added.some((a) => a.slug === p.slug)).map(
      (p) => [p, "built-in"],
    ),
    ...added.map((p) => [p, "added"]),
  ].map(([p, source]) => ({
    slug: p.slug,
    title: p.name,
    source,
    cover: p.shots?.find((x) => /-d\d*$/.test(x[0]))?.[0] ?? `${p.slug}-d`, // first desktop shot; Bendata's is bendata-d
  }));
// every group with its projects; a project in no group joins the last group
const listed = (added, groups) => {
  const all = catalogue(added),
    seen = groups.flatMap((g) => g.slugs),
    out = groups.map((g) => ({
      name: g.name,
      en: groupEn(g),
      projects: g.slugs
        .map((s) => all.find((p) => p.slug === s))
        .filter(Boolean),
    }));
  out.at(-1).projects.push(...all.filter((p) => !seen.includes(p.slug)));
  return out;
};
const ready = (env) => env.GITHUB_TOKEN && env.GH_REPO && env.GH_BRANCH;

async function projects(env) {
  if (!ready(env)) return json({ error: "not configured" }, 503);
  try {
    const { read } = await head(env);
    const [added, groups] = await Promise.all([read(ADDED), read(ORDER)]);
    return json({ groups: listed(added, groups) });
  } catch (e) {
    console.error("admin projects failed", e.message);
    return json({ error: "github failed" }, 502);
  }
}

// one save for every change (add, rename, reorder or delete an empty group, move projects): the whole list of groups
async function setOrder(req, env) {
  if (!ready(env)) return json({ error: "not configured" }, 503);
  let want;
  try {
    want = (await req.json()).groups;
  } catch {
    return json({ error: "bad body" }, 400);
  }
  const names = Array.isArray(want)
    ? want.map((g) => (typeof g?.name === "string" ? g.name.trim() : ""))
    : [];
  const slugs = Array.isArray(want) ? want.flatMap((g) => g?.slugs) : [];
  if (
    !Array.isArray(want) ||
    want.length < 1 ||
    want.length > LIMIT.max ||
    names.some((n) => !n || n.length > LIMIT.name) ||
    new Set(names.map((n) => n.toLowerCase())).size !== names.length ||
    !want.every(
      (g) => Array.isArray(g.slugs) && (!g.en || str(g.en, LIMIT.name)),
    ) ||
    !slugs.every((s) => typeof s === "string") ||
    new Set(slugs).size !== slugs.length
  )
    return json({ error: "invalid groups" }, 400);
  const groups = want.map((g, i) => ({
    name: names[i],
    en: g.en?.trim() || undefined, // without it the English home shows the Italian name
    slugs: g.slugs,
  }));
  try {
    return await commit(env, async (read) => {
      const [added, cur] = await Promise.all([read(ADDED), read(ORDER)]);
      const now = listed(added, cur).flatMap((g) =>
        g.projects.map((p) => p.slug),
      );
      if (slugs.length !== now.length || !now.every((s) => slugs.includes(s)))
        return json({ error: "projects changed" }, 409); // not the same projects: reload the list
      return {
        message: "Change the project groups and order from /admin",
        files: [[ORDER, enc(groups)]],
        ok: { groups },
      };
    });
  } catch (e) {
    console.error("admin order failed", e.message);
    return json({ error: "github failed" }, 502);
  }
}

export async function admin(req, env, url) {
  if (!(await verified(req, env, url)))
    return json({ error: "forbidden" }, 403);
  if (url.pathname === "/api/admin/stats" && req.method === "GET")
    return stats(env, url);
  if (url.pathname === "/api/admin/chat" && req.method === "GET")
    return chatStats(env, url);
  if (url.pathname === "/api/admin/projects" && req.method === "GET")
    return projects(env);
  if (req.method === "POST" && req.headers.get("Origin") !== url.origin)
    return json({ error: "forbidden" }, 403);
  if (url.pathname === "/api/admin/project" && req.method === "POST")
    return addProject(req, env);
  if (url.pathname === "/api/admin/order" && req.method === "POST")
    return setOrder(req, env);
  return json({ error: "not found" }, 404);
}
