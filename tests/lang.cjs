// First visit in the browser's language: every page in the sitemap must send a visitor to its twin (a page missing from run_worker_first in wrangler.jsonc never does).
// Serve dist/ first (npx wrangler@4 dev --port 4173), then: node tests/lang.cjs.
const fs = require("fs"),
  path = require("path");
const BASE = process.env.BASE || "http://localhost:4173";
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  const pages = [
    ...fs
      .readFileSync(path.join(__dirname, "../dist/sitemap.xml"), "utf8")
      .matchAll(/<loc>([^<]+)/g),
  ].map((m) => new URL(m[1]).pathname);
  const get = async (p, lang, cookie) => {
    const r = await fetch(BASE + p, {
      redirect: "manual",
      headers: {
        "Sec-Fetch-Site": "none",
        "Accept-Language": lang,
        ...(cookie && { Cookie: cookie }),
      },
    });
    return [r.status, r.headers.get("location")];
  };
  check("sitemap has pages", pages.length > 20, pages.length);
  for (const p of pages) {
    const it = !/^\/en(\/|$)/.test(p),
      [own, other] = it ? ["it", "en"] : ["en", "it"],
      [s, to] = await get(p, other),
      twin = to && new URL(to, BASE).pathname;
    check(
      `${p}: a first visit in ${other} goes to its twin`,
      s === 302 && twin !== p && pages.includes(twin),
      `${s} ${to}`,
    );
    const stay = [await get(p, own), await get(p, other, `mg-lang=${own}`)];
    check(
      `${p}: stays for ${own} and for a remembered choice`,
      stay.every(([s]) => s === 200),
      stay.join(" | "),
    );
  }
  check(
    "/: a remembered en opens the English home",
    (await get("/", "it", "mg-lang=en"))[1] === "/en/",
  );
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
