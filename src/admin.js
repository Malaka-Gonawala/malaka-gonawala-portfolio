// /api/admin/*: only for Malaka, behind Cloudflare Access. Every request must carry a valid Access JWT.
// Vars: CF_ACCOUNT_ID, CF_SITE_TAG (stats, below), ACCESS_TEAM (e.g. "name.cloudflareaccess.com"), ACCESS_AUD, GH_REPO ("owner/repo"), GH_BRANCH. Secrets: GITHUB_TOKEN, CF_API_TOKEN.
import { PROJECTS } from "./content/projects.js";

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
  if (!env.GITHUB_TOKEN || !env.GH_REPO || !env.GH_BRANCH)
    return json({ error: "not configured" }, 503);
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
  const gh = (path, body, method = body ? "POST" : "GET") =>
    fetch(`https://api.github.com/repos/${env.GH_REPO}/${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-admin",
      },
      body: body && JSON.stringify(body),
    }).then(async (r) => {
      if (!r.ok) throw new Error(`${path} ${r.status}`);
      return r.json();
    });
  const ADDED = "src/content/added.json";
  try {
    const ref = await gh(`git/ref/heads/${env.GH_BRANCH}`);
    const base = await gh(`git/commits/${ref.object.sha}`);
    const cur = await gh(`contents/${ADDED}?ref=${ref.object.sha}`);
    const added = JSON.parse(
      new TextDecoder().decode(b64url(cur.content.replace(/\n/g, ""))),
    );
    if ([...PROJECTS, ...added].some((x) => x.slug === p.slug))
      return json({ error: "slug already used" }, 409);
    const { slug, name, live, code, credit, it, en } = p;
    added.push({ slug, name, shots, live, code, credit, it, en });
    files.push([
      ADDED,
      new TextEncoder().encode(JSON.stringify(added, null, 2) + "\n"),
    ]);
    const tree = await gh("git/trees", {
      base_tree: base.tree.sha,
      tree: await Promise.all(
        files.map(async ([path, b]) => ({
          path,
          mode: "100644",
          type: "blob",
          sha: (
            await gh("git/blobs", {
              content: btoa(
                Array.from(b, (c) => String.fromCharCode(c)).join(""),
              ),
              encoding: "base64",
            })
          ).sha,
        })),
      ),
    });
    const commit = await gh("git/commits", {
      message: `Add project ${name} from /admin`,
      tree: tree.sha,
      parents: [ref.object.sha],
    });
    await gh(`git/refs/heads/${env.GH_BRANCH}`, { sha: commit.sha }, "PATCH");
    return json({ ok: true, commit: commit.sha, slug });
  } catch (e) {
    console.error("admin commit failed", e.message);
    return json({ error: "github failed" }, 502);
  }
}

export async function admin(req, env, url) {
  if (!(await verified(req, env, url)))
    return json({ error: "forbidden" }, 403);
  if (url.pathname === "/api/admin/stats" && req.method === "GET")
    return stats(env, url);
  if (url.pathname === "/api/admin/project" && req.method === "POST") {
    if (req.headers.get("Origin") !== url.origin)
      return json({ error: "forbidden" }, 403);
    return addProject(req, env);
  }
  return json({ error: "not found" }, 404);
}
