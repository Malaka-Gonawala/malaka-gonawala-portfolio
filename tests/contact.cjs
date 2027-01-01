// The contact chat: answers survive a language or page change until they are sent, length limits, email check (browser and Worker).
// Run after `npm run build` with wrangler dev on 4173: node tests/contact.cjs. /api/contact is answered in the browser; only refused forms reach the Worker, so no email is sent.
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:4173";
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};
const same = (name, got, want) =>
  check(
    name,
    JSON.stringify(got) === JSON.stringify(want),
    JSON.stringify(got),
  );

(async () => {
  const b = await chromium.launch();
  const open = async (path, q) => {
    const c = await b.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    await c.addCookies([{ name: "mg-lang", value: "it", url: BASE }]);
    await c.route(/gc\.zgo|goatcounter/, (r) => r.abort());
    const p = await c.newPage();
    p.sent = [];
    p.errors = [];
    p.on("pageerror", (e) => p.errors.push(e.message));
    await p.route("**/api/contact", (r) => {
      const form = r.request().postData();
      p.sent.push(form);
      const code = /name="code"\s+\d{6}/.test(form); // no code yet: one goes out (tests/contact-code.cjs)
      return r.fulfill({ status: p.down ? 502 : code ? 200 : 428, json: {} });
    });
    if (q) {
      await p.goto(BASE + "/privacy");
      await p.evaluate((x) => sessionStorage.setItem("mg-ai-q", x), q);
    }
    await go(p, path);
    return p;
  };
  const ready = (p) =>
    p.waitForFunction(() =>
      document
        .querySelector(".ct3-log[aria-busy=false]")
        ?.querySelector(".bub"),
    );
  const go = async (p, path) => {
    await p.goto(BASE + path);
    await ready(p);
  };
  const say = async (p, v) => {
    await p.fill("#cmp", v);
    await p.press("#cmp", "Enter");
    await ready(p);
  };
  const state = (p) =>
    p.evaluate(() => ({
      v: ["name", "msg", "site", "mail"].map(
        (i) => document.getElementById(i).value,
      ),
      tipo: document.querySelector("input[name=tipo]:checked")?.value,
      out: [...document.querySelectorAll(".ct3-log .ct3-o")].map(
        (x) => x.innerText,
      ),
      max: document.getElementById("cmp").maxLength,
      go: !!document.querySelector(".ct3-go"),
      focus: document.activeElement.id,
    }));

  let p = await open("/contatti"),
    s;
  await say(p, "Anna");
  await p.click(".ct3-qr button >> nth=0");
  await ready(p);
  same("message limit", (await state(p)).max, 5000);
  await say(p, "Un bar");
  await go(p, "/en/contact");
  s = await state(p);
  same("language change: answers kept", s.v, ["Anna", "Un bar", "", ""]);
  check(
    "the chat shows them again, the type in English",
    s.out.length === 3 && s.out[0] === "Anna" && s.out[1] === s.tipo,
    JSON.stringify(s),
  );
  same("next question is the site", s.max, 300);
  check("no focus on arrival", s.focus !== "cmp");
  await p.click(".ct3-qr button"); // skip
  await ready(p);
  s = await state(p);
  same("email limit, field focused", [s.max, s.focus], [200, "cmp"]);
  for (const bad of [
    "anna@x..it",
    "anna@x.it.",
    "anna@.it",
    "a..b@x.it",
    "anna@x",
  ]) {
    await p.fill("#cmp", bad);
    await p.press("#cmp", "Enter");
    check(`refused: ${bad}`, await p.isVisible("#cmp-e"));
  }
  await say(p, "anna.b@mail.x.it");
  await p.reload();
  await ready(p);
  s = await state(p);
  check(
    "reload at the end: ready to send",
    s.go && s.v[3] === "anna.b@mail.x.it",
  );
  p.down = true;
  await p.click(".ct3-go");
  await p.waitForSelector(".ct3-rc.bad");
  await ready(p);
  await go(p, "/contatti");
  check("not sent: still kept", (await state(p)).go);
  p.down = false;
  await p.click(".ct3-go");
  await p.waitForSelector("#cmp[inputmode=numeric]");
  await p.fill("#cmp", "123456");
  await p.press("#cmp", "Enter");
  await p.waitForFunction(() => sessionStorage.getItem("mg-form") === "{}");
  check(
    "sent with every answer",
    ["Anna", "Un bar", "anna.b@mail.x.it"].every((x) =>
      p.sent.at(-1).includes(x),
    ),
  );
  await go(p, "/contatti");
  s = await state(p);
  same("sent: nothing left", [s.v.join(""), s.out.length], ["", 0]);
  same("no page errors", p.errors, []);

  /* start again also forgets */
  await say(p, "Bea");
  await go(p, "/contatti?p=vetrina");
  same("package link: only its question is left out", (await state(p)).out, [
    "Bea",
  ]);
  await say(p, "Fiori");
  await p.click(".ct3-qr button");
  await ready(p);
  await say(p, "b@x.it");
  await p.click(".ct3-qr button"); // "again"
  await ready(p);
  await p.reload();
  await ready(p);
  same("again: nothing left", (await state(p)).out, []);

  /* the package picked by link survives the switch, and an edited request too; a new request replaces it */
  p = await open("/contatti?p=vetrina", "Ho un bar");
  await say(p, "Anna");
  same("request waits in the field", await p.inputValue("#cmp"), "Ho un bar");
  await say(p, "Ho un bar a Milano");
  await go(p, "/en/contact");
  s = await state(p);
  check(
    "package and edited request kept",
    s.v[1] === "Ho un bar a Milano" && s.out.length === 3 && !!s.tipo,
    JSON.stringify(s),
  );
  await p.evaluate(() => sessionStorage.setItem("mg-ai-q", "Nuova"));
  await p.reload();
  await ready(p);
  same(
    "a new request replaces it, the name stays",
    [await p.inputValue("#cmp"), (await state(p)).v[0]],
    ["Nuova", "Anna"],
  );
  same("no page errors", p.errors, []);
  await b.close();

  /* the Worker refuses the same addresses */
  for (const email of ["anna@x..it", "anna@x.it.", "anna@.it", "a..b@x.it"]) {
    const r = await fetch(BASE + "/api/contact", {
      method: "POST",
      headers: { Origin: BASE },
      body: new URLSearchParams({ name: "a", message: "b", email }),
    });
    same(`Worker refuses ${email}`, r.status, 400);
  }
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
