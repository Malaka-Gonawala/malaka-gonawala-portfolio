// Pictures you can click (Malaka 1-1): every project picture opens its project, like the link next to it.
// Needs the site on port 4173 (npx wrangler dev --port 4173). Run: node tests/pics.cjs
const { chromium } = require("playwright");
const BASE = "http://localhost:4173";
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const SLUGS = [
  "shitos-barber",
  "holo-service",
  "forvalue",
  "fortheroot",
  "antigravity-bikes",
];

(async () => {
  const b = await chromium.launch();
  const open = async (path, o = {}) => {
    const c = await b.newContext({
      viewport: { width: o.w || 1280, height: o.h || 900 },
      reducedMotion: o.calm === false ? "no-preference" : "reduce",
      hasTouch: !!o.touch,
      isMobile: !!o.touch,
    });
    await c.addCookies([
      {
        name: "mg-lang",
        value: path.startsWith("/en") ? "en" : "it",
        url: BASE,
      },
    ]);
    // other sites are not opened for real
    await c.route(
      (u) => u.origin !== BASE,
      (r) => r.fulfill({ contentType: "text/html", body: "ok" }),
    );
    const p = await c.newPage();
    p.touch = o.touch;
    await p.goto(BASE + path);
    await p.waitForTimeout(o.calm === false ? 3600 : 400);
    return p;
  };
  const hit = async (p, sel) => {
    const l = p.locator(sel).first();
    await l.scrollIntoViewIfNeeded();
    await p.waitForTimeout(300);
    return p.touch ? l.tap() : l.click();
  };
  /* where a click on `sel` leads: this tab or a new one */
  const goes = async (p, sel, to) => {
    const tab = p.context().waitForEvent("page", { timeout: 4000 });
    tab.catch(() => {});
    await hit(p, sel);
    const u = await Promise.race([
      tab.then((t) => t.waitForURL(/^https?:/).then(() => t.url())),
      p
        .waitForURL((x) => to.test(x.href), { timeout: 4000 })
        .then(() => p.url()),
    ]).catch((e) => "nothing: " + e.message.split("\n")[0]);
    return [to.test(u), u];
  };
  const one = async (name, path, sel, to, o = {}) => {
    const p = await open(path, o);
    if (o.before) await o.before(p);
    check(name, ...(await goes(p, sel, to)));
    await p.context().close();
  };

  const jobs = [];
  for (const [l, home, work, about, lab, pk] of [
    ["it", "/", "/lavori/", "/chi-sono", "/lab", "/pacchetti"],
    ["en", "/en/", "/en/work/", "/en/about", "/en/lab", "/en/packages"],
  ]) {
    const to = (s) => new RegExp(`^${BASE}${work}${s}$`);
    jobs.push(
      [`${l} home: Bendata`, home, ".wf-m", to("bendata")],
      [
        `${l} home, phone: Bendata`,
        home,
        ".wf-m",
        to("bendata"),
        { w: 390, h: 844, touch: true },
      ],
      ...SLUGS.map((s) => [
        `${l} home: ${s}`,
        home,
        `.wr:has(a[href$="/${s}"]) .wr-i`,
        to(s),
        { before: (p) => p.click(`.wr:has(a[href$="/${s}"]) summary`) },
      ]),
      [
        `${l} home: portrait to About`,
        home,
        ".abm-ph",
        new RegExp(about + "$"),
      ],
      [
        `${l} about: Pretty Sri Lanka`,
        about,
        ".gn-i >> nth=0",
        /^https:\/\/prettysrilanka\.netlify\.app\/$/,
      ],
      [`${l} about: Bendata`, about, ".gn-i >> nth=1", to("bendata")],
      [
        `${l} lab: Pretty Sri Lanka`,
        lab,
        ".origin-i",
        /^https:\/\/prettysrilanka\.netlify\.app\/$/,
      ],
      [
        `${l} lab: the picture in a card opens its site`,
        lab,
        "#c3 .card-i",
        /\/LeetSpeak\/$/,
        { before: (p) => p.click('.el-b[data-card="c3"]') },
      ],
      [
        `${l} project page: the cover opens the live site`,
        work + "shitos-barber",
        ".cover-i",
        /^https:\/\/shitosbarber\.netlify\.app/,
      ],
      [
        `${l} Bendata page: the cover opens the live site`,
        work + "bendata",
        ".cover-i",
        /^https:\/\/(?!localhost)/,
      ],
      ...SLUGS.filter((s) => s !== "fortheroot").map((s) => [
        `${l} packages: ${s}`,
        pk,
        `.pk-ex[href$="/${s}"] img`,
        to(s),
        {
          before: (p) =>
            p.evaluate(() =>
              document
                .querySelectorAll("details")
                .forEach((d) => (d.open = true)),
            ),
        },
      ]),
    );
  }
  jobs.push([
    "with animations and the page transition: a home row",
    "/",
    ".wr:first-child .wr-i",
    new RegExp(`^${BASE}/lavori/`),
    { calm: false, before: (p) => p.click(".wr:first-child summary") },
  ]);
  await Promise.all(
    [0, 1, 2, 3].map(async (k) => {
      for (let i = k; i < jobs.length; i += 4) await one(...jobs[i]);
    }),
  );

  const p = await open("/lab");
  await p.click(".pv-rest li >> nth=1");
  check("lab: a small picture opens its card", await p.isVisible("#c3"));
  await p.click("#c3 [data-close]");
  await p.waitForTimeout(100);
  check(
    "lab: closing it gives the focus to the project's button",
    await p.evaluate(() =>
      document.activeElement.matches("button[data-card=c3]"),
    ),
  );
  check(
    "every clickable picture shows the hand when the site's own cursor is off",
    await p.evaluate(() =>
      [...document.querySelectorAll("[data-cursor=view]")].every(
        (e) => getComputedStyle(e).cursor === "pointer",
      ),
    ),
  );
  await p.context().close();

  await b.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
