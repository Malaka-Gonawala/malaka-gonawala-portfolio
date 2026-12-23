// Project order (src/content/order.json) drives the build: builds once with a shuffled order and checks every place that uses it,
// then puts order.json back and rebuilds. Run: node tests/order-build.cjs (no server needed).
const fs = require("fs"),
  path = require("path"),
  { execSync } = require("child_process");
const ROOT = path.join(__dirname, ".."),
  FILE = path.join(ROOT, "src/content/order.json"),
  DIST = path.join(ROOT, "dist");
const saved = fs.readFileSync(FILE, "utf8");
const TEST = [
  "fortheroot",
  "holo-service",
  "bendata",
  "antigravity-bikes",
  "shitos-barber",
  "forvalue",
];
const NAME = {
  bendata: "Bendata",
  "shitos-barber": "Shitos Barber",
  "holo-service": "Holo Service",
  forvalue: "ForValue",
  fortheroot: "ForTheRoot",
  "antigravity-bikes": "Antigravity Bikes",
};
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const read = (f) => fs.readFileSync(path.join(DIST, f), "utf8");
const build = () => execSync("npm run build", { cwd: ROOT, stdio: "ignore" });

try {
  fs.writeFileSync(FILE, JSON.stringify(TEST) + "\n");
  build();
  for (const [lang, dir] of [
    ["it", "lavori"],
    ["en", "en/work"],
  ])
    TEST.forEach((s, i) => {
      const n = TEST[(i + 1) % TEST.length];
      const nav = read(`${dir}/${s}.html`).match(
        /<nav class="nextp3"[^]*?<\/nav>/,
      )?.[0];
      check(
        `${lang} ${s}: next is ${n}`,
        nav?.includes(`href="/${dir}/${n}"`) && nav.includes(`>${NAME[n]}</a>`),
        nav,
      );
    });
  for (const f of ["index.html", "en/index.html"]) {
    const menu = [
      ...read(f)
        .match(/<ul class="mn-pj">[^]*?<\/ul>/)[0]
        .matchAll(/\/(?:lavori|en\/work)\/([a-z-]+)/g),
    ].map((m) => m[1]);
    check(`${f}: menu follows the order`, menu.join() === TEST.join(), menu);
  }
  // home: groups stay, rows inside each group follow the order, numbers follow the rows
  const home = read("index.html");
  const rows = [
    ...home.matchAll(
      /<li class="wr" id="p\d">[^]*?wr-n lbl">(\d\d)<[^]*?\/lavori\/([a-z-]+)"/g,
    ),
  ].map((m) => [m[2], m[1]]);
  check(
    "home rows: clients then school, each in the new order, numbered 02-06",
    JSON.stringify(rows) ===
      JSON.stringify([
        ["holo-service", "02"],
        ["shitos-barber", "03"],
        ["fortheroot", "04"],
        ["antigravity-bikes", "05"],
        ["forvalue", "06"],
      ]),
    JSON.stringify(rows),
  );
  const v1 = [...read("v1/index.html").matchAll(/card__title">([^<]+)</g)].map(
    (m) => m[1],
  );
  check(
    "v1 project cards follow the order (experiments after)",
    v1.slice(0, TEST.length).join() === TEST.map((s) => NAME[s]).join(),
    v1,
  );
  const map = [...read("sitemap.xml").matchAll(/\/lavori\/([a-z-]+)</g)].map(
    (m) => m[1],
  );
  check(
    "sitemap project pages follow the order (Bendata's own entry stays first)",
    map.filter((s) => s !== "bendata").join() ===
      TEST.filter((s) => s !== "bendata").join(),
    map,
  );
} finally {
  fs.writeFileSync(FILE, saved);
  build();
}
console.log(`${fails} failures`);
process.exit(fails ? 1 : 0);
