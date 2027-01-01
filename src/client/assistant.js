/* AI assistant (Release 2, Malaka's picks 12-24): launcher G1 squircle with the robot (Z1), label opening to its right (HC1); card C1 with chips H2;
   avatar set B in 8 states, a loop plays once then holds its still; Z6a: on the first open of a visit the big robot sits in the card and flies to the header on the first question.
   Loaded after the page is idle (main.js), so it costs nothing up front. Backend: /api/chat (src/chat.js). Hidden by the Settings switch (html.noai). */
import { CHAT } from "../content/chat-strings.js";

const d = document,
  html = d.documentElement,
  lang = html.lang === "en" ? "en" : "it",
  L = CHAT[lang],
  gsap = window.gsap,
  calm = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !!navigator.connection?.saveData,
  theme = () => (html.dataset.theme === "light" ? "light" : "dark"),
  src = (s, still, hero) =>
    `/ai/${hero ? "h-" : ""}${theme()}-${s}${still ? "-still" : ""}.avif`,
  esc = (x) => String(x).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`),
  ico = (p) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,
  AR = ico("M5 12h14M13 6l6 6-6 6"),
  KIND = {
    answer: "Answering",
    decline: "Declining",
    limit: "Tired",
    error: "Offline",
  };

/* ---------- robot: one <img> per place; stills at load, a state's loop only when that state comes up ---------- */
const robot = (px, hero) => {
  const i = new Image(px, px);
  i.className = "rbt";
  i.alt = "";
  i.dataset.s = "Awake";
  if (hero) i.dataset.h = "1";
  i.src = src("Awake", 1, hero);
  return i;
};
const timer = new WeakMap();
function show(img, s) {
  img.dataset.s = s;
  clearTimeout(timer.get(img));
  img.src = src(s, calm(), img.dataset.h);
  if (!calm())
    timer.set(
      img,
      setTimeout(() => (img.src = src(s, 1, img.dataset.h)), 2560), // 64 frames x 40 ms, then the still
    );
}
new MutationObserver(() =>
  d
    .querySelectorAll(".as .rbt")
    .forEach((i) => (i.src = src(i.dataset.s, 1, i.dataset.h))),
).observe(html, { attributes: true, attributeFilter: ["data-theme"] });

/* ---------- markup ---------- */
const box = d.createElement("div");
box.className = "as";
box.dataset.s = "closed";
box.innerHTML = `<button class="as-l sq" type="button" aria-expanded="false" aria-controls="as-p" title="${L.launcher}"><span>${L.launcher}</span></button>
<section class="as-p sq" id="as-p" data-lenis-prevent role="dialog" aria-modal="true" aria-label="${L.title}" hidden>
<div class="as-h"><b>${L.title}</b><button class="as-x sq" type="button" aria-label="${L.close}">${ico("M5 5l14 14M19 5L5 19")}</button></div>
<div class="as-m"><div class="as-log" aria-live="polite"></div></div>
<p class="as-n">${L.note}</p>
<form class="as-f"><input class="sq" name="q" maxlength="500" autocomplete="off" placeholder="${L.placeholder}" aria-label="${L.placeholder}"><button class="sq" aria-label="${L.send}">${AR}</button></form>
</section>`;
d.body.append(box);
const $ = (s) => box.querySelector(s),
  $$ = (s) => d.querySelector(s),
  btn = $(".as-l"),
  card = $(".as-p"),
  scroller = $(".as-m"),
  log = $(".as-log"),
  form = $(".as-f"),
  input = form.q,
  head = robot(52);
btn.prepend(robot(32));
$(".as-h b").prepend(head);

/* ---------- conversation (kept for this visit, so it follows across pages) ---------- */
const KEY = "mg-ai",
  BACK = "mg-ai-open"; // the chat opens again after it changed the language or the motion
let hist = [],
  hero = null,
  busy = false;
try {
  hist = JSON.parse(sessionStorage.getItem(KEY)) || [];
} catch {}
// the page changed before the answer came: the question goes back in the field
if (hist.at(-1)?.role === "user") input.value = hist.pop().content;
const keep = () => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(hist));
  } catch {}
};
function say(who, text, { cards = [], link } = {}) {
  const p = d.createElement("p");
  p.className = `m ${who} sq`;
  p.textContent = text;
  log.append(p);
  log.insertAdjacentHTML(
    "beforeend",
    cards
      .map(
        (c) =>
          `<a class="m-c sq" href="${esc(c.url)}">${c.img ? `<img src="${esc(c.img)}" alt="" width="88" height="66">` : ""}<span><b>${esc(c.name)}</b>${c.price ? `<strong>${esc(c.price)}</strong>` : ""}<small>${esc(c.line || "")}</small></span>${AR}</a>`,
      )
      .join("") +
      (link
        ? `<a class="m-go sq" href="${esc(link.url)}"${link.quote ? ` data-q="${esc(link.quote)}"` : ""}>${esc(link.label)}${AR}</a>`
        : ""),
  );
  if (!hero) scroller.scrollTop = scroller.scrollHeight;
}
// three dots while the answer is on its way
const waiting = () => {
  log.insertAdjacentHTML(
    "beforeend",
    '<p class="m a w sq" aria-hidden="true"><i></i><i></i><i></i></p>',
  );
  if (!hero) scroller.scrollTop = scroller.scrollHeight;
};
function fill() {
  log.textContent = "";
  say("a", L.greeting);
  hist.forEach((m) => say(m.role === "user" ? "u" : "a", m.content, m));
  if (busy) waiting();
  if (!hist.length)
    log.insertAdjacentHTML(
      "beforeend",
      `<div class="cqs" role="group" aria-label="${L.chipsLabel}">${L.chips
        .map((q) => `<button type="button">${q}</button>`)
        .join("")}</div>`,
    );
}

/* ---------- open and close ---------- */
function open() {
  box.dataset.s = "open";
  btn.setAttribute("aria-expanded", "true");
  card.hidden = false;
  card.style.minHeight = "";
  fill();
  // Z6a: the first open of a visit shows the big robot; reduced motion or Save-Data start with it in the header
  let first = false;
  try {
    first = !sessionStorage.getItem("mg-ai-hero") && !hist.length && !calm();
    sessionStorage.setItem("mg-ai-hero", "1");
  } catch {}
  if (first) {
    hero = d.createElement("div");
    hero.className = "as-hero";
    hero.append(robot(96, 1));
    scroller.prepend(hero);
    head.style.opacity = 0;
    show(hero.firstChild, "Awake");
    card.style.minHeight = card.offsetHeight + "px"; // the card keeps this height when the robot leaves
  } else show(head, busy ? "Thinking" : "Awake");
  input.focus();
}
function close() {
  box.dataset.s = "closed";
  btn.setAttribute("aria-expanded", "false");
  card.hidden = true;
  if (hero) {
    hero.remove();
    hero = null;
    head.style.opacity = "";
  }
  btn.focus();
}
// the big robot flies to the header (0.45 s), then its row closes (0.25 s); resolves when it lands
const fly = () =>
  new Promise((landed) => {
    const h = hero.firstChild,
      r = h.getBoundingClientRect(),
      q = head.getBoundingClientRect(),
      k = h.cloneNode();
    k.style.cssText = `position:fixed;z-index:56;margin:0;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    k.src = src("Awake", 1, 1);
    box.append(k);
    h.style.visibility = "hidden";
    const row = hero;
    hero = null;
    show(head, "Thinking");
    gsap
      .timeline()
      .to(k, {
        left: q.left,
        top: q.top,
        width: q.width,
        height: q.height,
        duration: 0.45,
        ease: "power2.inOut",
      })
      .call(() => {
        head.style.opacity = "";
        k.remove();
        landed();
      })
      .to(row, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
        onComplete: () => {
          row.remove();
          scroller.scrollTop = scroller.scrollHeight;
        },
      });
  });

