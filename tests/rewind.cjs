// Time machine slider (double click on the logo <-> /v1/): both directions with mouse, touch and keyboard, cancel, Back, scrolled pages, settings, slow network, axe.
// Serve dist/ first (npx wrangler@4 dev --port 4173), then: node tests/rewind.cjs. SHOTS=folder also saves screenshots.
const fs = require("fs"),
  { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:4173",
  SHOTS = process.env.SHOTS,
  axe = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  const b = await chromium.launch();
  const open = async (path, o = {}) => {
    const touch = (o.w || 1280) < 800,
      c = await b.newContext({
        viewport: { width: o.w || 1280, height: o.h || 800 },
        colorScheme: o.theme || "dark",
        reducedMotion: o.calm ? "reduce" : "no-preference",
        forcedColors: o.forced ? "active" : "none",
        hasTouch: touch,
        isMobile: touch,
      });
    await c.addCookies([{ name: "mg-lang", value: o.lang || "it", url: BASE }]);
    if (o.set)
      await c.addInitScript(
        (s) => localStorage.setItem("mg-set", JSON.stringify(s)),
        o.set,
      );
    const p = await c.newPage();
    Object.assign(p, { touch, reqs: [], errors: [] });
    p.on("request", (r) => p.reqs.push([r.url(), r.frame() === p.mainFrame()]));
    p.on("pageerror", (e) => p.errors.push(e.message));
    await p.goto(BASE + path);
    await p.waitForLoadState("load");
    await p.waitForSelector(".lx", { state: "hidden" }); // the welcome loader covers the logo
    await p.waitForTimeout(o.calm ? 400 : 3200);
    if (o.y)
      await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), o.y);
    await p.waitForTimeout(400);
    return p;
  };
  const dbl = async (p, sel) => {
    const l = await p.locator(sel).boundingBox(),
      x = l.x + l.width / 2,
      y = l.y + l.height / 2;
    if (!p.touch) return p.mouse.dblclick(x, y);
    // 80 ms apart like a finger, not one waiting for the other's answer
    const one = p.touchscreen.tap(x, y);
    await p.waitForTimeout(80);
    await Promise.all([one, p.touchscreen.tap(x, y)]);
  };
  const LOGO = ".hd .logo",
    up = (p) =>
      p.waitForSelector(".rw[open]", { timeout: 5000 }).catch(async (e) => {
        throw Error(
          `the slider did not open: ${p.viewportSize().width} ${p.url()} ${p.reqs.slice(-4).map(([u]) => u)}`,
          { cause: e },
        );
      }),
    gone = (p) =>
      p.waitForSelector(".rw", { state: "detached", timeout: 5000 }),
    at = (p, path) =>
      p.waitForURL((u) => u.pathname === path, { timeout: 5000 }),
    y = (p) => p.evaluate(() => Math.round(scrollY)),
    knob = async (p) => {
      const h = await p.locator(".rw-hd").boundingBox();
      return [h.x + 28, h.y + 28];
    };
  /* drag with the mouse, or with a real finger (CDP touch events) */
  const drag = async (p, x) => {
    const [a, h] = await knob(p),
      step = (i) => a + ((x - a) * i) / 10;
    if (!p.touch) {
      await p.mouse.move(a, h);
      await p.mouse.down();
      for (let i = 1; i <= 10; i++) await p.mouse.move(step(i), h);
      return p.mouse.up();
    }
    const cdp = await p.context().newCDPSession(p),
      t = (type, pts) =>
        cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });
    await t("touchStart", [{ x: a, y: h }]);
    for (let i = 1; i <= 10; i++) await t("touchMove", [{ x: step(i), y: h }]);
    // the lift can start a page change, which never answers
    await Promise.race([t("touchEnd", []), p.waitForTimeout(500)]).catch(
      () => {},
    );
  };
  /* where the old site's header and hero stand, in the slider's frame or on the page (its glow and typed line never stand still) */
  const places = (p, framed) =>
    p.evaluate(
      (framed) =>
        [
          ...(framed
            ? document.querySelector(".rw iframe").contentDocument
            : document
          ).querySelectorAll("header a, .home h2, .home p, .home a"),
        ].flatMap((e) => {
          const r = e.getBoundingClientRect();
          return [r.x, r.y, r.width].map(Math.round);
        }),
      framed,
    );
  /* 24 px squares that differ between two screenshots, between `x0` and `x1`; not the bottom strip, where the date, × and chat button sit */
  const lab = await b.newPage(),
    differ = (one, two, x0, x1 = 1e4) =>
      lab.evaluate(
        async ([one, two, x0, x1]) => {
          const [A, B] = await Promise.all(
            [one, two].map(async (s) => {
              const i = new Image();
              i.src = "data:image/png;base64," + s;
              await i.decode();
              const c = new OffscreenCanvas(i.width, i.height).getContext("2d");
              c.drawImage(i, 0, 0);
              return c;
            }),
          );
          const { width: W, height: H } = A.canvas,
            q = 24,
            odd = [];
          for (let y = 0; y + q < H - 130; y += q)
            for (let x = Math.ceil(x0); x + q < Math.min(W, x1); x += q) {
              const a = A.getImageData(x, y, q, q).data,
                b = B.getImageData(x, y, q, q).data;
              let s = 0;
              for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
              if (s / (q * q * 3) > 12) odd.push(`${x},${y}`);
            }
          return odd;
        },
        [one.toString("base64"), two.toString("base64"), x0, x1],
      );
  const shot = (p, n) => SHOTS && p.screenshot({ path: `${SHOTS}/${n}.png` });

  /* there and back by dragging, every size, both themes; the page and spot are the same afterwards */
  await Promise.all(
    [
      [390, 844, "dark", "/", 3000],
      [390, 844, "light", "/en/", 1500],
      [768, 1024, "dark", "/", 900],
      [1280, 800, "light", "/", 0],
      [1280, 800, "dark", "/en/", 2000],
      [1920, 1080, "dark", "/", 5000],
      [1280, 800, "dark", "/en/", 3000],
    ].map(async ([w, h, theme, path, y0]) => {
      const n = `${w}-${theme}${path.replace(/\//g, "-")}`,
        p = await open(path, { w, h, theme, y: y0 }),
        start = await y(p);
      check(
        `${n}: nothing extra loads before the double click`,
        !p.reqs.some(([u]) => /\/v1\/|rewind/.test(u)),
      );
      await dbl(p, LOGO);
      await up(p);
      await p.waitForTimeout(3000);
      const [x] = await knob(p);
      check(`${n}: rests at the left`, x === (w < 768 ? 64 : 128), x);
      check(
        `${n}: old date beside the handle, × hidden`,
        await p.evaluate(() => {
          const s = (q) => getComputedStyle(document.querySelector(q));
          return (
            s(".rw-tag").opacity > 0.95 && s(".rw-x").visibility === "hidden"
          );
        }),
      );
      await shot(p, n + "-1-open");
      check(
        `${n}: no script ran inside the frame`,
        await p.$eval(
          ".rw iframe",
          (f) =>
            !f.contentWindow.Lenis &&
            !f.contentDocument.querySelector(".tm-back"),
        ),
      );
      await drag(p, w / 2);
      await p.waitForTimeout(500);
      await shot(p, n + "-2-middle");
      check(`${n}: the page did not scroll`, (await y(p)) === start);
      await drag(p, w * 0.8);
      await p.waitForTimeout(500);
      const old1 = await p.screenshot(),
        was = await places(p, true);
      await drag(p, w - 2);
      await at(p, "/v1/");
      await p.waitForTimeout(1800);
      await shot(p, n + "-3-old");
      await p.evaluate(() => document.fonts.ready);
      const now = await places(p, false),
        odd = (
          await differ(old1, await p.screenshot(), 0, w * 0.8 - 60)
        ).filter((q) => +q.split(",")[1] < 96);
      check(
        `${n}: the old site is where the slider showed it, header painted`,
        was.every((v, i) => Math.abs(v - now[i]) <= 1) && !odd.length,
        `${was} -> ${now} ${odd.join(" ")}`,
      );
      check(`${n}: old site at its top`, (await y(p)) <= 1, await y(p));
      await p.evaluate(() => scrollTo({ top: 900, behavior: "instant" }));
      await p.waitForTimeout(300);
      p.touch ? await p.tap(".tm-back") : await p.click(".tm-back");
      await up(p);
      await p.waitForTimeout(3000);
      await shot(p, n + "-4-back");
      await drag(p, w / 2);
      await p.waitForTimeout(500);
      await shot(p, n + "-5-back-middle");
      await drag(p, w * 0.2);
      await p.waitForTimeout(500);
      const before = await p.screenshot();
      await drag(p, 2);
      await at(p, path);
      await p.waitForTimeout(1200);
      if (!p.touch) await p.mouse.move(2, h / 2);
      await p.waitForTimeout(500);
      await shot(p, n + "-6-home");
      const odd2 = await differ(before, await p.screenshot(), w * 0.2 + 60);
      check(
        `${n}: what the slider showed is what you land on`,
        !odd2.length,
        odd2.join(" "),
      );
      check(
        `${n}: same page, same spot`,
        Math.abs((await y(p)) - start) <= 2,
        `${start} -> ${await y(p)}`,
      );
      check(
        `${n}: no slider left, no page errors`,
        !(await p.locator(".rw").count()) && !p.errors.length,
        p.errors.join(),
      );
      check(
        `${n}: no count or chat request`,
        !p.reqs.some(([u, main]) => !main && /goatcounter|\/api\//.test(u)),
      );
      await p.context().close();
    }),
  );

  /* cancelling */
  let p = await open("/", { y: 1200 }),
    y0 = await y(p);
  for (const [name, f] of [
    ["click on the dark page", () => p.mouse.click(900, 200)],
    ["Esc", () => p.keyboard.press("Escape")],
    [
      "× after a drag",
      async () => {
        await drag(p, 640);
        await p.mouse.click(900, 200); // compares on: a stray click does nothing now
        await p.waitForTimeout(700);
        check(
          "a stray click after dragging keeps the comparison",
          (await p.locator(".rw[open]").count()) === 1,
        );
        check(
          "a stray click leaves the focus on the handle",
          await p.$eval(".rw-hd", (h) => document.activeElement === h),
        );
        await p.click(".rw-x");
      },
    ],
    ["let go near the start", () => drag(p, 60)],
  ]) {
    await dbl(p, LOGO);
    await up(p);
    await p.waitForTimeout(900);
    await p.mouse.wheel(0, 600);
    await p.keyboard.press("PageDown");
    await f();
    await gone(p);
    await p.waitForTimeout(300);
    check(
      `cancel by ${name}: same page and spot`,
      new URL(p.url()).pathname === "/" && (await y(p)) === y0,
      `${p.url()} ${y0} -> ${await y(p)}`,
    );
  }
  check(
    "after cancelling the page scrolls again",
    await (async () => {
      await p.mouse.move(640, 500);
      await p.mouse.wheel(0, 400);
      await p.waitForTimeout(900);
      return (await y(p)) > y0;
    })(),
  );

  /* keyboard, labels, axe; then the browser's Back button */
  await dbl(p, LOGO);
  await up(p);
  await p.waitForTimeout(3000);
  const aria = () =>
    p.$eval(".rw-hd", (h) => [
      document.activeElement === h,
      h.getAttribute("role"),
      h.getAttribute("aria-label"),
      h.getAttribute("aria-valuetext"),
    ]);
  check(
    "handle focused and named in Italian",
    JSON.stringify(await aria()) ===
      JSON.stringify([
        true,
        "slider",
        "Confronta il vecchio sito con quello di oggi",
        "Sito di oggi",
      ]),
    JSON.stringify(await aria()),
  );
  for (let i = 0; i < 9; i++) await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(400);
  check(
    "arrows move the line past the middle",
    (await aria())[3] === "Sito del 19 marzo 2026",
  );
  await p.evaluate(axe);
  const bad = await p.evaluate(async () =>
    (await axe.run(".rw", { iframes: false })).violations.map((v) => v.id),
  );
  check("axe clean", !bad.length, bad.join());
  await p.keyboard.press("End");
  await at(p, "/v1/");
  await p.waitForTimeout(600);
  await p.goBack();
  await p.waitForTimeout(1500);
  check(
    "Back button: today's page without the slider",
    new URL(p.url()).pathname === "/" && !(await p.locator(".rw").count()),
  );
  await p.context().close();

  /* a tap on the handle goes all the way; old logo; English */
  p = await open("/en/", { w: 390, h: 844, lang: "en" });
  await dbl(p, LOGO);
  await up(p);
  await p.waitForTimeout(3000);
  await p.tap(".rw-hd");
  await at(p, "/v1/");
  await p.waitForTimeout(600);
  await dbl(p, ".logo a");
  await up(p);
  check(
    "double tap on the old logo opens it too",
    (await p.getAttribute(".rw-hd", "aria-label")) ===
      "Compare the old site with today's",
  );
  await p.waitForTimeout(1000);
  await p.keyboard.press("Enter");
  await at(p, "/en/");
  check("Enter goes all the way back", true);
  await p.context().close();

  /* straight to the old site, without a page to go back to */
  p = await open("/v1/bendata/");
  const back = await p.locator(".tm-back").boundingBox();
  await p.mouse.click(back.x + 20, back.y + 20);
  await up(p);
  await p.mouse.click(back.x + 20, back.y + 20); // the second click finds the slider already there
  await p.waitForTimeout(1500);
  check(
    "double click on the date button: the slider stays open",
    (await p.locator(".rw[open]").count()) === 1,
  );
  await shot(p, "direct-visit");
  await p.keyboard.press("Home");
  await at(p, "/");
  await p.waitForTimeout(1200);
  check(
    "a direct visit to the old site slides to today's home, without loader or transition",
    (await p.evaluate(() => document.documentElement.className))
      .split(" ")
      .every((c) => !["tm", "pt-in", "is-ld"].includes(c)) && !p.errors.length,
    p.errors.join(),
  );
  await p.context().close();

  /* a single click still does what it did */
  p = await open("/chi-sono");
  await p.click(LOGO);
  await at(p, "/");
  check("single click on an inner page goes home", true);
  await p.goto(BASE + "/chi-sono");
  await p.waitForTimeout(3500);
  check("no hint on an inner page", !(await p.locator(".tm-hint").count()));
  await dbl(p, LOGO);
  await at(p, "/");
  await p.waitForTimeout(2000);
  check(
    "double click on an inner page only goes home",
    new URL(p.url()).pathname === "/" && !(await p.locator(".rw").count()),
  );
  check("the hint is on home", await p.locator(".tm-hint").isVisible());
  await p.context().close();

  /* reduced motion: system or Settings */
  for (const o of [{ calm: true }, { set: { rm: 1 } }]) {
    p = await open("/", o);
    await dbl(p, LOGO);
    await up(p);
    const xs = [];
    for (let i = 0; i < 12; i++) {
      xs.push((await knob(p))[0]);
      await p.waitForTimeout(100);
    }
    check(
      `reduced motion (${o.calm ? "system" : "Settings"}): the line stands still`,
      xs.every((x) => x === 128),
      xs.join(),
    );
    await p.keyboard.press("Enter");
    await at(p, "/v1/");
    await p.waitForTimeout(600);
    await p.focus(".tm-back");
    await p.keyboard.press("Enter");
    await up(p);
    await p.waitForTimeout(600);
    await p.keyboard.press("Enter");
    check(
      `reduced motion (${o.calm ? "system" : "Settings"}): there and back with Enter alone`,
      await at(p, "/").then(
        () => true,
        () => false,
      ),
    );
    await p.context().close();
  }

  /* forced colours: the line shows and the frame hides the page under it */
  p = await open("/", { forced: true });
  await dbl(p, LOGO);
  await up(p);
  const forced = await p.evaluate(() =>
    [".rw-ln", ".rw iframe"].map(
      (s) => getComputedStyle(document.querySelector(s)).backgroundColor,
    ),
  );
  check(
    "forced colours: line and frame keep a background",
    forced[0] !== forced[1] &&
      !/, 0\)/.test(forced.join().replace(/rgb\([^)]*\)/g, "")),
    forced.join(),
  );
  await p.waitForTimeout(1500);
  await shot(p, "forced-colours");
  await p.context().close();

  /* the clock ring: mouse only, instead of the site's cursor; not when the custom cursor is off */
  for (const nocur of [0, 1]) {
    p = await open("/", { set: { nocur } });
    await dbl(p, LOGO);
    await up(p);
    await p.waitForTimeout(3000);
    const look = () =>
      p.evaluate(() =>
        [".rw-ck", ".mc"].map(
          (s) => +getComputedStyle(document.querySelector(s)).opacity,
        ),
      );
    if (!nocur) {
      check(
        "mouse still on the logo: × at once",
        (await p.locator(".mc.out:not(.snap)").count()) === 1,
      );
      await shot(p, "cursor-0-still");
    }
    await p.mouse.move(900, 300);
    await p.waitForTimeout(500);
    if (!nocur) {
      check(
        "dark page: the site's ring shows an x",
        (await p.locator(".mc.out").count()) === 1 &&
          (await look()).join() === "0,1",
      );
      await shot(p, "cursor-1-x");
    }
    await p.mouse.move(...(await knob(p)));
    await p.waitForTimeout(500);
    check(
      nocur
        ? "custom cursor off: no ring"
        : "over the knob: ring, no site cursor",
      (await look()).join() === (nocur ? "0,1" : "1,0"),
      (await look()).join(),
    );
    if (!nocur) {
      await shot(p, "cursor-2-knob");
      await p.mouse.down();
      for (const x of [300, 500, 800]) await p.mouse.move(x, 420);
      await p.waitForTimeout(500);
      await shot(p, "cursor-3-drag");
      await p.mouse.up();
      const r = await p.locator(".rw-x").boundingBox();
      await p.mouse.move(r.x + 20, r.y + 20);
      await p.waitForTimeout(600);
      check(
        "× button: the site's normal snap",
        (await p.locator(".mc.snap").count()) === 1 &&
          (await look()).join() === "0,1",
      );
      await shot(p, "cursor-4-close");
      await p.keyboard.press("Escape");
      await p.waitForSelector(".rw", { state: "detached" });
      await p.waitForTimeout(300);
      check(
        "after closing: no × left on the page",
        (await p.locator(".mc.out").count()) === 0,
      );
    }
    await p.context().close();
  }

  /* surprises off */
  p = await open("/", { set: { noegg: 1 } });
  await dbl(p, LOGO);
  await p.waitForTimeout(1500);
  check(
    "surprises off: nothing opens, no hint",
    !(await p.locator(".rw").count()) &&
      !(await p.locator(".tm-hint").isVisible()),
  );
  await p.goto(BASE + "/v1/");
  await p.click(".tm-back");
  await at(p, "/");
  check("surprises off: the date button is a plain way back", true);
  await p.context().close();

  /* frame too slow or broken: the normal way after 3 s at most */
  for (const [name, f] of [
    ["slow", (r) => setTimeout(() => r.continue().catch(() => {}), 6000)],
    ["broken", (r) => r.fulfill({ status: 500, body: "x" })],
  ]) {
    p = await open("/");
    let first = true;
    await p.route("**/v1/", (r) => {
      if (!first) return r.continue();
      first = false;
      f(r);
    });
    const t = Date.now();
    await dbl(p, LOGO);
    await p.waitForURL("**/v1/", { timeout: 8000 });
    check(
      `${name} frame: goes to the old site anyway`,
      Date.now() - t < 4500,
      `${Date.now() - t} ms`,
    );
    await p.context().close();
  }

  await b.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
