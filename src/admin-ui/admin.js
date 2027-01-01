/* /admin (Malaka only, behind Cloudflare Access; the Worker answers 404 to anyone else). Look A2 (Malaka 12-23). Italian only.
   Statistiche: /api/admin/stats (visits), /api/admin/chat (assistant results per day) and /api/admin/speed (web vitals, Google's page scores): src/stats.js. Aggiungi progetto: /api/admin/project (one commit, then the site redeploys). */
/* every admin API call, here and in projects.js. When the login has expired, Access answers 401 to a request with this header (Cloudflare docs, Session management > AJAX);
   without it, it redirects to its login page on another domain, which fetch would report as a network error. The Worker itself answers 403. */
const api = async (url, o) => {
  const res = await fetch(url, {
    ...o,
    headers: { ...o?.headers, "X-Requested-With": "XMLHttpRequest" },
    redirect: "manual",
  });
  res.expired =
    res.type === "opaqueredirect" || res.status === 401 || res.status === 403;
  return res;
};
(() => {
  const d = document,
    $ = (s, r = d) => r.querySelector(s),
    $$ = (s, r = d) => [...r.querySelectorAll(s)],
    esc = (x) => String(x).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`),
    n = (x) => x.toLocaleString("it-IT");
  // Wording: r2-copy-critic.md section 4. Marked * = new placeholder wording, waiting for the critic.
  const W = {
    empty: "Ancora nessuna visita in questo periodo.",
    noChat: "Nessuna domanda in questo periodo.",
    notSet:
      "Le statistiche non sono ancora collegate: servono il token e l'ID del sito di Cloudflare Web Analytics.", // *
    statsErr: "Statistiche non disponibili. Riprova tra poco.", // *
    noScore: "Il punteggio di Google non è ancora collegato.",
    expired: "Sessione scaduta. Accedi di nuovo.",
    saved: "Progetto salvato. Sarà online tra qualche minuto.",
    missing: (f) => `Manca: ${f}.`,
    taken: "Esiste già una pagina con questo indirizzo. Scegline un altro.",
    big: "Immagine troppo grande: massimo 600 KB, in formato WebP.",
    noDesk: "Aggiungi almeno una schermata desktop: serve per la copertina.",
    url: "Il link deve iniziare con https://.",
    long: (f, m) => `${f}: troppo lungo, massimo ${m} caratteri.`,
    caption:
      "Aggiungi la didascalia in italiano e in inglese per ogni schermata.",
    alt: "Aggiungi il testo alternativo in italiano e in inglese per ogni schermata.", // *
    fail: "Salvataggio non riuscito. I dati sono ancora nel modulo: riprova.",
  };

  /* ---------- tabs ---------- */
  d.addEventListener("click", (e) => {
    const t = e.target.closest("[data-tab]");
    if (!t) return;
    $$(`[data-tab]`, t.parentNode).forEach((b) =>
      b.setAttribute("aria-selected", b === t),
    );
    $$(`[data-pane="${t.closest("[data-tabs]").dataset.tabs}"]`).forEach(
      (p) => (p.hidden = p.dataset.id !== t.dataset.tab),
    );
  });

  /* ---------- Statistiche ---------- */
  const st = $("#stats");
  // the details shown on hover: title, [label, value] lines, an optional sentence
  const info = (t, L, note) =>
    `tabindex="0" data-i="${esc(`<b>${t}</b>${L.map(([a, b]) => `<span>${a}<em>${b}</em></span>`).join("")}${note ? `<p>${note}</p>` : ""}`)}"`;
  const dec = (x, k) =>
    x.toLocaleString("it-IT", {
      minimumFractionDigits: k,
      maximumFractionDigits: k,
    });
  const pct = (a, b) => `${dec(b ? (a / b) * 100 : 0, 0)}%`;
  const kpi = (...L) =>
    `<div class="a-ls">${L.map(([t, v, L]) => `<div class="crd sq" role="group" ${info(t, L)}><div class="lb">${t}</div><div class="num">${v}</div></div>`).join("")}</div>`;
  const list = (t, L, more, name = (k) => k) =>
    `<div class="crd sq"><div class="lb">${t}</div><ul>${L.slice(0, 5)
      .map((r) => {
        const k = esc(name(r.key));
        return `<li class="rowb" ${info(k, ...more(r))}><span>${k}</span><b>${n(r.views)}</b></li>`;
      })
      .join("")}</ul></div>`;
  const first = (t) => t.replace(/^1 /, "1º "); // Italian writes the first of the month as 1º
  // average per day and the best day, for the big numbers
  const daily2 = (L, from) => {
    const best = L.reduce((a, b) => (b[1] > a[1] ? b : a)),
      on = L.filter((x) => !(x[0] < from)); // the average starts on the first day with data
    return [
      ["Media al giorno", dec(on.reduce((t, x) => t + x[1], 0) / on.length, 1)],
      [
        `Giorno migliore: ${first(it(best[0], { day: "numeric", month: "long" }))}`,
        n(best[1]),
      ],
    ];
  };
  let asked; // the period on screen: a late answer for the other one is dropped
  async function stats(days) {
    const show = (html) => asked === days && (st.innerHTML = html),
      msg = (t) => show(`<p class="crd sq a-msg">${t}</p>`);
    let r;
    try {
      const res = await api(`/api/admin/stats?days=${days}`);
      if (res.expired) return msg(W.expired);
      r = await res.json();
      if (!res.ok) throw 0;
    } catch {
      return msg(W.statsErr);
    }
    if (!r.setup) return msg(W.notSet);
    if (!r.views) return msg(W.empty);
    const bars = plot(
        r.daily.map((x) => ({
          key: x.key,
          v: x.visits,
          more: [["Pagine viste", x.views]],
        })),
        "Visite",
      ),
      since =
        days === "all"
          ? `<p class="a-from">${`Dal ${first(it(r.from, { day: "numeric", month: "long", year: "numeric" }))}`.replace(/^Dal (8|11) /, "Dall'$1 ")}</p>`
          : "";
    const more = (x) => [
      [
        ["Visite", n(x.visits)],
        ["Pagine viste", n(x.views)],
        ["Sul totale", pct(x.views, r.views)],
      ],
    ];
    show(
      `${kpi(
        [
          "Visite",
          n(r.visits),
          daily2(
            r.daily.map((x) => [x.key, x.visits]),
            r.first,
          ),
        ],
        [
          "Pagine viste",
          n(r.views),
          [
            ["Pagine per visita", dec(r.views / (r.visits || 1), 1)],
            ...daily2(
              r.daily.map((x) => [x.key, x.views]),
              r.first,
            ),
          ],
        ],
      )}<div class="crd sq">${bars}${since}</div><div class="a-ls">${list("Pagine più viste", r.pages, more)}${list("Da dove arrivano", r.refs, more, (k) => k || "Diretto")}${list("Paese", r.countries, more)}${list("Dispositivo", r.devices, more)}</div>`,
    );
  }

  /* the assistant block has its own box and request, so it still shows when the visits are missing */
  const ch = $("#chat");
  async function chat(days) {
    const show = (html) => asked === days && (ch.innerHTML = html),
      msg = (t) => show(`<p class="crd sq a-msg">${t}</p>`);
    let r;
    try {
      const res = await api(`/api/admin/chat?days=${days}`);
      if (res.expired) return msg(W.expired);
      r = await res.json();
      if (!res.ok || !r?.rows) throw 0;
    } catch {
      return msg(W.statsErr);
    }
    const sum = (f) => r.rows.filter(f).reduce((t, x) => t + x.n, 0),
      total = sum(() => true);
    if (!total) return msg(W.noChat);
    // the answer leaves out days without questions: they count 0
    const daily = Array.from({ length: r.days }, (_, i) => {
        const key = new Date(Date.parse(r.from) + i * 864e5)
          .toISOString()
          .slice(0, 10);
        return {
          key,
          v: sum((x) => x.day === key),
          more: [
            ["Con risposta", sum((x) => x.day === key && x.kind === "answer")],
          ],
        };
      }),
      bars = plot(daily, "Domande");
    const kinds = [
      ["Con risposta", "answer", "L'assistente ha risposto."],
      ["Fuori tema", "decline", "La domanda non riguardava il sito."],
      ["Oltre il limite", "limit", "Il limite di domande era stato raggiunto."],
      ["Errori", "error", "C'è stato un errore e la risposta non è arrivata."],
    ].map(([key, k, note]) => ({ key, note, views: sum((x) => x.kind === k) }));
    const pages = [...new Set(r.rows.map((x) => x.page))]
      .filter(Boolean) // no page: the question never reached the AI
      .map((key) => ({ key, views: sum((x) => x.page === key) }))
      .sort((a, b) => b.views - a.views);
    const more = (x) => [[["Sul totale", pct(x.views, total)]], x.note];
    show(
      `${kpi(
        [
          "Domande",
          n(total),
          daily2(
            daily.map((x) => [x.key, x.v]),
            r.first,
          ),
        ],
        [
          "Con risposta",
          pct(kinds[0].views, total),
          [
            ["Domande con risposta", n(kinds[0].views)],
            ["Domande totali", n(total)],
          ],
        ],
      )}<div class="crd sq">${bars}${days === "all" ? '<p class="a-from">Ultimi 12 mesi</p>' : ""}</div><div class="a-ls">${list("Esito", kinds, more)}${pages.length ? list("Di cosa chiedono", pages, more) : ""}</div>`,
    );
  }
  /* ---------- Velocità ---------- */
  // page scores: Google PageSpeed, once a night. Web vitals: real visitors, Cloudflare, 75th percentile. Limits: web.dev/vitals
  const sp = $("#speed");
  const VIT = [
    [
      "Caricamento",
      "LCP",
      "lcp",
      [2500, 4000],
      (x) => `${dec(x / 1000, 1)} s`,
      "Quanto tempo passa prima che si veda il contenuto principale.",
    ],
    [
      "Risposta ai clic",
      "INP",
      "inp",
      [200, 500],
      (x) => `${dec(x, 0)} ms`,
      "Quanto tempo passa tra un clic e la reazione della pagina.",
    ],
    [
      "Stabilità",
      "CLS",
      "cls",
      [0.1, 0.25],
      (x) => dec(x, 2),
      "Quanto si spostano gli elementi mentre la pagina si carica.",
    ],
  ];
  const WORD = ["Buono", "Da migliorare", "Scarso"];
  // three steps, the reached one filled: the word says it too, never colour alone
  const grade = (g) =>
    `<div class="a-gr" data-g="${g}"><i></i><i></i><i></i></div><p class="a-wd">${WORD[g]}</p>`;
  const score = (x) => (x >= 90 ? 0 : x >= 50 ? 1 : 2);
  const CAT = ["Prestazioni", "Accessibilità", "Buone pratiche", "SEO"];
  const val = (x, f = (x) => x) => (x === null ? "–" : f(x)); // no data is never a 0
  const cats = (L) => L.map((x, i) => [CAT[i], val(x)]);
  async function speed(days) {
    const show = (html) => asked === days && (sp.innerHTML = html),
      msg = (t) => show(`<p class="crd sq a-msg">${t}</p>`);
    let r;
    try {
      const res = await api(
        `/api/admin/speed?days=${days === "all" ? 30 : days}`,
      );
      if (res.expired) return msg(W.expired);
      r = await res.json();
      if (!res.ok) throw 0;
    } catch {
      return msg(W.statsErr);
    }
    const home = r.pages[0]; // none until PAGESPEED_KEY is set
    show(
      `${
        home
          ? `<p class="a-src">Test di Google sulla home, una volta al giorno.</p><div class="a-ls">${[
              ["Home, telefono", home.phone],
              ["Home, computer", home.desk],
            ]
              .map(
                ([t, L]) =>
                  `<div class="crd sq" role="group" ${info(t, cats(L))}><div class="lb">${t}</div><div class="num">${val(L[0])}</div>${L[0] === null ? "" : grade(score(L[0]))}</div>`,
              )
              .join("")}</div>`
          : `<p class="crd sq a-msg">${W.noScore}</p>`
      }<p class="a-src">Dati delle visite reali, telefono e computer insieme.</p><div class="a-ls a-l3">${VIT.map(
        ([t, ab, k, lim, f, note]) => {
          const v = r.vitals[k],
            g = v <= lim[0] ? 0 : v <= lim[1] ? 1 : 2;
          return `<div class="crd sq" role="group" ${info(
            `${t} (${ab})`,
            [
              ["Buono", `fino a ${f(lim[0])}`],
              ["Scarso", `oltre ${f(lim[1])}`],
            ],
            note,
          )}><div class="lb">${t}</div><div class="num a-n2">${val(v, f)}</div>${v === null ? "" : grade(g)}</div>`;
        },
      ).join("")}</div>${
        home
          ? `<div class="crd sq"><div class="lb">Punteggio per pagina</div><div class="rowb a-hd" aria-hidden="true"><span></span><b>Telefono</b><b>Computer</b></div><ul>${r.pages
              .map(
                (p) =>
                  `<li class="rowb" ${info(esc(p.key), [
                    ...cats(p.phone).slice(1),
                    ...VIT.map(([t, , k, , f]) => [t, val(p[k], f)]),
                  ])}><span>${esc(p.key)}</span><b><span class="a-sr">Telefono </span>${val(p.phone[0])}</b><b><span class="a-sr">Computer </span>${val(p.desk[0])}</b></li>`,
              )
              .join("")}</ul></div>`
          : ""
      }`,
    );
  }
  const load = (days) => {
    asked = days;
    $$("[data-days]").forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        b.dataset.days ===
          (days === "all" && b.closest('[data-id="speed"]') ? "30" : days),
      ),
    );
    stats(days);
    chat(days);
    speed(days);
  };
  $$("[data-days]").forEach((b) =>
    b.addEventListener("click", () => load(b.dataset.days)),
  );
  load("30");

  /* ---------- Aggiungi progetto ---------- */
  const f = $("#add"),
    out = $("#add-msg");
  const tpl = (id) => $(`#${id}`).content.firstElementChild.cloneNode(true);
  // numbered blocks (chapters, screenshots): {n} in labels follows the position
  const renumber = (box) =>
    $$(":scope > .blk", box).forEach((b, i) =>
      $$("[data-l]", b).forEach(
        (l) => (l.textContent = l.dataset.l.replace("{n}", i + 1)),
      ),
    );
  const add = (box, id, max) => {
    if (box.children.length >= max) return;
    box.append(tpl(id));
    renumber(box);
  };
  $$("[data-chaps]").forEach((box) => add(box, "t-chap", 8));
  add($("#shots"), "t-shot", 10);
  f.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]");
    if (a)
      a.dataset.add === "shot"
        ? add($("#shots"), "t-shot", 10)
        : add(a.previousElementSibling, "t-chap", 8);
    const k = e.target.closest("[data-kind]");
    if (k)
      $$("[data-kind]", k.parentNode).forEach((b) =>
        b.setAttribute("aria-pressed", b === k),
      );
  });

  const label = (el) =>
    el.closest(".f-g").querySelector(".f-l").textContent.trim() +
    (el.closest("[data-lang]")
      ? ` (${el.closest("[data-lang]").dataset.lang.toUpperCase()})`
      : "");
  // reads and checks every field; the first problem is shown and focused
  function read() {
    for (const el of $$("[data-max]", f)) {
      const v = el.value.trim().replace(/^__new$/, ""), // the group select's "Aggiungi gruppo" entry is not a group
        bad = !v
          ? !el.hasAttribute("data-opt") &&
            (/^s(it|en)$/.test(el.name)
              ? W.caption
              : /^a(it|en)$/.test(el.name)
                ? W.alt
                : W.missing(label(el)))
          : v.length > +el.dataset.max
            ? W.long(label(el), el.dataset.max)
            : el.hasAttribute("data-url") && !/^https:\/\/\S{3,}$/.test(v)
              ? W.url
              : el.name === "slug" && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)
                ? W.missing(label(el))
                : "";
      if (bad) return [bad, el];
    }
    const val = (s, r = f) => $(`[name="${s}"]`, r).value.trim() || undefined;
    const lang = (L) => {
      const r = $(`[data-lang="${L}"]`, f),
        o = {
          kick: val("kick", r),
          pitch: val("pitch", r),
          chaps: $$(".blk", r).map((b) => [val("ch", b), val("cb", b)]),
          stack: val("stack", r),
        };
      for (const k of ["a11y", "codeNote", "credit", "note"])
        if (val(k, r)) o[k] = val(k, r);
      return o;
    };
    const shots = $$("#shots > .blk").map((b) => ({
      kind: $("[data-kind][aria-pressed=true]", b).dataset.kind,
      it: val("sit", b),
      en: val("sen", b),
      ai: val("ait", b),
      ae: val("aen", b),
      file: $("[type=file]", b).files[0],
    }));
    const noFile = $$("#shots [type=file]").find((i) => !i.files[0]);
    if (noFile) return [W.missing(label(noFile)), noFile];
    if (shots.some((s) => s.file.size > 600e3 || s.file.type !== "image/webp"))
      return [W.big, $("#shots [type=file]")];
    if (!shots.some((s) => s.kind === "d"))
      return [W.noDesk, $("#shots button")];
    const p = {
      slug: val("slug"),
      name: val("name"),
      group: val("group"),
      groupEn: $("#grp-s").selectedOptions[0]?.dataset.en || undefined, // only a group made in this form
      live: val("live"),
      it: lang("it"),
      en: lang("en"),
    };
    if (val("code")) p.code = val("code");
    if (val("crn") || val("cru")) {
      if (!val("crn") || !val("cru"))
        return [W.missing(label($("[name=crn]"))), $("[name=crn]")];
      p.credit = [val("crn"), val("cru")];
    }
    return [null, null, p, shots];
  }

  // the server wants each screenshot twice: as uploaded, and 640 px wide (both WebP)
  const sized = (file) =>
    new Promise((ok, no) => {
      const img = new Image();
      img.onload = () => {
        const c = d.createElement("canvas"),
          k = Math.min(1, 640 / img.naturalWidth);
        c.width = Math.round(img.naturalWidth * k);
        c.height = Math.round(img.naturalHeight * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(
          (small) => ok({ w: img.naturalWidth, h: img.naturalHeight, small }),
          "image/webp",
          0.8,
        );
        URL.revokeObjectURL(img.src);
      };
      img.onerror = no;
      img.src = URL.createObjectURL(file);
    });

  const say = (t, ok) => {
    out.textContent = t;
    out.className = "ok sq" + (ok ? "" : " bad");
    out.hidden = false;
  };
  // a filled form asks before the page is left or reloaded (for example to log in again)
  let dirty = false;
  f.addEventListener(
    "input",
    () => (dirty = $$("input, textarea", f).some((i) => i.value)),
  );
  addEventListener("beforeunload", (e) => dirty && e.preventDefault());
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const [bad, el, p, shots] = read();
    if (bad) {
      say(bad);
      const pane = el.closest("[data-pane]");
      if (pane?.hidden) $(`[data-tab="${pane.dataset.id}"]`).click();
      return el.focus();
    }
    const btn = $("[type=submit]", f);
    btn.disabled = true;
    try {
      const fd = new FormData();
      p.shots = [];
      for (const [i, s] of shots.entries()) {
        const z = await sized(s.file);
        p.shots.push({
          kind: s.kind,
          it: s.it,
          en: s.en,
          ai: s.ai,
          ae: s.ae,
          w: z.w,
          h: z.h,
        });
        fd.append(`img${i}`, s.file);
        fd.append(`img${i}s`, z.small);
      }
      fd.append("project", JSON.stringify(p));
      const res = await api("/api/admin/project", {
        method: "POST",
        body: fd,
      });
      const r = await res.json().catch(() => ({}));
      if (res.ok) {
        say(W.saved, 1);
        f.reset();
        dirty = false;
        d.dispatchEvent(new Event("pj:added")); // the Projects list reloads (and refills the group select)
      } else
        say(
          res.expired
            ? W.expired
            : res.status === 409
              ? W.taken
              : /webp/.test(r.error)
                ? W.big
                : W.fail,
        );
    } catch {
      say(W.fail);
    }
    btn.disabled = false;
    out.scrollIntoView({ block: "center" });
  });
})();