/* ---------- ask ---------- */
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function ask(q) {
  q = q.trim().slice(0, 500);
  if (!q || busy) return;
  busy = true;
  $(".cqs")?.remove();
  input.value = "";
  hist.push({ role: "user", content: q });
  keep();
  say("u", q);
  waiting();
  let t0 = performance.now();
  const flight = hero
    ? fly().then(() => (t0 = performance.now()))
    : (show(head, "Thinking"), null);
  let r;
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        lang,
        theme: theme(),
        messages: hist.map(({ role, content, pkg, cards, link }) => ({
          role,
          content,
          package: pkg,
          page: (link || cards?.at(-1))?.url,
        })),
      }),
    });
    r = await res.json();
    if (!r.reply) throw 0;
  } catch {
    r = { kind: "error", reply: L.error };
  }
  await flight;
  // a short human pause: a random 200-500 ms, minus the time already spent since send (or since the robot landed)
  await pause(
    Math.max(0, 200 + Math.random() * 300 - (performance.now() - t0)),
  );
  const { pkg, cards, link } = r;
  hist.push({ role: "assistant", content: r.reply, pkg, cards, link });
  keep();
  log.querySelector(".w").remove();
  say("a", r.reply, r);
  show(head, link || cards?.length ? "Pointing" : KIND[r.kind] || "Answering");
  advise();
  act(r);
  busy = false;
}

