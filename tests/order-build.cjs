// Project order (src/content/order.json, groups of slugs) drives the home page and "Next project" on the project pages.
// Builds as is, then with shuffled groups and a project added from /admin: the home shows the groups and their projects in order
// (no empty group) and the next links follow the order across the groups (and wrap), while menu, v1 cards and sitemap don't
// follow the order. Then puts the files back and rebuilds.
// Run: node tests/order-build.cjs (no server needed).
const fs = require("fs"),
  path = require("path"),
  { execSync } = require("child_process");
const ROOT = path.join(__dirname, ".."),
  FILE = path.join(ROOT, "src/content/order.json"),
  DIST = path.join(ROOT, "dist");
const saved = fs.readFileSync(FILE, "utf8");
const ADDED = path.join(ROOT, "src/content/added.json"),
  savedAdded = fs.readFileSync(ADDED, "utf8");
const TEST = [
  { name: "Uno", en: "One", slugs: ["fortheroot", "holo-service"] },
  { name: "Vuoto", slugs: [] },
  { name: "Due", slugs: ["bendata", "antigravity-bikes", "shitos-barber"] },
  { name: "Tre", slugs: ["forvalue"] },
];
const FLAT = TEST.flatMap((g) => g.slugs);
const NAME = {
  bendata: "Bendata",
  "shitos-barber": "Shitos Barber",
  "holo-service": "Holo Service",
  forvalue: "ForValue",
  fortheroot: "ForTheRoot",
  "antigravity-bikes": "Antigravity Bikes",
};
const SAME = ["v1/index.html", "sitemap.xml", "chi-sono.html"];
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const read = (f) => fs.readFileSync(path.join(DIST, f), "utf8");
const build = () => execSync("npm run build", { cwd: ROOT, stdio: "ignore" });

try {
  build();
  const before = Object.fromEntries(SAME.map((f) => [f, read(f)]));
  fs.writeFileSync(FILE, JSON.stringify(TEST) + "\n");
  build();
  for (const [lang, dir] of [
    ["it", "lavori"],
    ["en", "en/work"],
  ])
    FLAT.forEach((s, i) => {
      const n = FLAT[(i + 1) % FLAT.length];
      const nav = read(`${dir}/${s}.html`).match(
        /<nav class="nextp3"[^]*?<\/nav>/,
      )?.[0];
      check(
        `${lang} ${s}: next is ${n}`,
        nav?.includes(`href="/${dir}/${n}"`) && nav.includes(`>${NAME[n]}</a>`),
        nav,
      );
    });
  for (const f of SAME)
    check(`${f} unchanged by the order`, read(f) === before[f]);

  const home = (f) => {
    const h = read(f),
      s = h.slice(h.indexOf('id="lavori"'), h.indexOf('class="wx-pv"')),
      all = (re) => [...s.matchAll(re)].map((m) => m[1].trim());
    return {
      big: s.includes('class="wf"'),
      h2: all(/<h2[^>]*>([^<]*)/g).join(),
      groups: all(/wx-h">([^<]*)/g).join(),
      names: all(/<h3[^>]*>([^<]*)/g).join(),
      nums: all(/class="wr-n lbl">(\d+)/g).join(),
      html: s,
    };
  };
  const NAMES = FLAT.map((s) => NAME[s]).join();
  for (const [f, h2, groups] of [
    ["index.html", "Uno", "Due,Tre"],
    ["en/index.html", "One", "Due,Tre"], // no English name saved: the Italian one
  ]) {
    const r = home(f);
    check(
      `${f}: groups and projects in the saved order, no empty group, Bendata a row`,
      !r.big &&
        r.h2 === h2 &&
        r.groups === groups &&
        r.names === NAMES &&
        r.nums === "01,02,03,04,05,06",
      JSON.stringify({ ...r, html: "" }),
    );
  }

  // Bendata first again, a project added from /admin that is in no group (joins the last one)
  fs.writeFileSync(
    FILE,
    JSON.stringify([
      {
        name: "Tutti",
        en: "All",
        slugs: ["bendata", ...FLAT.filter((s) => s !== "bendata")],
      },
    ]),
  );
  const lang = {
    kick: "Occhiello",
    pitch: "Testo",
    chaps: [["A", "B"]],
    stack: "X",
  };
  fs.writeFileSync(
    ADDED,
    JSON.stringify([
      {
        slug: "zz-test",
        name: "ZZ Test",
        live: "https://example.com",
        shots: [
          ["zz-test-p1", "A", "A", 780, 1688, "a", "a"],
          ["zz-test-d1", "B", "B", 1280, 800, "b", "b"],
        ],
        it: lang,
        en: lang,
      },
    ]),
  );
  build();
  const r = home("index.html"),
    row = r.html.slice(r.html.lastIndexOf('<li class="wr"'));
  check(
    "one group: Bendata large, seven projects, no group heading",
    r.big &&
      r.groups === "" &&
      r.nums === "02,03,04,05,06,07" &&
      r.html.includes("01</span> / 07"),
    JSON.stringify({ ...r, html: "" }),
  );
  check(
    "an added project is a row with its first desktop picture, kicker and text",
    /ZZ Test/.test(row) &&
      row.includes('src="/img/zz-test-d1.webp"') &&
      row.includes('data-img="/img/zz-test-d1-640.webp"') &&
      row.includes('<span class="wr-m">Occhiello</span>') &&
      row.includes("<p>Testo</p>") &&
      row.includes('href="/lavori/zz-test"') &&
      !row.includes("srcset"),
    row,
  );
} finally {
  fs.writeFileSync(FILE, saved);
  fs.writeFileSync(ADDED, savedAdded);
  build();
}
console.log(`${fails} failures`);
process.exit(fails ? 1 : 0);
