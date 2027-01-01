// Settings page (/impostazioni, /en/settings): every choice applies at once, survives a page change, and "Ripristina tutto" clears it all (mg-lang too).
// Run against a running site: npm run build, npx wrangler@4 dev --port 4173, then node tests/settings.cjs (BASE=... for another port).
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:4173";
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({
    viewport: { width: 1280, height: 900 },
    extraHTTPHeaders: { "Accept-Language": "it" },
  });
  const p = await c.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  const cls = () => p.evaluate(() => document.documentElement.className);
  // on/off rows are one switch (data-on/data-off values); the others are button groups
  const pressed = (k) =>
    p.evaluate((k) => {
      const s = document.querySelector(`[role=switch][data-k="${k}"]`);
      if (s) return s.dataset[s.ariaChecked === "true" ? "on" : "off"];
      return document.querySelector(`[data-k="${k}"][aria-pressed="true"]`)
        ?.dataset.v;
    }, k);
  const press = async (k, v) => {
    const s = await p.$(`[role=switch][data-k="${k}"]`);
    if (!s) return p.click(`[data-k="${k}"][data-v="${v}"]`);
    if ((await pressed(k)) !== v) await s.click();
  };

  await p.goto(BASE + "/impostazioni");
  check(
    "defaults: theme Automatico, Italiano, text Normale, cursor and surprises on",
    (await pressed("theme")) === "auto" &&
      (await pressed("lang")) === "it" &&
      (await pressed("z")) === "0" &&
      (await pressed("nocur")) === "0" &&
      (await pressed("noegg")) === "0",
  );

  for (const [k, label] of [
    ["rm", "reduce motion"],
    ["hc", "high contrast"],
    ["ul", "underline links"],
    ["nocur", "cursor off"],
    ["noegg", "surprises off"],
    ["noai", "assistant hidden"],
  ]) {
    await press(k, "1");
    check(
      `${label}: class ${k} on <html>`,
      (await cls()).split(" ").includes(k),
    );
  }
  await press("z", "2");
  check(
    "text size Più grande = 125%",
    (await p.evaluate(() => document.documentElement.style.fontSize)) ===
      "125%",
  );
  await press("theme", "light");
  check(
    "theme Chiaro",
    (await p.evaluate(() => document.documentElement.dataset.theme)) ===
      "light",
  );

  await p.goto(BASE + "/chi-sono");
  const kept = await cls();
  check(
    "choices kept on another page",
    ["rm", "hc", "ul", "nocur", "noegg", "noai"].every((k) =>
      kept.split(" ").includes(k),
    ) &&
      (await p.evaluate(() => document.documentElement.style.fontSize)) ===
        "125%" &&
      (await p.evaluate(() => document.documentElement.dataset.theme)) ===
        "light",
    kept,
  );
  check(
    "reduce motion: the page sees prefers-reduced-motion as reduce",
    await p.evaluate(
      () =>
        matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !matchMedia("(prefers-reduced-motion: no-preference)").matches,
    ),
  );
  check("custom cursor off: no has-cur", !kept.includes("has-cur"));
  check(
    "menu has the Impostazioni row",
    (await p.locator(".mn-side .mn-lk").getAttribute("href")) ===
      "/impostazioni",
  );
  check(
    "footer has the Impostazioni link",
    (await p.locator('.ft-col a[href="/impostazioni"]').count()) === 1,
  );

  await p.goto(BASE + "/impostazioni");
  check(
    "page shows the saved choices",
    (await pressed("theme")) === "light" &&
      (await pressed("z")) === "2" &&
      (await pressed("hc")) === "1",
  );
  await press("lang", "en");
  await p.waitForURL("**/en/settings");
  const ck = (await c.cookies()).find((x) => x.name === "mg-lang");
  check(
    "English goes to /en/settings and saves mg-lang=en",
    ck?.value === "en",
  );
  check("EN page shows English pressed", (await pressed("lang")) === "en");

  await p.click("[data-a=ask]");
  check(
    "reset asks first, focus on the question",
    await p.evaluate(
      () =>
        document.activeElement.matches(".stg-cf") &&
        !document.querySelector(".stg-cf").hidden,
    ),
  );
  await p.click("[data-a=no]");
  check("Cancel keeps everything", (await cls()).includes("hc"));
  await p.click("[data-a=ask]");
  await p.click("[data-a=yes]");
  const after = await cls();
  check(
    "reset clears every choice",
    !["rm", "hc", "ul", "nocur", "noegg", "noai"].some((k) =>
      after.split(" ").includes(k),
    ) &&
      (await p.evaluate(
        () =>
          !localStorage.getItem("mg-set") &&
          !localStorage.getItem("mg-theme") &&
          !document.documentElement.style.fontSize,
      )),
    after,
  );
  check(
    "reset deletes mg-lang",
    !(await c.cookies()).some((x) => x.name === "mg-lang"),
  );
  check(
    "done message",
    (await p.textContent(".stg-st")) === "Done: settings reset.",
  );

  const html = await (await fetch(BASE + "/")).text();
  check(
    "no hint of an admin page on the home page",
    !/admin|pannello/i.test(html),
  );
  check(
    "/admin is the ordinary 404 without Cloudflare Access",
    (await fetch(BASE + "/admin")).status === 404,
  );
  check("no page errors", errs.length === 0, errs.join(" | "));
  await b.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
