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
  // the switch works at once: No = the normal cursor everywhere, Sì = ours, also after a load with No
  const cursor = () =>
    p.evaluate(() => {
      const on = (s) => getComputedStyle(document.querySelector(s));
      return [
        on("html").cursor,
        on("main").cursor,
        on(".stg-sw").cursor,
        on(".mc").display,
      ].join();
    });
  check(
    "cursor No: the normal cursor is back at once",
    !(await cursor()).includes("none,") && (await cursor()).endsWith(",none"),
    await cursor(),
  );
  await press("rm", "0");
  await p.reload();
  check(
    "cursor No: still the normal cursor after a reload",
    !(await cursor()).includes("none,"),
    await cursor(),
  );
  await press("nocur", "0");
  check(
    "cursor Sì after a load with No: ours shows at once",
    (await cursor()) === "none,none,none,block",
    await cursor(),
  );
  await p.mouse.move(300, 300);
  await p.mouse.move(400, 320);
  await p.waitForTimeout(300);
  check(
    "cursor Sì: it follows the mouse",
    await p.evaluate(() => !document.querySelector(".mc.off")),
  );
  await press("nocur", "1");
  await press("rm", "1");

  // surprises and assistant: the switch works at once in both directions (loaded with both off here)
  const stamp = async () => {
    await p.mouse.dblclick(1150, 200);
    await p.waitForTimeout(200);
    return p.locator(".egg-stamp").count();
  };
  await p.evaluate(() => scrollTo(0, 0));
  check("surprises No: no stamp after a load with No", (await stamp()) === 0);
  await press("noegg", "0");
  await p.evaluate(() => scrollTo(0, 0));
  check("surprises Sì: the stamp is back at once", (await stamp()) === 1);
  await p.waitForSelector(".egg-stamp", { state: "detached" });
  await press("noegg", "1");
  await p.evaluate(() => scrollTo(0, 0));
  check("surprises No: no stamp at once", (await stamp()) === 0);
  await p.mouse.move(1170, 220);
  await p.waitForTimeout(2300);
  check(
    "surprises No: no Sei qui",
    (await p.locator(".egg-pin").count()) === 0,
  );
  check("assistant hidden: not loaded", (await p.locator(".as").count()) === 0);
  await press("noai", "0");
  await p.waitForSelector(".as", { timeout: 5000 });
  check("assistant shown at once", await p.locator(".as").first().isVisible());
  await press("noai", "1");

  // the base text size grows with the window above 2200 px, and the setting multiplies it there too
  const root = () =>
    p.evaluate(() =>
      parseFloat(getComputedStyle(document.documentElement).fontSize),
    );
  const was = p.viewportSize();
  for (const width of [2560, was.width]) {
    await p.setViewportSize({ width, height: was.height });
    const px = [];
    for (const z of ["0", "1", "2"]) {
      await press("z", z);
      px.push(await root());
    }
    check(
      `text size at ${width} px: Grande = 112.5%, Più grande = 125% of Normale`,
      Math.abs(px[1] / px[0] - 1.125) < 0.01 &&
        Math.abs(px[2] / px[0] - 1.25) < 0.01,
      px.join(),
    );
  }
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
      (await root()) === 20 &&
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
          !document.documentElement.style.getPropertyValue("--z"),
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
