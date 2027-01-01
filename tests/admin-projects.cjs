// /admin Progetti page in a real browser: groups, U6 arrows and keyboard, DX1 drag, add/rename/delete group, draft, save, GP3 form select.
// Run after `npm run build`: node tests/admin-projects.cjs. Serves dist/ itself on port 4191; the admin API answers are mocked in the browser.
const http = require("http"),
  fs = require("fs"),
  path = require("path"),
  { chromium } = require("playwright");
const DIST = path.join(__dirname, "..", "dist"),
  BASE = "http://localhost:4191";
const P = (slug, title, cover, source = "built-in") => ({
  slug,
  title,
  cover,
  source,
});
const THREE = [
  {
    name: "Lavori selezionati",
    en: "Selected work",
    projects: [P("bendata", "Bendata", "bendata-d")],
  },
  {
    name: "Altri lavori per clienti",
    en: "More client work",
    projects: [
      P("shitos-barber", "Shitos Barber", "shitos-d1"),
      P("holo-service", "Holo Service", "holo-d1"),
    ],
  },
  {
    name: "Scuola ed esperimenti",
    en: "School and experiments",
    projects: [
      P("forvalue", "ForValue", "forvalue-d1"),
      P("fortheroot", "ForTheRoot", "fortheroot-d1"),
      P("antigravity-bikes", "Antigravity Bikes", "not-online-yet", "added"),
    ],
  },
];
const ONE = [
  { name: "Lavori selezionati", projects: THREE.flatMap((g) => g.projects) },
];
const srv = http.createServer((req, res) => {
  const f = path.join(DIST, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory())
    return res.writeHead(404).end();
  res
    .writeHead(200, {
      "content-type": f.endsWith(".html")
        ? "text/html"
        : f.endsWith(".webp")
          ? "image/webp"
          : "text/plain",
    })
    .end(fs.readFileSync(f));
});
let fails = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok ? "" : "  " + detail}`);
  if (!ok) fails++;
};

(async () => {
  srv.listen(4191);
  const b = await chromium.launch();
  const open = async (groups, o = {}) => {
    const c = await b.newContext({
      viewport: o.phone
        ? { width: 390, height: 844 }
        : { width: 1280, height: 800 },
    });
    const p = await c.newPage();
    p.errors = [];
    p.on("pageerror", (e) => p.errors.push(e.message));
    p.posted = [];
    await p.route("**/api/admin/stats*", (r) =>
      r.fulfill({ json: { setup: false } }),
    );
    await p.route("**/api/admin/projects", (r) =>
      r.fulfill({ json: { groups } }),
    );
    await p.route("**/api/admin/order", (r) => {
      p.posted.push(JSON.parse(r.request().postData()));
      r.fulfill(
        o.saveStatus
          ? { status: o.saveStatus, json: { error: "x" } }
          : { json: { ok: true, commit: "abc123" } },
      );
    });
    await p.route("**/version.txt*", (r) => r.fulfill({ body: "abc123" }));
    await p.goto(BASE + "/admin.html");
    await p.click('[data-tab="proj"]');
    await p.waitForSelector(".pj-row");
    return p;
  };
  const order = (p) =>
    p.$$eval(".pj-gsec", (s) =>
      s.map((x) => [
        x.querySelector("h2")?.textContent,
        [...x.querySelectorAll(".pj-row")].map((r) => r.dataset.slug),
      ]),
    );
  const live = (p) => p.textContent("#pj-live");
  const row = (s) => `.pj-row[data-slug="${s}"]`;

  /* rest */
  let p = await open(THREE);
  check(
    "three groups with their projects",
    JSON.stringify(await order(p)) ===
      JSON.stringify(THREE.map((g) => [g.name, g.projects.map((x) => x.slug)])),
  );
  check(
    "next project wraps to the first",
    (await p.textContent(row("antigravity-bikes"))).includes(
      "Prossimo progetto: Bendata",
    ),
  );
  check(
    "badge Aggiunto on an added project",
    (await p.textContent(`${row("antigravity-bikes")} .pj-bd`)) === "Aggiunto",
  );
  check(
    "first up and last down disabled",
    (await p.isDisabled(`${row("bendata")} [data-mv="-1"]`)) &&
      (await p.isDisabled(`${row("antigravity-bikes")} [data-mv="1"]`)),
  );
  check(
    "Elimina blocked on groups with projects",
    (
      await p.$$eval("[data-del]", (b) =>
        b.map((x) => x.getAttribute("aria-disabled")),
      )
    ).every((x) => x === "true"),
  );
  check(
    "save and reset disabled while clean",
    (await p.isDisabled("[data-save]")) && (await p.isDisabled("[data-reset]")),
  );

  /* U6 arrows cross a group edge */
  await p.click(`${row("holo-service")} [data-mv="1"]`);
  let o = await order(p);
  check(
    "arrow down at a group's end moves to the next group's top",
    o[2][1][0] === "holo-service" && o[1][1].length === 1,
    JSON.stringify(o),
  );
  check(
    "move is announced with the group",
    (await live(p)) ===
      "Holo Service: posizione 3 di 6, gruppo «Scuola ed esperimenti».",
    await live(p),
  );
  check(
    "focus stays on the arrow",
    await p.evaluate(
      () =>
        document.activeElement.closest(".pj-row")?.dataset.slug ===
        "holo-service",
    ),
  );
  check(
    "dirty: status and save enabled",
    (await p.textContent(".pj-st")).includes("Modifiche non salvate") &&
      !(await p.isDisabled("[data-save]")),
  );
  check(
    "next project follows the draft",
    (await p.textContent(row("shitos-barber"))).includes(
      "Prossimo progetto: Holo Service",
    ),
  );

  /* draft survives a reload */
  await p.reload();
  await p.click('[data-tab="proj"]');
  await p.waitForSelector(".pj-row");
  check(
    "draft kept after reload",
    (await order(p))[2][1][0] === "holo-service",
  );
  await p.click("[data-reset]");
  check(
    "Annulla modifiche puts the saved order back",
    JSON.stringify((await order(p))[1][1]) ===
      '["shitos-barber","holo-service"]',
  );
  check(
    "draft cleared",
    (await p.evaluate(() => sessionStorage.getItem("mg-admin-groups"))) ===
      null,
  );

  /* U6 keyboard: lift, cross, Esc */
  await p.focus(`${row("bendata")} [data-grip]`);
  await p.keyboard.press("Space");
  check(
    "lift announced",
    (await live(p)).startsWith("Bendata sollevato. Posizione 1 di 6."),
  );
  await p.keyboard.press("ArrowDown");
  check(
    "ArrowDown crosses into the next group",
    (await order(p))[1][1][0] === "bendata",
  );
  await p.keyboard.press("Escape");
  check(
    "Esc puts it back",
    (await order(p))[0][1][0] === "bendata" &&
      (await live(p)) === "Spostamento annullato.",
  );
  await p.keyboard.press("Space");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Space");
  check(
    "dropped with the keyboard",
    (await live(p)) ===
      "Bendata posato in posizione 2 di 6, gruppo «Altri lavori per clienti».",
    await live(p),
  );
  await p.click("[data-reset]");

  /* DX1 drag across groups */
  await p.setViewportSize({ width: 1280, height: 1100 }); // the whole list on screen, above the sticky bar
  const g = await p.$(`${row("antigravity-bikes")} [data-grip]`);
  const gb = await g.boundingBox(),
    tb = await (await p.$(row("shitos-barber"))).boundingBox();
  await p.mouse.move(gb.x + gb.width / 2, gb.y + gb.height / 2);
  await p.mouse.down();
  for (let i = 1; i <= 12; i++)
    await p.mouse.move(
      gb.x + gb.width / 2,
      gb.y + ((tb.y + 8 - gb.y) * i) / 12,
      { steps: 2 },
    );
  await p.waitForTimeout(150);
  const during = await p.evaluate(() => ({
    gap: !!document.querySelector(
      ".pj-gsec:nth-child(2) .pj-list > .pj-gap:first-child",
    ),
    target: document.querySelector(".pj-gsec.is-target h2")?.textContent,
    outline: getComputedStyle(document.querySelector(".pj-gsec.is-target"))
      .outlineWidth,
    fill: getComputedStyle(document.querySelector(".pj-gsec.is-target"))
      .backgroundColor,
  }));
  check(
    "DX1: a gap opens at the top of the target group",
    during.gap && during.target === "Altri lavori per clienti",
    JSON.stringify(during),
  );
  check(
    "DX1: thin outline, no fill",
    during.outline === "1px" && during.fill === "rgba(0, 0, 0, 0)",
    JSON.stringify(during),
  );
  await p.mouse.up();
  o = await order(p);
  check(
    "DX1: dropped where the gap was",
    o[1][1].join() === "antigravity-bikes,shitos-barber,holo-service",
    JSON.stringify(o),
  );
  check("DX1: no leftovers", (await p.$$(".pj-gap, .pj-fly")).length === 0);
  await p.click("[data-reset]");

  /* I2: add, rename, delete groups */
  await p.click("[data-addg]");
  await p.click('[data-nf="new"] [type=submit]');
  check(
    "empty group name refused",
    (await p.textContent("#pj-ne")) === "Manca: Nome del gruppo.",
  );
  await p.fill("#pj-nn", "lavori selezionati");
  await p.click('[data-nf="new"] [type=submit]');
  check(
    "duplicate name refused (any case)",
    (await p.textContent("#pj-ne")) ===
      "Esiste già un gruppo con questo nome. Scegline un altro.",
  );
  check(
    "name input capped at 40",
    (await p.getAttribute("#pj-nn", "maxlength")) === "40",
  );
  await p.fill("#pj-nn", "Lab");
  await p.click('[data-nf="new"] [type=submit]');
  check(
    "missing English name refused, its field focused",
    (await p.textContent("#pj-ne")) === "Manca: Nome in inglese." &&
      (await p.evaluate(() => document.activeElement.id)) === "pj-en" &&
      (await p.getAttribute("#pj-nn", "aria-invalid")) === null,
  );
  await p.fill("#pj-en", "Lab");
  await p.click('[data-nf="new"] [type=submit]');
  check(
    "group created at the end, empty",
    (await p.textContent(".pj-gsec:last-of-type")).includes(
      "Nessun progetto in questo gruppo.",
    ) && (await live(p)) === "Gruppo «Lab» creato.",
  );
  await p.click(".pj-gsec:last-of-type [data-ren]");
  check(
    "rename shows the English name",
    (await p.inputValue("#pj-en")) === "Lab",
  );
  await p.fill("#pj-nn", "Lab nuovo");
  await p.keyboard.press("Enter");
  check(
    "rename",
    (await p.textContent(".pj-gsec:last-of-type h2")) === "Lab nuovo" &&
      (await live(p)) === "Gruppo «Lab» rinominato in «Lab nuovo».",
  );
  await p.click(".pj-gsec:last-of-type [data-gmv='-1']");
  check(
    "group moves up",
    (await order(p))[2][0] === "Lab nuovo" &&
      (await live(p)) === "Gruppo «Lab nuovo»: posizione 3 di 4.",
  );
  await p.click(".pj-gsec:first-of-type [data-del]", { force: true });
  check(
    "delete blocked while it holds projects",
    (await p.textContent(".pj-note")) ===
      "Il gruppo contiene ancora dei progetti: spostali prima di eliminarlo.",
  );
  await p.click(".pj-gsec:nth-of-type(3) [data-del]");
  check(
    "empty group deleted",
    (await order(p)).length === 3 &&
      (await live(p)) === "Gruppo «Lab nuovo» eliminato.",
  );

  /* save */
  await p.click(`${row("bendata")} [data-mv="1"]`);
  await p.click("[data-save]");
  await p.waitForSelector(".pj-trk");
  check(
    "save posts every group",
    JSON.stringify(p.posted[0]) ===
      JSON.stringify({
        groups: [
          { name: "Lavori selezionati", en: "Selected work", slugs: [] },
          {
            name: "Altri lavori per clienti",
            en: "More client work",
            slugs: ["bendata", "shitos-barber", "holo-service"],
          },
          THREE[2] && {
            name: THREE[2].name,
            en: THREE[2].en,
            slugs: THREE[2].projects.map((x) => x.slug),
          },
        ],
      }),
    JSON.stringify(p.posted[0]),
  );
  check(
    "saved message and rebuild bar",
    (await p.textContent(".pj-st")).includes("Modifiche salvate.") &&
      (await p.textContent(".pj-st")).includes("Il sito si sta aggiornando…"),
  );
  await p
    .waitForSelector("text=Il sito è aggiornato.", { timeout: 20e3 })
    .catch(() => {});
  check(
    "site updated once version.txt has the commit",
    (await p.textContent(".pj-st")).includes("Il sito è aggiornato."),
  );
  check("clean after save", await p.isDisabled("[data-save]"));

  /* GP3 with three groups */
  await p.click('[data-go="add"]');
  const opts = await p.$$eval("#grp-s option", (o) =>
    o.map((x) => x.textContent),
  );
  check(
    "form select: empty, the groups, Aggiungi gruppo",
    opts.join("|") ===
      "|Lavori selezionati|Altri lavori per clienti|Scuola ed esperimenti|Aggiungi gruppo",
    opts.join("|"),
  );
  await p.fill('[name="slug"]', "prova");
  await p.fill('[name="name"]', "Prova");
  await p.click("#add [type=submit]");
  check(
    "missing group named",
    (await p.textContent("#add-msg")) === "Manca: Gruppo.",
    await p.textContent("#add-msg"),
  );
  await p.selectOption("#grp-s", "__new");
  check("Aggiungi gruppo opens the name field", await p.isVisible("#grp-n"));
  await p.fill("#grp-n", "Scuola ed esperimenti");
  await p.click("#grp [data-mk]");
  check(
    "duplicate refused in the form",
    (await p.textContent("#grp-e")) ===
      "Esiste già un gruppo con questo nome. Scegline un altro.",
  );
  await p.fill("#grp-n", "Lab");
  await p.click("#grp [data-mk]");
  check(
    "form: missing English name refused",
    (await p.textContent("#grp-e")) === "Manca: Nome in inglese.",
  );
  await p.fill("#grp-en", "Lab EN");
  await p.click("#grp [data-mk]");
  check(
    "new group created and selected",
    (await p.inputValue("#grp-s")) === "Lab" &&
      (await p.$eval("#grp-s", (s) => s.selectedOptions[0].dataset.en)) ===
        "Lab EN" &&
      !(await p.isVisible("#grp-n")),
  );
  await p.click('[data-go="proj"]');
  check("back to the projects", await p.isVisible(".pj-row"));
  for (const r of await p.locator(".pj-row").all()) {
    await r.scrollIntoViewIfNeeded();
    await p.waitForTimeout(100);
  }
  await p.waitForTimeout(300);
  check(
    "a picture that is not online yet is an empty box, the others show",
    await p.$$eval(".pj-row img", (all) =>
      all.every(
        (i) =>
          i.naturalWidth > 0 &&
          i.src.startsWith("data:") ===
            !!i.closest('[data-slug="antigravity-bikes"]') &&
          i.offsetWidth > 40,
      ),
    ),
  );
  check("no page errors", !p.errors.length, p.errors.join());
  await p.context().close();

  /* one group: last group can't be deleted, the form preselects it */
  p = await open(ONE, { phone: true });
  await p.$eval("[data-del]", (x) => x.click());
  check(
    "last group can't be deleted",
    (await p.textContent(".pj-note")) ===
      "Non puoi eliminare l'ultimo gruppo rimasto.",
  );
  await p.click('[data-go="add"]');
  check(
    "one group: preselected",
    (await p.inputValue("#grp-s")) === "Lavori selezionati",
  );
  await p.context().close();

  /* failed save keeps the draft */
  p = await open(THREE, { saveStatus: 403 });
  await p.click(`${row("bendata")} [data-mv="1"]`);
  await p.click("[data-save]");
  await p.waitForSelector(".pj-st .bad");
  check(
    "expired session said, draft kept",
    (await p.textContent(".pj-st")).includes(
      "Sessione scaduta. Accedi di nuovo.",
    ) && !(await p.isDisabled("[data-save]")),
  );
  await p.context().close();
  p = await open(THREE, { saveStatus: 409 });
  await p.click(`${row("bendata")} [data-mv="1"]`);
  await p.click("[data-save]");
  await p.waitForSelector(".pj-st .bad");
  check(
    "409: projects changed meanwhile",
    (await p.textContent(".pj-st")) ===
      "Le tue modifiche non sono state salvate. Nel frattempo i progetti sono cambiati. Ricarica la pagina e riprova.",
  );
  await b.close();
  srv.close();
  console.log(`${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
