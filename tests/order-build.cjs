// Project order (src/content/order.json, groups of slugs) drives only "Next project" on the project pages.
// Builds once as is, once with shuffled groups: the next links follow the new order across the groups (and wrap),
// while home, menu, v1 cards and sitemap stay byte for byte the same. Then puts order.json back and rebuilds.
// Run: node tests/order-build.cjs (no server needed).
const fs = require("fs"),
  path = require("path"),
  { execSync } = require("child_process");
const ROOT = path.join(__dirname, ".."),
  FILE = path.join(ROOT, "src/content/order.json"),
  DIST = path.join(ROOT, "dist");
const saved = fs.readFileSync(FILE, "utf8");
const TEST = [
  { name: "Uno", slugs: ["fortheroot", "holo-service"] },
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
const SAME = [
  "index.html",
  "en/index.html",
  "v1/index.html",
  "sitemap.xml",
  "chi-sono.html",
];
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
} finally {
  fs.writeFileSync(FILE, saved);
  build();
}
console.log(`${fails} failures`);
process.exit(fails ? 1 : 0);
