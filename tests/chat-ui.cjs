// The AI assistant in a real browser: launcher, card, robot states, first-open flight, reply pause, chips, keyboard, Settings switch.
// Run after `npm run build`: node tests/chat-ui.cjs. Serves dist/ itself on port 4192; /api/chat is mocked in the browser (tests/chat.cjs covers the backend).
const http = require("http"),
  fs = require("fs"),
  path = require("path"),
  { chromium } = require("playwright");
const DIST = path.join(__dirname, "..", "dist"),
  BASE = "http://localhost:4192",
  TYPES = {
    html: "text/html",
    js: "text/javascript",
    css: "text/css",
    avif: "image/avif",
    webp: "image/webp",
    svg: "image/svg+xml",
    woff2: "font/woff2",
  };
const srv = http.createServer((req, res) => {
  let f = path.join(DIST, decodeURIComponent(req.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory())
    f = path.join(f, "index.html");
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!f.startsWith(DIST) || !fs.existsSync(f)) return res.writeHead(404).end();
  res
    .writeHead(200, {
      "content-type": TYPES[f.split(".").pop()] || "text/plain",
    })
    .end(fs.readFileSync(f));
});
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  srv.listen(4192);
  const b = await chromium.launch();
  const page = async (o = {}) => {
    const c = await b.newContext({
      viewport: o.phone
        ? { width: 390, height: 844 }
        : { width: 1280, height: 800 },
      reducedMotion: o.calm ? "reduce" : "no-preference",
      colorScheme: "dark",
    });
    if (o.init) await c.addInitScript(o.init);
    const p = await c.newPage();
    p.errors = [];
    p.ai = [];
    p.seen = []; // every address asked and every body sent, except the mocked chat
    p.on(
      "request",
      (r) =>
        r.url().includes("/api/chat") ||
        p.seen.push(decodeURIComponent(r.url() + (r.postData() || ""))),
    );
    p.on("pageerror", (e) => p.errors.push(e.message));
    p.on(
      "request",
      (r) => r.url().includes("/ai/") && p.ai.push(r.url().split("/ai/")[1]),
    );
    p.reply = {
      kind: "answer",
      reply: "Un sito vetrina parte da 400 €.",
      link: { url: "/pacchetti", label: "Apri la pagina «Servizi e prezzi»" },
    };
    p.status = 200;
    await p.route("**/api/chat", (r) => {
      p.sent = JSON.parse(r.request().postData());
      p.at = Date.now();
      r.fulfill({ status: p.status, json: p.reply });
    });
    await p.goto(BASE + (o.path || "/"));
    if (!o.noai)
      await p.waitForSelector(".as-l", { state: "attached", timeout: 10e3 });
    return p;
  };
  const head = (p) => p.$eval(".as-h .rbt", (i) => i.src.split("/ai/")[1]);
  const answers = (p) => p.$$eval(".as .m.a:not(.w)", (m) => m.length);

  /* launcher */
  let p = await page();
  check(
    "launcher: label as title and accessible name",
    (await p.getAttribute(".as-l", "title")) === "Chiedi all'assistente" &&
      (await p.textContent(".as-l")).trim() === "Chiedi all'assistente",
  );
  check(
    "launcher: robot still for the theme",
    (await p.$eval(".as-l .rbt", (i) => i.src)).endsWith(
      "/ai/dark-Awake-still.avif",
    ),
  );
  check(
    "only stills load before the chat opens",
    p.ai.length > 0 && p.ai.every((u) => u.endsWith("-still.avif")),
    p.ai.join(),
  );
  await p.evaluate(() => (document.documentElement.dataset.theme = "light"));
  await wait(50);
  check(
    "robot follows the theme",
    (await p.$eval(".as-l .rbt", (i) => i.src)).endsWith(
      "/ai/light-Awake-still.avif",
    ),
  );
  await p.evaluate(() => (document.documentElement.dataset.theme = "dark"));

  /* first open: hero, chips, focus */
  await p.click(".as-l");
  check(
    "open: dialog shown, launcher hidden",
    (await p.isVisible(".as-p")) &&
      !(await p.isVisible(".as-l")) &&
      (await p.getAttribute(".as-l", "aria-expanded")) === "true",
  );
  check(
    "open: focus in the input",
    await p.evaluate(() => document.activeElement.name === "q"),
  );
  check(
    "Z6a: big robot in the card, header robot hidden",
    (await p.$(".as-hero .rbt[data-h]")) &&
      (await p.$eval(".as-h .rbt", (i) => i.style.opacity)) === "0",
  );
  check(
    "hero plays the 192 px Awake loop",
    (await p.$eval(".as-hero .rbt", (i) => i.src)).endsWith(
      "/ai/h-dark-Awake.avif",
    ),
  );
  check(
    "H2 chips: the three S34 questions",
    (await p.$$eval(".cqs button", (b) => b.map((x) => x.textContent))).join(
      "|",
    ) === "Cosa fa Malaka?|Quanto costa un sito?|Come lo contatto?",
  );
  await p.type("[name=q]", "Q");
  check(
    "typing: Listening",
    (await p.$eval(".as-hero .rbt", (i) => i.src)).endsWith(
      "/ai/h-dark-Listening.avif",
    ),
  );
  await p.fill("[name=q]", "");
  const h0 = await p.$eval(".as-p", (e) => e.offsetHeight);

  /* first question: flight, pause, Pointing */
  const tSend = Date.now();
  await p.click(".cqs button >> nth=1");
  await wait(150);
  check(
    "flight: a clone flies to the header",
    (await p.$$(".as > img.rbt")).length === 1,
  );
  check("Thinking at once", (await head(p)).startsWith("dark-Thinking"));
  await p.waitForFunction(
    () => document.querySelectorAll(".as .m.a:not(.w)").length === 2,
    null,
    { timeout: 5e3 },
  );
  const tReply = Date.now();
  check(
    "request carries the question and the language",
    p.sent.lang === "it" &&
      p.sent.messages.at(-1).content === "Quanto costa un sito?",
  );
  check(
    "reply waits for the landing (0.45 s) plus 200-500 ms",
    tReply - tSend >= 600 && tReply - tSend <= 1400,
    tReply - tSend,
  );
  await wait(400);
  check(
    "hero row gone, header robot shown",
    !(await p.$(".as-hero")) &&
      (await p.$eval(".as-h .rbt", (i) => i.style.opacity)) === "",
  );
  check(
    "card did not collapse",
    (await p.$eval(".as-p", (e) => e.offsetHeight)) >= h0 - 1,
    h0,
  );
  check(
    "answer with a page: Pointing and the link",
    (await head(p)).startsWith("dark-Pointing") &&
      (await p.textContent(".m-go")) === "Apri la pagina «Servizi e prezzi»" &&
      (await p.getAttribute(".m-go", "href")) === "/pacchetti",
  );
  check("chips gone after the first question", !(await p.$(".cqs")));

  /* later questions: pause from send */
  for (const [kind, face, reply] of [
    ["decline", "Declining", "Posso rispondere solo a domande su Malaka."],
    ["limit", "Tired", "Hai esaurito le domande disponibili per oggi."],
  ]) {
    p.reply = { kind, reply };
    const n = await answers(p),
      t = Date.now();
    await p.fill("[name=q]", "altro");
    await p.press("[name=q]", "Enter");
    await p.waitForFunction(
      (n) => document.querySelectorAll(".as .m.a:not(.w)").length === n + 1,
      n,
    );
    const dt = Date.now() - t;
    check(
      `${kind}: ${face}, after 200-500 ms`,
      (await head(p)).startsWith(`dark-${face}`) && dt >= 190 && dt <= 900,
      `${await head(p)} ${dt}`,
    );
  }
  p.status = 500;
  p.reply = {};
  await p.fill("[name=q]", "ancora");
  await p.press("[name=q]", "Enter");
  await p.waitForFunction(() =>
    document
      .querySelector(".as-log")
      .lastElementChild.textContent.startsWith("Non è stato possibile"),
  );
  check(
    "error: Offline and the S34 error text",
    (await head(p)).startsWith("dark-Offline"),
  );
  check(
    "history sent: questions and answers in turn",
    p.sent.messages.length === 7 &&
      p.sent.messages.every(
        (m, i) => m.role === (i % 2 ? "assistant" : "user"),
      ),
  );

  /* keyboard */
  await p.focus(".as-f button");
  await p.keyboard.press("Tab");
  check(
    "Tab stays in the card",
    await p.evaluate(() => !!document.activeElement.closest(".as-p")),
  );
  await p.keyboard.press("Escape");
  check(
    "Esc closes and gives focus back to the launcher",
    !(await p.isVisible(".as-p")) &&
      (await p.evaluate(() =>
        document.activeElement.classList.contains("as-l"),
      )),
  );
  check(
    "replies are in a live region",
    (await p.getAttribute(".as-log", "aria-live")) === "polite",
  );

  /* the conversation follows to the next page; the big robot only once per visit */
  await p.reload();
  await p.waitForSelector(".as-l", { state: "attached" });
  await p.click(".as-l");
  check(
    "history kept after a reload, no chips, no hero",
    (await p.$$(".as .m.u")).length === 4 &&
      !(await p.$(".cqs")) &&
      !(await p.$(".as-hero")),
  );
  check("no page errors", !p.errors.length, p.errors.join());
  await p.context().close();

  /* reduced motion: no hero, stills only */
  p = await page({ calm: true, phone: true });
  await p.click(".as-l");
  check(
    "reduced motion: robot starts in the header",
    !(await p.$(".as-hero")) && (await head(p)) === "dark-Awake-still.avif",
  );
  await p.click(".cqs button >> nth=0");
  await p.waitForFunction(
    () => document.querySelectorAll(".as .m.a:not(.w)").length === 2,
  );
  check(
    "reduced motion: stills only",
    p.ai.every((u) => u.endsWith("-still.avif")),
    p.ai.join(),
  );
  check(
    "phone: card fits the screen",
    await p.$eval(".as-p", (e) => {
      const r = e.getBoundingClientRect();
      return r.left >= 0 && r.right <= 390 && r.top >= 0;
    }),
  );
  await p.context().close();

  /* English page */
  p = await page({ path: "/en/" });
  await p.click(".as-l");
  check(
    "EN: title and greeting",
    (await p.textContent(".as-h b")).trim() === "AI assistant" &&
      (await p.textContent(".as .m.a")).startsWith(
        "Hi! I'm Malaka's AI assistant.",
      ),
  );
  await p.click(".cqs button >> nth=0");
  await p.waitForFunction(
    () => document.querySelectorAll(".as .m.a:not(.w)").length === 2,
  );
  check(
    "EN: request in English",
    p.sent.lang === "en" && p.sent.theme === "dark",
  );
  await p.context().close();

  /* an answer still on its way: dots, also after closing and opening again; a page change keeps the question */
  p = await page();
  await p.unroute("**/api/chat");
  await p.route("**/api/chat", () => {});
  await p.click(".as-l");
  await p.fill(".as-f input", "Quanto costa?");
  await p.press(".as-f input", "Enter");
  const dots = (n) =>
    p
      .locator(".as .w")
      .count()
      .then((c) => c === n);
  check("waiting: dots", await dots(1));
  await p.keyboard.press("Escape");
  await p.click(".as-l");
  check("waiting: dots after opening again", await dots(1));
  await p.goto(BASE + "/pacchetti");
  await p.click(".as-l");
  check(
    "page changed while waiting: the question is back in the field",
    (await p.inputValue(".as-f input")) === "Quanto costa?" && (await dots(0)),
  );
  await p.context().close();

  /* cards, and what the chat does by itself */
  const send = async (p, reply, q = "prova") => {
    if (!(await p.isVisible(".as-p"))) await p.click(".as-l");
    const n = await answers(p);
    p.reply = { kind: "answer", reply: "Ecco.", cards: [], ...reply };
    await p.fill("[name=q]", q);
    await p.press("[name=q]", "Enter");
    await p.waitForFunction(
      (n) => document.querySelectorAll(".as .m.a:not(.w)").length === n + 1,
      n,
    );
  };
  const cards = [
    {
      name: "Sito vetrina",
      price: "a partire da 400 €",
      line: "1 pagina · 2 revisioni",
      url: "/pacchetti#vetrina",
    },
    {
      name: "Shitos Barber",
      line: "Progetto per un cliente",
      img: "/img/shitos-d1-320.webp",
      url: "/lavori/shitos-barber",
    },
  ];
  const quote = {
    url: "/contatti?p=vetrina#modulo",
    quote: "Ho un bar & vorrei un sito.",
    label: "Apri la richiesta già compilata",
  };
  for (const phone of [false, true]) {
    const at = phone ? "phone" : "desktop";
    p = await page({ phone, calm: phone });
    await send(p, { pkg: "vetrina", cards, link: quote });
    check(
      `${at}: two cards and one button, inside the chat`,
      (await p.$$(".m-c")).length === 2 &&
        (await p.$$(".m-go")).length === 1 &&
        (await p.$eval(".as-m", (e) => e.scrollWidth <= e.clientWidth)),
    );
    await wait(2000);
    check(
      `${at}: a plain answer never leaves the page`,
      new URL(p.url()).pathname === "/",
    );
    await p.click(".m-c >> nth=0");
    await p.waitForURL("**/pacchetti#vetrina");
    await p.waitForSelector("#vetrina.pk-rec", { timeout: 10e3 });
    check(
      `${at}: the suggested package takes the frame and the badge`,
      (await p.$$(".pk-rec")).length === 1 &&
        (await p.textContent("#vetrina .pk-b")) === "Consigliato per te" &&
        (await p.$$(".pk-b")).length === 1 &&
        (await p.$$(".pk-c .btn-p")).length === 1 &&
        !!(await p.$("#vetrina .btn-p")),
    );
    // the chat opens the contact page with the request filled in
    await send(p, { link: quote, open: quote.url });
    await p.waitForURL("**/contatti?p=vetrina*");
    await p.waitForFunction(() =>
      document.querySelector("#cmp:not([disabled])"),
    );
    check(
      `${at}: the request is in the form, and in no request to a server`,
      (await p.inputValue("#msg")) === "Ho un bar & vorrei un sito." &&
        !p.seen.some((u) => /bar|vorrei/.test(u)),
    );
    await p.fill("#cmp", "Anna");
    await p.press("#cmp", "Enter");
    await p.waitForFunction(
      () =>
        document.querySelector("#cmp").value === "Ho un bar & vorrei un sito.",
    );
    check(`${at}: the visitor can change the request before sending`, true);
    // a half-written form stays; the button still opens the new request
    await p.fill("#cmp", "Vorrei anche");
    check(
      `${at}: the launcher leaves the form's buttons free on phones`,
      (await p.locator(".as-l").isVisible()) === !phone,
    );
    await p.evaluate(() => document.activeElement.blur()); // a tap outside the form
    await send(p, {
      link: { url: "/curriculum", label: "x" },
      open: "/curriculum",
    });
    await wait(1800);
    await send(p, { do: "en" });
    await wait(1800);
    check(
      `${at}: a half-written message is never left by itself`,
      new URL(p.url()).pathname === "/contatti" &&
        (await p.inputValue("#cmp")) === "Vorrei anche" &&
        (await p.textContent(".m-go:last-child")).includes("inglese"),
      await p.textContent(".m-go:last-child"),
    );
    // again from the contact page itself
    await p.waitForSelector(".as-l", { state: "attached" });
    await send(p, {
      link: { ...quote, url: "/contatti#modulo", quote: "Nuova" },
      open: "/contatti#modulo",
    });
    await p.click(".m-go >> nth=-1");
    await p.waitForFunction(
      () => document.querySelector("#msg")?.value === "Nuova",
    );
    check(`${at}: a new request replaces it on the contact page`, true);
    check(`${at}: no page errors`, !p.errors.length, p.errors.join());
    await p.context().close();
  }
  // someone already writing the next question stays on the page; a motion choice is saved all the same
  p = await page();
  await send(p, { do: "calm" });
  await p.fill("[name=q]", "E poi");
  await wait(1800);
  check(
    "writing the next question: the page stays, the words too, the choice is saved",
    new URL(p.url()).pathname === "/" &&
      (await p.inputValue("[name=q]")) === "E poi" &&
      !(await p.$("html.rm")) &&
      (await p.evaluate(() => JSON.parse(localStorage["mg-set"]).rm)) === 1,
  );
  await p.context().close();
  // the wheel over the window moves the conversation, never the page; earlier answers say what they showed
  p = await page();
  await send(p, { pkg: "vetrina", cards, link: undefined });
  for (const part of [".as-h", ".as-m", ".as-n"]) {
    const b = await (await p.$(part)).boundingBox();
    await p.mouse.move(b.x + 40, b.y + b.height / 2);
    for (let i = 0; i < 12; i++) await p.mouse.wheel(0, 300);
  }
  await wait(900);
  check(
    "scrolling over the chat leaves the page still",
    (await p.evaluate(() => scrollY)) === 0,
  );
  await send(p, {}, "fammi vedere");
  check(
    "the next question says which package was shown",
    p.sent.messages.at(-2).package === "vetrina",
    JSON.stringify(p.sent.messages),
  );
  await p.context().close();
  p = await page();
  await send(p, { do: "light" });
  await p.waitForFunction(
    () => document.documentElement.dataset.theme === "light",
  );
  check("light mode by chat", true);
  await wait(1200);
  await send(p, { do: "light" });
  await wait(500);
  check(
    "light mode twice stays light",
    (await p.evaluate(() => document.documentElement.dataset.theme)) ===
      "light",
  );
  await send(p, { do: "calm" });
  await p.waitForSelector("html.rm .as-p:not([hidden])", { timeout: 10e3 });
  check("fewer animations by chat, and the chat opens again", true);
  // Back returns to the same place; Settings shows the same choice
  await p.evaluate(() => scrollTo(0, 1500));
  await wait(300);
  const y = await p.evaluate(() => scrollY);
  await send(p, {
    link: { url: "/impostazioni", label: "x" },
    open: "/impostazioni",
  });
  await p.waitForURL("**/impostazioni");
  await p.waitForSelector(".stg [role=switch]");
  check(
    "Settings agrees with the chat",
    await p.evaluate(
      () =>
        document
          .querySelector('.stg [data-k="rm"]')
          .getAttribute("aria-checked") === "true" &&
        document
          .querySelector('.stg [data-k="theme"][data-v="light"]')
          .getAttribute("aria-pressed") === "true",
    ),
  );
  await p.goBack();
  await wait(1200);
  check(
    "Back returns to the same page and place",
    new URL(p.url()).pathname === "/" &&
      Math.abs((await p.evaluate(() => scrollY)) - y) < 60,
    `${p.url()} ${await p.evaluate(() => scrollY)} ${y}`,
  );
  await p.waitForSelector(".as-l", { state: "attached" });
  await send(p, { do: "en" });
  await p.waitForURL("**/en/");
  await p.waitForSelector(".as-p:not([hidden])", { timeout: 10e3 });
  check(
    "English by chat: same page, conversation kept",
    (await p.$$(".as .m.u")).length === 5,
  );
  await p.context().close();

  /* Settings switch off: no launcher, no script */
  p = await page({
    noai: true,
    init: () => localStorage.setItem("mg-set", '{"noai":1}'),
  });
  await wait(4000);
  check(
    "AI switched off: no launcher, no assistant script",
    !(await p.$(".as")) &&
      !(await p.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .some((r) => r.name.includes("assistant")),
      )),
  );
  await b.close();
  srv.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
