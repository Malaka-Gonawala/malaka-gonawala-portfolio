// Full check loop (ported from the v5 redesign suite). Build, then serve dist/ first:
//   npm run build && npx vite preview --port 4173
//   node tests/check.cjs            (PAGES=/,/chi-sono to run a few)
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:4173";
const DIST = __dirname + "/../dist";
const file = (p) => DIST + (p.endsWith("/") ? p + "index.html" : p + ".html");
const PAGES = process.env.PAGES
  ? process.env.PAGES.split(",")
  : fs
      .readdirSync(DIST, { recursive: true })
      .filter((f) => f.endsWith(".html"))
      .map(
        (f) =>
          "/" + f.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, ""),
      )
      .filter(
        (f) => !f.startsWith("/v1/") && !f.startsWith("/admin"),
      ); /* the archived v1 site has its own check, tests/v1.cjs, run at the end */
const VIEWS = [
  [1920, 1080],
  [1280, 800],
  [1280, 720],
  [390, 844],
];
const THEMES = ["dark", "light"];
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const fails = [];
const fail = (ctx, msg) => {
  fails.push(`${ctx}: ${msg}`);
};

(async () => {
  const b = await chromium.launch();
  let runs = 0;
  for (const [w, h] of VIEWS)
    for (const th of THEMES)
      for (const motion of ["reduce", "no-preference"]) {
        if (motion === "no-preference" && h === 720) continue;
        const ctx = await b.newContext(
          w < 500
            ? {
                viewport: { width: w, height: h },
                isMobile: true,
                hasTouch: true,
                deviceScaleFactor: 3,
                reducedMotion: motion,
              }
            : { viewport: { width: w, height: h }, reducedMotion: motion },
        );
        await ctx.addInitScript((t) => {
          try {
            localStorage.setItem("mg-theme", t);
          } catch (_) {}
        }, th);
        // GoatCounter is external: stub it so tests never wait on (or count) a real visit
        await ctx.route("https://gc.zgo.at/**", (r) =>
          r.fulfill({ contentType: "text/javascript", body: "" }),
        );
        const p = await ctx.newPage();
        let errs = [];
        p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
        p.on("pageerror", (e) => errs.push(String(e)));
        p.on("requestfailed", (r) => {
          if (r.url().startsWith(BASE)) errs.push("404 " + r.url());
        });
        p.on("response", (r) => {
          if (r.url().startsWith(BASE) && r.status() >= 400)
            errs.push(r.status() + " " + r.url());
        });
        for (const pg of PAGES) {
          const c = `${pg} ${w}x${h} ${th} ${motion}`;
          errs = [];
          await p.goto(BASE + pg, { waitUntil: "networkidle" });
          await p.evaluate(() => document.fonts.ready);
          // scroll through so every once-only animation plays, then wait for them to end
          await p.evaluate(async () => {
            for (let y = 0; y <= document.body.scrollHeight; y += 300) {
              scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 30));
            }
          });
          await p.waitForTimeout(motion === "reduce" ? 100 : 4300);
          runs++;
          const r = await p.evaluate(() => {
            const out = {};
            out.overflow =
              Math.max(document.documentElement.scrollWidth, innerWidth) -
              screen.width;
            out.h1 = document.querySelectorAll("h1").length;
            out.theme = document.documentElement.dataset.theme;
            out.noAlt = [...document.images].filter(
              (i) => !i.hasAttribute("alt"),
            ).length;
            out.broken = [...document.images]
              .filter((i) => i.complete && i.naturalWidth === 0)
              .map((i) => i.src);
            // end state: nothing left hidden, blurred or clipped after motion
            out.hidden = [...document.querySelectorAll("main *")]
              .filter((el) => {
                const s = getComputedStyle(el);
                return (
                  el.getClientRects().length &&
                  !el.matches(
                    ".chip-r input, .ac-o input, .pc-in, .hero *, .hero, .wx-pv, .wx-pv *, .cpm *, .sc-line, .hs-sheet",
                  ) &&
                  (parseFloat(s.opacity) < 0.99 ||
                    (s.filter !== "none" &&
                      s.filter.includes("blur(") &&
                      !s.filter.includes("blur(0")) ||
                    (s.clipPath !== "none" && s.clipPath.includes("100%")))
                );
              })
              .map((el) => el.className || el.tagName)
              .slice(0, 5);
            out.steps = [
              ...document.querySelectorAll(".track-l li, li.gn, div.gn"),
            ].filter((el) => !el.getClientRects().length).length;
            out.lang = document.documentElement.lang;
            out.links = [...document.querySelectorAll("a[href]")]
              .map((a) => a.getAttribute("href"))
              .filter((h) => !/^(https?:|mailto:|#)/.test(h))
              .map((h) => h.split("#")[0]);
            out.small = [
              ...document.querySelectorAll("main *, header *, footer *"),
            ]
              .filter((el) => {
                if (
                  !el.getClientRects().length ||
                  ![...el.childNodes].some(
                    (n) => n.nodeType === 3 && n.textContent.trim(),
                  )
                )
                  return false;
                const fs = parseFloat(getComputedStyle(el).fontSize);
                return fs < 11.9 && !el.classList.contains("note");
              })
              .map((el) => el.className || el.tagName)
              .slice(0, 5);
            out.wrap = [...document.querySelectorAll("a")]
              .filter(
                (a) =>
                  getComputedStyle(a).display === "inline" &&
                  a.getClientRects().length > 1,
              )
              .map((a) => a.textContent.trim().slice(0, 30));
            const cta = document.querySelector(".hero .btn-p, .nf .btn-p");
            out.fold = cta
              ? cta.getBoundingClientRect().bottom + scrollY - innerHeight
              : -1;
            return out;
          });
          if (r.wrap.length) fail(c, "link wraps to 2 lines: " + r.wrap);
          if (r.fold > 0)
            fail(c, "primary CTA below the fold by " + Math.round(r.fold));
          if (/lab/.test(pg) && motion === "reduce") {
            for (const id of await p.$$eval("dialog.card", (ds) =>
              ds.map((x) => x.id),
            )) {
              await p.evaluate((id) => {
                scrollTo(0, 0);
                document.querySelector(`[data-card=${id}]`).click();
              }, id);
              const o = await p.evaluate((id) => {
                const dl = document.getElementById(id),
                  f = dl.querySelector("figure,.card-sym"),
                  h2 = dl.querySelector("h2"),
                  n = dl.querySelector(".note");
                const fb = f.getBoundingClientRect().bottom;
                const bad =
                  h2.getBoundingClientRect().top < fb - 1 ||
                  (n && n.getBoundingClientRect().top < fb - 1);
                const ov = dl.scrollWidth - dl.clientWidth;
                dl.close();
                return { bad, ov };
              }, id);
              if (o.bad)
                fail(c, "dialog " + id + " content overlaps the image");
              if (o.ov > 0) fail(c, "dialog " + id + " horizontal overflow");
            }
          }
          if (r.overflow > 0) fail(c, "horizontal overflow " + r.overflow);
          if (r.steps) fail(c, r.steps + " timeline steps not rendered");
          if (r.h1 !== 1) fail(c, "h1 count " + r.h1);
          if (r.theme !== th) fail(c, "theme not applied");
          if (r.noAlt) fail(c, "images without alt " + r.noAlt);
          if (r.broken.length) fail(c, "broken images " + r.broken);
          if (r.hidden.length)
            fail(c, "content not at final state: " + r.hidden);
          if (r.small.length) fail(c, "text under 12px: " + r.small);
          for (const l of r.links) {
            const u = l.split("?")[0];
            if (u && !fs.existsSync(/\.\w+$/.test(u) ? DIST + u : file(u)))
              fail(c, "dead local link " + l);
          }
          if (errs.length) fail(c, "console/network: " + errs.join(" | "));
          // axe (WCAG 2.2 AA) once per theme+view in reduced motion
          if (motion === "reduce") {
            await p.addScriptTag({ content: AXE });
            const ax = await p.evaluate(async () =>
              (
                await axe.run(document, {
                  runOnly: [
                    "wcag2a",
                    "wcag2aa",
                    "wcag21aa",
                    "wcag22aa",
                    "best-practice",
                  ],
                })
              ).violations.map(
                (v) =>
                  `${v.id}(${v.nodes.length}): ${v.nodes
                    .slice(0, 2)
                    .map((n) => n.target.join(" "))
                    .join(", ")}`,
              ),
            );
            if (ax.length) fail(c, "axe " + ax.join(" ; "));
          }
        }
        // keyboard: first Tab lands on the skip link, it is visible, and focus rings show
        if (motion === "reduce") {
          await p.goto(BASE + "/");
          await p.keyboard.press("Tab");
          const k = await p.evaluate(() => {
            const a = document.activeElement,
              r = a.getBoundingClientRect();
            return {
              cls: a.className,
              top: r.top,
              ol: getComputedStyle(a).outlineStyle,
            };
          });
          if (k.cls !== "skip" || k.top < 0)
            fail(
              `keyboard ${w} ${th}`,
              "skip link not first/visible " + JSON.stringify(k),
            );
          await p.keyboard.press("Tab");
          const k2 = await p.evaluate(
            () => getComputedStyle(document.activeElement).outlineStyle,
          );
          if (k2 === "none")
            fail(`keyboard ${w} ${th}`, "no focus ring on 2nd stop");
        }
        await ctx.close();
      }
  // interactions
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  const ready = () =>
    p.waitForFunction(
      () =>
        !document.querySelector(".lx") &&
        !document.documentElement.classList.contains("pt-in"),
    ); /* a visitor cannot click through the loader */
  await p.goto(BASE + "/lab");
  await ready();
  await p.click("[data-card=c1]");
  if (!(await p.evaluate(() => document.getElementById("c1").open)))
    fail("lab", "card did not open");
  await p.keyboard.press("Escape");
  if (await p.evaluate(() => document.getElementById("c1").open))
    fail("lab", "Esc did not close");
  if (!(await p.evaluate(() => document.activeElement.dataset.card === "c1")))
    fail("lab", "focus not returned");
  await p.goto(BASE + "/contatti");
  await ready(); /* the messenger: one composer, each answer waits for Malaka */
  const say = async (v) => {
    await p.waitForTimeout(150);
    await p.waitForFunction(
      () =>
        document.querySelector(".ct3-log").getAttribute("aria-busy") ===
        "false",
      null,
      { timeout: 15000 },
    );
    await p.fill("#cmp", v);
    await p.keyboard.press("Enter");
  };
  await say("");
  if (await p.evaluate(() => document.getElementById("cmp-e").hidden))
    fail("contact", "empty name passed");
  await say("Anna");
  await p.waitForTimeout(150);
  await p.waitForFunction(
    () =>
      document.querySelector(".ct3-log").getAttribute("aria-busy") === "false",
  );
  await p.click(".ct3-qr button >> nth=0");
  await say("x");
  await say("");
  await say("a@");
  if (await p.evaluate(() => document.getElementById("cmp-e").hidden))
    fail("contact", "bad email passed");
  await say("a@b.it");
  await p.waitForTimeout(150);
  await p.waitForFunction(
    () =>
      document.querySelector(".ct3-log").getAttribute("aria-busy") === "false",
  );
  const s = await p.evaluate(() => ({
    f: ["name", "msg", "mail"].map((i) => document.getElementById(i).value),
    q:
      document.querySelectorAll(".ct3-qr button, .ct3-go").length +
      (document.querySelector(".ct3-bar").hidden ? 0 : 9),
    t: document.querySelector("input[name=tipo]:checked")?.value,
  }));
  if (s.f.join() !== "Anna,x,a@b.it" || s.q !== 2 || !s.t)
    fail("contact", "messenger " + JSON.stringify(s));
  await p.goto(BASE + "/");
  await ready();
  const t0 = await p.evaluate(() => document.documentElement.dataset.theme);
  await p.click("[data-theme-toggle]");
  await p.waitForTimeout(900);
  const t1 = await p.evaluate(() => [
    document.documentElement.dataset.theme,
    localStorage.getItem("mg-theme"),
  ]);
  if (t1[0] === t0 || t1[1] !== t1[0])
    fail("theme", "toggle " + t0 + " -> " + t1);
  await b.close();
  console.log(`${runs} page runs, ${fails.length} failures`);
  fails.forEach((f) => console.log(" - " + f));
  const v1 = process.env.PAGES
    ? 0
    : require("child_process").spawnSync("node", [__dirname + "/v1.cjs"], {
        stdio: "inherit",
      }).status;
  process.exit(fails.length || v1 ? 1 : 0);
})();
