// /admin project list and order (/api/admin/projects, /api/admin/order) against a fake GitHub API: no real calls, no token.
// Run after `npm run build`: node tests/admin-order.cjs (it rebuilds once with a test project, then puts everything back). It starts wrangler dev on port 4177 (DEV_ADMIN=1 skips Access, localhost only) and the fake API on 4997.
const http = require("http"),
  fs = require("fs"),
  { spawn, execSync } = require("child_process"),
  path = require("path");
const ROOT = path.join(__dirname, ".."),
  BASE = "http://localhost:4177";

// the repo at the branch head: groups as seeded, and one project added from /admin that is in no group yet
const GROUPS = [
  { name: "Lavori selezionati", slugs: ["bendata"] },
  {
    name: "Altri lavori per clienti",
    slugs: ["shitos-barber", "holo-service"],
  },
  {
    name: "Scuola ed esperimenti",
    slugs: ["forvalue", "fortheroot", "antigravity-bikes"],
  },
];
const ORDER = GROUPS.flatMap((g) => g.slugs);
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
            ? { content: b64(GROUPS) }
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
    check(
      "list: the launch groups come with their English names",
      r.groups?.map((g) => g.en).join() ===
        "Selected work,More client work,School and experiments",
    );
    const shape = r.groups?.map((g) => [g.name, g.projects.map((p) => p.slug)]);
    check(
      "list = the groups in order; the project in no group joins the last group",
      JSON.stringify(shape) ===
        JSON.stringify(
          GROUPS.map((g, i) => [
            g.name,
            i === 2 ? [...g.slugs, "zz-test"] : g.slugs,
          ]),
        ),
      JSON.stringify(r),
    );
    const flat = r.groups?.flatMap((g) => g.projects) ?? [];
    check(
      "list carries title and source",
      flat[0]?.title === "Bendata" &&
        flat[0].source === "built-in" &&
        flat.at(-1).title === "ZZ Test" &&
        flat.at(-1).source === "added",
    );
    check(
      "list carries each cover (first desktop shot)",
      flat.map((p) => p.cover).join() ===
        "bendata-d,shitos-d1,holo-d1,forvalue-d1,fortheroot-d1,antigravity-d1,zz-test-d",
      flat.map((p) => p.cover).join(),
    );
    check(
      "token sent as Bearer",
      calls.every((c) => c.auth === "Bearer gh-test"),
    );
    check("listing writes nothing", !calls.some((c) => c.m !== "GET"));

    // refused saves
    const all = [...ORDER, "zz-test"];
    const g = (...lists) => lists.map(([name, slugs]) => ({ name, slugs }));
    const ok3 = () => g(["A", all.slice(0, 2)], ["B", all.slice(2)]);
    const post = (groups, origin) =>
      call("/api/admin/order", { groups }, origin).then((x) => x.status);
    const n0 = calls.length;
    for (const [name, groups, code, origin] of [
      ["POST without same-site Origin", ok3(), 403, ""],
      ["not a list", "A", 400],
      ["no groups", [], 400],
      ["empty name", g(["  ", all]), 400],
      ["name over 40 characters", g(["x".repeat(41), all]), 400],
      [
        "two groups with the same name",
        g(["A", all.slice(0, 2)], ["a ", all.slice(2)]),
        400,
      ],
      [
        "English name over 40 characters",
        [{ name: "A", en: "x".repeat(41), slugs: all }],
        400,
      ],
      ["English name not text", [{ name: "A", en: { a: 1 }, slugs: all }], 400],
      ["slugs not a list", [{ name: "A", slugs: "bendata" }], 400],
      ["the same project twice", g(["A", all], ["B", ["forvalue"]]), 400],
      [
        "more than 20 groups",
        g(["A", all], ...Array.from({ length: 20 }, (_, i) => ["E" + i, []])),
        400,
      ],
      ["a project missing", g(["A", all.slice(1)]), 409],
      ["an unknown project", g(["A", [...all, "nope"]]), 409],
    ])
      check(`${name}: ${code}`, (await post(groups, origin)) === code);
    check(
      "no commit for a refused save",
      !calls.slice(n0).some((c) => c.m !== "GET"),
    );

    // one save: rename, reorder, add a group (empty, kept) and drop an empty one, move projects
    const want = g(
      ["Clienti", [all[2], all[0], all[1]]],
      ["Nuovo gruppo", []],
      ["Scuola", all.slice(3).reverse()],
    );
    want[0] = { name: "Clienti", en: "Clients", slugs: want[0].slugs };
    const n1 = calls.length;
    r = await call("/api/admin/order", {
      groups: [
        { ...want[0], name: "  Clienti ", en: " Clients " },
        ...want.slice(1),
      ],
    });
    const w1 = calls.slice(n1);
    const bl = w1.filter((c) => c.u === "git/blobs"),
      tree = w1.find((c) => c.u === "git/trees"),
      commit = w1.find((c) => c.u === "git/commits" && c.m === "POST"),
      ref = w1.find((c) => c.u === "git/refs/heads/main");
    check(
      "save: 200 with the commit (names trimmed)",
      r.status === 200 &&
        r.commit === "commit2" &&
        JSON.stringify(r.groups) === JSON.stringify(want),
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
      chaps: [["Uno", "Testo\nAltro"]],
      stack: "HTML",
    });
    const form = (extra) => {
      const fd = new FormData();
      fd.append(
        "project",
        JSON.stringify({
          ...extra,
          slug: "yy-prova",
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
      return fd;
    };
    const addP = (extra) =>
      fetch(BASE + "/api/admin/project", {
        method: "POST",
        headers: { Origin: BASE },
        body: form(extra),
      }).then(async (x) => ({ status: x.status, ...(await x.json()) }));
    const n2 = calls.length;
    r = await addP();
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
      r.status === 200 && r.commit === "commit2" && r.slug === "yy-prova",
      JSON.stringify(r),
    );
    check(
      "add project: one commit with 2 images, added.json and order.json",
      w2.filter((c) => c.u === "git/commits" && c.m === "POST").length === 1 &&
        JSON.stringify(t2.map((e) => e.path).sort()) ===
          JSON.stringify([
            "public/img/yy-prova-d1-640.webp",
            "public/img/yy-prova-d1.webp",
            "src/content/added.json",
            "src/content/order.json",
          ]),
      JSON.stringify(t2.map((e) => e.path)),
    );
    check(
      "add project: slug appended to the last group",
      JSON.stringify(orderNow) ===
        JSON.stringify(
          GROUPS.map((g, i) =>
            i === 2 ? { ...g, slugs: [...g.slugs, "yy-prova"] } : g,
          ),
        ),
      JSON.stringify(orderNow),
    );
    check(
      "add project: added.json keeps the old one and adds the new",
      addedNow?.map((p) => p.slug).join() === "zz-test,yy-prova",
    );
    // GP3: the form names a group; an existing one (any case) or a new one made at the end
    const orderAfter = async (group, groupEn) => {
      const n = calls.length,
        res = await addP({ group, groupEn }),
        t = calls.slice(n).find((c) => c.u === "git/trees")?.body.tree ?? [];
      return [
        res.status,
        JSON.parse(
          Buffer.from(
            blobs[t.find((e) => e.path === "src/content/order.json")?.sha] ??
              "",
            "base64",
          ).toString() || "null",
        ),
      ];
    };
    let [st, og] = await orderAfter("altri lavori per clienti");
    check(
      "add project: goes last in the group picked",
      st === 200 &&
        og[1].slugs.join() === "shitos-barber,holo-service,yy-prova" &&
        og.length === 3,
      JSON.stringify(og),
    );
    [st, og] = await orderAfter(" Lab ", "Lab EN ");
    check(
      "add project: a new group name makes a new group at the end",
      st === 200 &&
        og.length === 4 &&
        og[3].name === "Lab" &&
        og[3].en === "Lab EN" &&
        og[3].slugs.join() === "yy-prova",
      JSON.stringify(og),
    );
    [st] = await orderAfter("x".repeat(41));
    check("add project: group name over 40 refused", st === 400, st);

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
        JSON.stringify(addedNow.filter((p) => p.slug === "yy-prova")),
      );
      fs.writeFileSync(path.join(C, "order.json"), JSON.stringify(orderNow));
      for (const f of ["yy-prova-d1.webp", "yy-prova-d1-640.webp"])
        fs.copyFileSync(path.join(IMG, "shitos-d1.webp"), path.join(IMG, f));
      execSync("npm run build", { cwd: ROOT, stdio: "ignore" });
      const next = (f) =>
        fs
          .readFileSync(path.join(ROOT, "dist", f), "utf8")
          .match(/<nav class="nextp3"[^]*?<\/nav>/)?.[0] ?? "";
      check(
        "build: the last project now leads to the new one",
        next("lavori/antigravity-bikes.html").includes(
          'href="/lavori/yy-prova"',
        ) && next("en/work/antigravity-bikes.html").includes(">YY New</a>"),
      );
      check(
        "build: the new one wraps to the first (Bendata)",
        next("lavori/yy-prova.html").includes('href="/lavori/bendata"') &&
          next("en/work/yy-prova.html").includes('href="/en/work/bendata"'),
      );
      const [it, en] = ["lavori", "en/work"].map((d) =>
        fs.readFileSync(path.join(ROOT, "dist", d, "yy-prova.html"), "utf8"),
      );
      check(
        'build: "-p" in the address does not turn a desktop screenshot into a phone one',
        it.includes('class="shot shot-d"') && !it.includes("shot-p"),
      );
      check(
        "build: one point reads 'in breve' and keeps its line break",
        it.includes("Il progetto in breve<") &&
          en.includes("The project in brief<") &&
          it.includes("Testo\nAltro"),
      );
    } finally {
      for (const [f, t] of keep) fs.writeFileSync(path.join(C, f), t);
      for (const f of ["yy-prova-d1.webp", "yy-prova-d1-640.webp"])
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
