/* /admin charts, one for visits and one for questions: a scale, dates, and the numbers of a bar on hover, tap or arrow keys.
   plot([{ key: "2027-01-31", v, more: [[label, number]] }], "Visite"), one entry per day; more than 60 days become one bar per month. */
const it = (key, o) =>
  new Date(key + "T12:00:00Z").toLocaleDateString("it-IT", {
    timeZone: "UTC",
    ...o,
  });
const plot = (() => {
  const d = document,
    n = (x) => x.toLocaleString("it-IT");
  const pick = (ch, c) => {
    const t = ch.querySelector(".ch-t"),
      b = ch.querySelector(".ch-b");
    for (const x of b.children) x.classList.toggle("on", x === c);
    t.hidden = !c;
    if (!c) return;
    t.innerHTML = c.dataset.t;
    const x = b.offsetLeft + (c.dataset.x / 100) * b.offsetWidth,
      half = t.offsetWidth / 2;
    t.style.left = `${Math.min(Math.max(x, half), ch.offsetWidth - half)}px`;
  };
  // the nearest column answers, so a thin bar or an empty day is easy to hit
  const point = (ev) => {
    const ch = ev.target.closest?.(".ch");
    d.querySelectorAll(".ch").forEach((x) => x !== ch && pick(x));
    if (!ch) return;
    const b = ch.querySelector(".ch-b"),
      r = b.getBoundingClientRect(),
      i = Math.floor(((ev.clientX - r.left) / r.width) * b.children.length);
    pick(ch, b.children[Math.min(Math.max(i, 0), b.children.length - 1)]);
  };
  d.addEventListener("pointermove", point);
  d.addEventListener("pointerdown", point);
  d.addEventListener(
    "focusout",
    (e) => e.target.matches(".ch") && pick(e.target),
  );
  d.addEventListener("keydown", (e) => {
    if (!e.target.matches?.(".ch")) return;
    const L = [...e.target.querySelector(".ch-b").children],
      i = L.findIndex((x) => x.classList.contains("on")),
      end = L.length - 1;
    if (e.key === "Escape") return pick(e.target);
    const to = {
      ArrowRight: Math.min(i + 1, end),
      ArrowLeft: i < 0 ? end : Math.max(i - 1, 0),
      Home: 0,
      End: end,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(e.target, L[to]);
  });

  return (days, what) => {
    const months = days.length > 60,
      by = new Map();
    for (const x of days) {
      const key = months ? x.key.slice(0, 7) + "-01" : x.key,
        g = by.get(key);
      if (!g) by.set(key, { key, v: x.v, more: x.more.map((r) => [...r]) });
      else {
        g.v += x.v;
        x.more.forEach((r, i) => (g.more[i][1] += r[1]));
      }
    }
    const L = [...by.values()],
      peak = Math.max(1, ...L.map((x) => x.v)),
      p = 10 ** Math.floor(Math.log10(peak / 3)),
      gap = Math.max(1, [1, 2, 5, 10].find((k) => k * p >= peak / 3) * p),
      max = Math.ceil(peak / gap) * gap,
      step = L.length > 7 ? Math.ceil(L.length / 4) : 1,
      top = L.findIndex((x) => x.v === peak),
      at = (i) => ((i + 0.5) / L.length) * 100,
      up = (v) => (v / max) * 100,
      short = months
        ? { month: "short", year: "2-digit" }
        : L.length > 7
          ? { day: "numeric", month: "short" }
          : { weekday: "short", day: "numeric" },
      long = months
        ? { month: "long", year: "numeric" }
        : { weekday: "long", day: "numeric", month: "long" },
      title = `${what} al ${months ? "mese" : "giorno"}`;
    let grid = "";
    for (let g = 0; g <= max; g += gap)
      grid += `<span style="bottom:${up(g)}%">${n(g)}</span>`;
    const bars = L.map((x, i) => {
      const tip = [[what, x.v], ...x.more]
        .map(([a, b]) => `<span>${a}<em>${n(b)}</em></span>`)
        .join("");
      return `<div class="ch-c" data-x="${at(i)}" data-t="<b>${it(x.key, long)}</b>${tip}">${i === top ? `<u style="bottom:${up(x.v)}%">${n(x.v)}</u>` : ""}<i style="height:${up(x.v)}%"></i></div>`;
    }).join("");
    const dates = L.map((x, i) =>
      (L.length - 1 - i) % step
        ? ""
        : `<span style="left:${at(i)}%">${it(x.key, short)}</span>`,
    ).join("");
    return `<div class="lb">${title}</div><div class="ch" role="group" tabindex="0" aria-label="${title}"><div class="ch-g" aria-hidden="true">${grid}</div><div class="ch-b" aria-hidden="true">${bars}</div><div class="ch-t sq" hidden></div></div><div class="ch-x" aria-hidden="true">${dates}</div>`;
  };
})();

/* details of a row or a card (data-i) on hover, tap or keyboard focus; Escape closes them */
{
  const d = document,
    box = d.createElement("div");
  box.className = "ch-t a-tip sq";
  box.id = "a-tip";
  box.role = "tooltip";
  box.hidden = true;
  d.body.append(box);
  let on;
  const open = (el, x) => {
    if (el === on) return;
    on?.removeAttribute("aria-describedby");
    on = el;
    box.hidden = !el;
    if (!el) return;
    el.setAttribute("aria-describedby", box.id);
    box.innerHTML = el.dataset.i;
    const r = el.getBoundingClientRect(),
      w = box.offsetWidth / 2,
      up = r.top - box.offsetHeight - 8;
    box.style.left = `${Math.min(Math.max(x ?? r.left + r.width / 2, w + 8), d.documentElement.clientWidth - w - 8)}px`;
    box.style.top = `${up > 8 ? up : r.bottom + 8}px`;
  };
  for (const ev of ["pointermove", "pointerdown"])
    d.addEventListener(ev, (e) => {
      // the box itself may be hovered without closing
      if (!box.contains(e.target))
        open(e.target.closest?.("[data-i]"), e.clientX);
    });
  d.addEventListener("focusin", (e) => open(e.target.closest("[data-i]")));
  d.addEventListener("focusout", () => open());
  d.addEventListener(
    "scroll",
    () => {
      const el = on;
      open();
      // Tab scrolls the page to the next row: its box stays, in the new place
      if (el?.matches(":focus-visible")) open(el);
    },
    { passive: true },
  );
  d.addEventListener("keydown", (e) => e.key === "Escape" && open());
}
