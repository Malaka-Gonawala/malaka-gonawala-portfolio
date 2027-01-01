/* Time machine (Malaka 12-29): what today's site (site.js) and the old one (v1.js) share. The slider itself, rewind.js, loads only on a double click. */
const root = document.documentElement,
  KEY = "mg-tm",
  read = (store, k) => {
    try {
      return JSON.parse(window[store].getItem(k)) || {};
    } catch {
      return {};
    }
  };
export const old = location.pathname.startsWith("/v1/");
export const settings = () => read("localStorage", "mg-set");
/* where the visitor left today's site: address, history entry, scroll, screen width and the page as it looked */
export const left = () => read("sessionStorage", KEY);
export const today = () =>
  left().u || (/mg-lang=en/.test(document.cookie) ? "/en/" : "/");

const arrived = old && root.classList.contains("tm") ? history.length : 0;

/* go to the other site; `slid` = the slider already showed it, so it skips its intro (window.name is read in both heads) */
export const leave = (slid) => {
  if (!old) {
    const page = {
      u: location.pathname + location.search,
      k: window.navigation?.currentEntry?.key,
      y: scrollY,
      w: innerWidth,
    };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(page));
      /* never the contact page: its chat holds what the visitor typed */
      if (document.body.dataset.page !== "contact")
        sessionStorage.setItem(KEY, JSON.stringify({ ...page, h: picture() }));
    } catch {
      /* no storage, or full: the way back still works, without the picture */
    }
    if (slid) window.name = KEY;
    location.href = "/v1/";
    return;
  }
  if (slid) window.name = KEY;
  /* back through the history, so the browser returns to the same page and spot */
  const { k } = left();
  if (window.navigation?.entries().some((e) => e.key === k))
    return navigation.traverseTo(k);
  if (arrived && history.length === arrived) return history.back();
  location.href = today();
};

/* the page as it stands, without scripts and floating parts */
const picture = () => {
  const c = root.cloneNode(true);
  c.querySelectorAll("script,noscript,.rw,.mc,.pt,.lx,.as").forEach((e) =>
    e.remove(),
  );
  const bg = document.querySelector(".bgc");
  if (bg?.width)
    c.querySelector(".bgc").style.background =
      `url(${bg.toDataURL("image/webp", 0.8)}) 0 0/100% 100%`;
  return "<!doctype html>" + c.outerHTML;
};

/* 29.12.2026 */
export const date = new Date()
  .toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
  .replaceAll("/", ".");

let busy = false;
export const rewind = () => {
  if (busy) return;
  busy = true;
  const late = new Promise((_, no) => setTimeout(no, 3000));
  Promise.race([import("./rewind.js"), late])
    .then((m) => m.open(late))
    .catch(() => leave())
    .finally(() => (busy = false));
};

/* double click or double tap; a single click waits `ms` for the second one, then does what it always did (a.click() has detail 0) */
export const twice = (a, ms) => {
  let t = 0;
  a.addEventListener("click", (e) => {
    if (!e.detail || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (document.documentElement.classList.contains("noegg")) return; // surprises switched off in Settings
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.detail > 2) return; // a third quick click still means the double one
    if (t) {
      t = clearTimeout(t) || 0;
      getSelection().removeAllRanges();
      rewind();
    } else
      t = setTimeout(() => {
        t = 0;
        a.click();
      }, ms);
  });
};
