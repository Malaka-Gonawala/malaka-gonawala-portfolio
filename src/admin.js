// /api/admin/*: only for Malaka, behind Cloudflare Access. Every request must carry a valid Access JWT.
// Vars: ACCESS_TEAM (e.g. "name.cloudflareaccess.com"), ACCESS_AUD, GH_REPO ("owner/repo"), GH_BRANCH, GH_API (tests only). Secret: GITHUB_TOKEN. The numbers (stats, assistant, speed) are in stats.js.
import { PROJECTS, BENDATA, groupEn } from "./content/projects.js";
import { stats, chatStats, speed } from "./stats.js";

const json = (body, status = 200) => Response.json(body, { status });
const b64url = (s) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) =>
    c.charCodeAt(0),
  );

/* The login ends with the browser (Malaka 12-31): Cloudflare's own cookie lasts 24 hours, so the panel also needs this one, which has no end date and goes when the browser closes.
   It is given only right after a login (a token under a minute old). Its value is no secret: the Access token is checked every time. */
const SESSION = "mg-admin=1; Path=/; HttpOnly; Secure; SameSite=Lax";
const inSession = (req, who) =>
  who.dev || /(^|;\s*)mg-admin=1(;|$)/.test(req.headers.get("Cookie") || "");
// the panel, or a new login when the browser was closed since the last one
export async function panel(req, env, url, who) {
  if (!inSession(req, who) && !(who.iat > Date.now() / 1000 - 60)) {
    const out = "/cdn-cgi/access/logout";
    return new Response(null, {
      status: 302,
      headers: {
        // back here after logging out, which asks for the login; "?in" = already tried, so it can never go round in circles
        Location:
          url.search === "?in"
            ? out
            : `${out}?returnTo=${encodeURIComponent(`${url.origin}/admin?in`)}`,
        "Cache-Control": "no-store",
      },
    });
  }
  // "?in" never stays in the address bar: opened again after a restart, it would end on Cloudflare's log out page
  if (url.search === "?in")
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/admin",
        "Set-Cookie": SESSION,
        "Cache-Control": "no-store",
      },
    });
  const res = await env.ASSETS.fetch(new URL("/admin", url));
  if (inSession(req, who)) return res;
  const headers = new Headers(res.headers);
  headers.append("Set-Cookie", SESSION);
  return new Response(res.body, { status: res.status, headers });
}

let certs; // cached per Worker instance
// the claims of a valid Access token, or false
export async function verified(req, env, url) {
  // local dev only: DEV_ADMIN=1 in .dev.vars skips Access, and only on localhost
  if (env.DEV_ADMIN === "1" && url.hostname === "localhost")
    return { dev: true };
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
    return (
      (await crypto.subtle.verify(
        "RSASSA-PKCS1-v1_5",
        key,
        b64url(sig),
        new TextEncoder().encode(`${h}.${p}`),
      )) && claims
    );
  } catch {
    return false;
  }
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
  const who = await verified(req, env, url);
  if (!who || !inSession(req, who)) return json({ error: "forbidden" }, 403);
  if (url.pathname === "/api/admin/stats" && req.method === "GET")
    return stats(env, url);
  if (url.pathname === "/api/admin/chat" && req.method === "GET")
    return chatStats(env, url);
  if (url.pathname === "/api/admin/speed" && req.method === "GET")
    return speed(env, url);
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
