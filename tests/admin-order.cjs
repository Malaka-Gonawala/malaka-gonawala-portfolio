// /admin project list and order (/api/admin/projects, /api/admin/order) against a fake GitHub API: no real calls, no token.
// Run after `npm run build`: node tests/admin-order.cjs. It starts wrangler dev on port 4177 (DEV_ADMIN=1 skips Access, localhost only) and the fake API on 4997.
const http = require("http"),
  { spawn } = require("child_process"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4177";

// the repo at the branch head: one project added from /admin, not yet in order.json
const ORDER = [
  "bendata",
  "shitos-barber",
  "holo-service",
  "forvalue",
  "fortheroot",
  "antigravity-bikes",
];
const ADDED = [{ slug: "zz-test", name: "ZZ Test" }];
const b64 = (x) => Buffer.from(JSON.stringify(x)).toString("base64");
const calls = [];
const api = http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    const u = req.url.replace("/repos/me/site/", "");
    calls.push({
      m: req.method,
      u,
      auth: req.headers.authorization,
      body: body && JSON.parse(body),
    });
    const out =
      u === "git/ref/heads/main"
        ? { object: { sha: "head1" } }
        : u === "contents/src/content/added.json?ref=head1"
          ? { content: b64(ADDED) }
          : u === "contents/src/content/order.json?ref=head1"
            ? { content: b64(ORDER) }
            : u === "git/commits/head1"
              ? { tree: { sha: "tree1" } }
              : u === "git/blobs"
                ? { sha: "blob" + calls.length }
                : u === "git/trees"
                  ? { sha: "tree2" }
                  : u === "git/commits"
                    ? { sha: "commit2" }
                    : u === "git/refs/heads/main"
                      ? { ok: true }
                      : null;
    res
      .writeHead(out ? 200 : 404, { "content-type": "application/json" })
      .end(JSON.stringify(out ?? {}));
  });
});

let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const call = (p, body, origin = BASE) =>
  fetch(
    BASE + p,
    body === undefined
      ? {}
      : {
          method: "POST",
          headers: origin
            ? { Origin: origin, "content-type": "application/json" }
            : {},
          body: JSON.stringify(body),
        },
  ).then(async (r) => ({ status: r.status, ...(await r.json()) }));

(async () => {
  api.listen(4997);
  const w = spawn(
    "npx",
    [
      "-y",
      "wrangler@4",
      "dev",
      "--port",
      "4177",
      ...[
        "DEV_ADMIN:1",
        "GITHUB_TOKEN:gh-test",
        "GH_REPO:me/site",
        "GH_BRANCH:main",
        "GH_API:http://127.0.0.1:4997",
      ].flatMap((v) => ["--var", v]),
    ],
    { cwd: ROOT, stdio: "ignore", detached: true },
  );
  try {
    for (let i = 0; i < 60; i++) {
      try {
        await fetch(BASE + "/");
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
    // list
    let r = await call("/api/admin/projects");
    const slugs = r.projects?.map((p) => p.slug);
    check(
      "list follows order.json, the unlisted added project last",
      JSON.stringify(slugs) === JSON.stringify([...ORDER, "zz-test"]),
      JSON.stringify(r),
    );
    check(
      "list carries title and source",
      r.projects?.[0].title === "Bendata" &&
        r.projects[0].source === "built-in" &&
        r.projects.at(-1).title === "ZZ Test" &&
        r.projects.at(-1).source === "added",
    );
    check(
      "token sent as Bearer",
      calls.every((c) => c.auth === "Bearer gh-test"),
    );
    check("listing writes nothing", !calls.some((c) => c.m !== "GET"));

    // bad orders
    const all = [...ORDER, "zz-test"];
    const n0 = calls.length;
    check(
      "POST without same-site Origin: 403",
      (await call("/api/admin/order", { order: all }, "")).status === 403,
    );
    check(
      "not a list: 400",
      (await call("/api/admin/order", { order: "bendata" })).status === 400,
    );
    check(
      "duplicate slug: 400",
      (await call("/api/admin/order", { order: [...all.slice(1), "forvalue"] }))
        .status === 400,
    );
    check(
      "missing project: 409",
      (await call("/api/admin/order", { order: all.slice(1) })).status === 409,
    );
    check(
      "unknown project: 409",
      (await call("/api/admin/order", { order: [...all.slice(1), "nope"] }))
        .status === 409,
    );
    check(
      "no commit for a refused order",
      !calls.slice(n0).some((c) => c.m !== "GET"),
    );

    // good order: one commit with order.json only
    const want = [...all].reverse();
    const n1 = calls.length;
    r = await call("/api/admin/order", { order: want });
    const w1 = calls.slice(n1);
    const blobs = w1.filter((c) => c.u === "git/blobs"),
      tree = w1.find((c) => c.u === "git/trees"),
      commit = w1.find((c) => c.u === "git/commits" && c.m === "POST"),
      ref = w1.find((c) => c.u === "git/refs/heads/main");
    check(
      "new order: 200 with the commit",
      r.status === 200 &&
        r.commit === "commit2" &&
        JSON.stringify(r.order) === JSON.stringify(want),
      JSON.stringify(r),
    );
    check(
      "one blob: order.json as written",
      blobs.length === 1 &&
        JSON.stringify(
          JSON.parse(Buffer.from(blobs[0].body.content, "base64").toString()),
        ) === JSON.stringify(want),
    );
    check(
      "tree on the head tree, one file",
      tree?.body.base_tree === "tree1" &&
        tree.body.tree.length === 1 &&
        tree.body.tree[0].path === "src/content/order.json",
    );
    check(
      "one commit on the head, then the branch moves",
      commit?.body.parents[0] === "head1" &&
        ref?.m === "PATCH" &&
        ref.body.sha === "commit2" &&
        w1.filter((c) => c.m !== "GET").length === 4,
    );
  } finally {
    process.kill(-w.pid);
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