/* ---------- what the chat does by itself, when asked: open a page, change language, theme or motion ---------- */
// the same saved choice as the "reduce motion" switch in Settings
function calmly(v) {
  try {
    const S = JSON.parse(localStorage.getItem("mg-set")) || {};
    if (v === "calm") S.rm = 1;
    else delete S.rm;
    localStorage.setItem("mg-set", JSON.stringify(S));
  } catch {}
}
async function act(r) {
  if (/dark|light/.test(r.do) && html.dataset.theme !== r.do)
    $$("[data-theme-toggle]").click();
  const other = /^(it|en)$/.test(r.do) && r.do !== lang,
    calmer = /calm|motion/.test(r.do);
  if (calmer) calmly(r.do); // saved now, so it counts from the next page even if this one stays
  if (!r.open && !other && !calmer) return;
  const last = log.lastElementChild;
  await pause(1300); // time to read the reply
  // closed, writing the next question, or a half-written message on the contact page: stay here, the button is there for later
  if (
    box.dataset.s === "closed" ||
    busy ||
    [input, ...d.querySelectorAll("#cmp, #name, #site, #mail")].some(
      (i) => i.value,
    )
  ) {
    if (!other) return;
    const a = $$(`.hd a[lang=${r.do}]`).cloneNode(true);
    a.className = "m-go sq";
    a.firstChild.remove(); // the letters "EN": the words after them say it
    a.firstChild.className = "";
    last.after(a);
    scroller.scrollTop = scroller.scrollHeight;
    return;
  }
  if (other || calmer)
    try {
      sessionStorage.setItem(BACK, "1");
    } catch {}
  if (other) $$(`.hd a[lang=${r.do}]`).click();
  else if (calmer)
    location.reload(); // the setting applies while a page loads
  else
    [...log.querySelectorAll("a")]
      .findLast((a) => a.getAttribute("href") === r.open)
      ?.click();
}
// on the packages page, the package the chat last suggested takes the "recommended" frame and badge
function advise() {
  const c = d.getElementById(hist.findLast((m) => m.pkg)?.pkg),
    b = $$(".pk-b");
  if (!b || !c) return;
  // its button becomes the main one too
  for (const [card, on] of [
    [$$(".pk-rec"), false],
    [c, true],
  ]) {
    card.classList.toggle("pk-rec", on);
    const go = card.querySelector(".btn").classList;
    go.toggle("btn-p", on);
    go.toggle("btn-q", !on);
  }
  b.textContent = L.rec;
  c.prepend(b);
}

/* ---------- events ---------- */
btn.addEventListener("click", open);
$(".as-x").addEventListener("click", close);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  ask(input.value);
});
input.addEventListener("input", () => {
  const img = hero?.firstChild || head;
  if (input.value && img.dataset.s !== "Listening" && !busy)
    show(img, "Listening");
});
log.addEventListener("click", (e) => {
  const c = e.target.closest(".cqs button");
  if (c) return ask(c.textContent);
  const a = e.target.closest("a");
  // the contact page (site.js) takes the filled-in request from here
  if (a?.dataset.q)
    try {
      sessionStorage.setItem("mg-ai-q", a.dataset.q);
    } catch {}
  if (a?.pathname !== location.pathname) return;
  // already on that page: show it; the contact page reads the request only while it loads
  close();
  if (a.dataset.q) {
    e.preventDefault();
    history.replaceState(null, "", a.href);
    location.reload();
  }
});
// the page behind never scrolls from inside the card (two fingers and Ctrl still zoom)
for (const n of ["wheel", "touchmove"])
  card.addEventListener(
    n,
    (e) => {
      if (e.ctrlKey || e.touches?.length > 1) return;
      if (
        !scroller.contains(e.target) ||
        scroller.scrollHeight <= scroller.clientHeight
      )
        e.preventDefault();
    },
    { passive: false },
  );
// Esc closes; Tab stays inside the card
card.addEventListener("keydown", (e) => {
  if (e.key === "Escape") return close();
  if (e.key !== "Tab") return;
  const f = [...card.querySelectorAll("button, input, a[href]")].filter(
      (x) => x.offsetParent,
    ),
    i = f.indexOf(d.activeElement);
  if (e.shiftKey ? i <= 0 : i === f.length - 1) {
    e.preventDefault();
    f.at(e.shiftKey ? -1 : 0).focus();
  }
});

advise();
try {
  if (sessionStorage.getItem(BACK)) {
    sessionStorage.removeItem(BACK);
    open();
  }
} catch {}
