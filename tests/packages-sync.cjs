/* Project pages read prices from src/content/packages.js; this checks the built /pacchetti and home pages still show the same names, prices and lines.
   Run after npm run build: node tests/packages-sync.cjs */
const fs = require("fs");
const norm = (s) =>
  s
    .replace(/&nbsp;|\u00a0/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
(async () => {
  const { PACKAGES } = await import("../src/content/packages.js");
  let fails = 0;
  for (const [lang, files] of [
    ["it", ["dist/index.html", "dist/pacchetti.html"]],
    ["en", ["dist/en/index.html", "dist/en/packages.html"]],
  ])
    for (const f of files) {
      const html = norm(fs.readFileSync(f, "utf8"));
      for (const [id, p] of Object.entries(PACKAGES))
        for (const s of f.includes("index") ? p[lang] : p[lang].slice(0, 2))
          if (!html.includes(norm(s))) {
            fails++;
            console.log(`FAIL ${f}: ${id} "${s}" not found`);
          }
    }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
