// /admin project list and order (/api/admin/projects, /api/admin/order) against a fake GitHub API: no real calls, no token.
// Run after `npm run build`: node tests/admin-order.cjs (it rebuilds once with a test project, then puts everything back). It starts wrangler dev on port 4177 (DEV_ADMIN=1 skips Access, localhost only) and the fake API on 4997.
const http = require("http"),
  fs = require("fs"),
  { spawn, execSync } = require("child_process"),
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
const calls = [],
  blobs = {}; // sha -> base64 content, to read back what a commit wrote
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
                ? {
                    sha:
                      ((blobs["blob" + calls.length] =
                        body && JSON.parse(body).content),
                      "blob" + calls.length),
                  }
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
    const bl = w1.filter((c) => c.u === "git/blobs"),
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
      bl.length === 1 &&
        JSON.stringify(
          JSON.parse(Buffer.from(bl[0].body.content, "base64").toString()),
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

    // add project: images + added.json + order.json (slug appended) in one commit
    const webp = new Blob(
      [Buffer.concat([Buffer.from("RIFF\0\0\0\0WEBPVP8 "), Buffer.alloc(40)])],
      { type: "image/webp" },
    );
    const lang = (L) => ({
      kick: L,
      pitch: `Pitch ${L}`,
      chaps: [["Uno", "Testo"]],
      stack: "HTML",
    });
    const fd = new FormData();
    fd.append(
      "project",
      JSON.stringify({
        slug: "yy-new",
        name: "YY New",
        live: "https://example.com",
        it: lang("it"),
        en: lang("en"),
        shots: [
          {
            kind: "d",
            it: "Home",
            en: "Home",
            ai: "Alt it",
            ae: "Alt en",
            w: 1280,
            h: 800,
          },
        ],
      }),
    );
    fd.append("img0", webp, "a.webp");
    fd.append("img0s", webp, "a-640.webp");
    const n2 = calls.length;
    r = await fetch(BASE + "/api/admin/project", {
      method: "POST",
      headers: { Origin: BASE },
      body: fd,
    }).then(async (x) => ({ status: x.status, ...(await x.json()) }));
    const w2 = calls.slice(n2),
      t2 = w2.find((c) => c.u === "git/trees")?.body.tree ?? [],
      file = (p) =>
        JSON.parse(
          Buffer.from(
            blobs[t2.find((e) => e.path === p)?.sha] ?? "",
            "base64",
          ).toString() || "null",
        );
    const addedNow = file("src/content/added.json"),
      orderNow = file("src/content/order.json");
    check(
      "add project: 200 with the commit",
      r.status === 200 && r.commit === "commit2" && r.slug === "yy-new",
      JSON.stringify(r),
    );
    check(
      "add project: one commit with 2 images, added.json and order.json",
      w2.filter((c) => c.u === "git/commits" && c.m === "POST").length === 1 &&
        JSON.stringify(t2.map((e) => e.path).sort()) ===
          JSON.stringify([
            "public/img/yy-new-d1-640.webp",
            "public/img/yy-new-d1.webp",
            "src/content/added.json",
            "src/content/order.json",
          ]),
      JSON.stringify(t2.map((e) => e.path)),
    );
    check(
      "add project: slug appended to order.json",
      JSON.stringify(orderNow) === JSON.stringify([...ORDER, "yy-new"]),
      JSON.stringify(orderNow),
    );
    check(
      "add project: added.json keeps the old one and adds the new",
      addedNow?.map((p) => p.slug).join() === "zz-test,yy-new",
    );

    // build what that commit wrote (the new project only) and follow the next links
    process.kill(-w.pid);
    const C = path.join(ROOT, "src/content"),
      IMG = path.join(ROOT, "public/img"),
      keep = ["added.json", "order.json"].map((f) => [
        f,
        fs.readFileSync(path.join(C, f), "utf8"),
      ]);
    try {
      fs.writeFileSync(
        path.join(C, "added.json"),
        JSON.stringify(addedNow.filter((p) => p.slug === "yy-new")),
      );
      fs.writeFileSync(
        path.join(C, "order.json"),
        JSON.stringify(orderNow.filter((s) => s !== "zz-test")),
      );
      for (const f of ["yy-new-d1.webp", "yy-new-d1-640.webp"])
        fs.copyFileSync(path.join(IMG, "shitos-d1.webp"), path.join(IMG, f));
      execSync("npm run build", { cwd: ROOT, stdio: "ignore" });
      const next = (f) =>
        fs
          .readFileSync(path.join(ROOT, "dist", f), "utf8")
          .match(/<nav class="nextp3"[^]*?<\/nav>/)?.[0] ?? "";
      check(
        "build: the last project now leads to the new one",
        next("lavori/antigravity-bikes.html").includes(
          'href="/lavori/yy-new"',
        ) && next("en/work/antigravity-bikes.html").includes(">YY New</a>"),
      );
      check(
        "build: the new one wraps to the first (Bendata)",
        next("lavori/yy-new.html").includes('href="/lavori/bendata"') &&
          next("en/work/yy-new.html").includes('href="/en/work/bendata"'),
      );
    } finally {
      for (const [f, t] of keep) fs.writeFileSync(path.join(C, f), t);
      for (const f of ["yy-new-d1.webp", "yy-new-d1-640.webp"])
        fs.rmSync(path.join(IMG, f), { force: true });
      execSync("npm run build", { cwd: ROOT, stdio: "ignore" });
    }
  } finally {
    try {
      process.kill(-w.pid);
    } catch {}
    api.close();
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
