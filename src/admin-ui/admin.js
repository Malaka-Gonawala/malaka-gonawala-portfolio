/* /admin (Malaka only, behind Cloudflare Access; the Worker answers 404 to anyone else). Look A2 (Malaka 12-23). Italian only.
   Statistiche: /api/admin/stats (Cloudflare Web Analytics) and /api/admin/chat (assistant results per day). Aggiungi progetto: /api/admin/project (one commit, then the site redeploys). */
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
  const card = (t, body) =>
    `<div class="crd sq"><div class="lb">${t}</div>${body}</div>`;
  const rows = (
    L,
    name = (k) => k,
    m = Math.max(1, ...L.map((r) => r.views)),
  ) =>
    L.map(
      (r) =>
        `<div class="rowb"><div class="t"><span>${esc(name(r.key))}</span><b>${n(r.views)}</b></div><div class="bar"><i style="width:${Math.round((r.views / m) * 100)}%"></i></div></div>`,
    ).join("");
  const day = (s) =>
    new Date(s + "T12:00:00Z").toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "short",
    });
  let asked; // the period on screen: a late answer for the other one is dropped
  async function stats(days) {
    $$("[data-days]").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.days === String(days)),
    );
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
    const m = Math.max(...r.daily.map((x) => x.visits)),
      w = 720,
      h = 150,
      bw = w / r.daily.length;
    const bars = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Visite al giorno">${r.daily
      .map(
        (x, i) =>
          `<rect x="${i * bw + 2}" y="${h - (x.visits / m) * (h - 4)}" width="${Math.max(bw - 4, 1)}" height="${(x.visits / m) * (h - 4)}"><title>${day(x.key)}: ${n(x.visits)}</title></rect>`,
      )
      .join(
        "",
      )}</svg><div class="a-ax"><span>${day(r.daily[0].key)}</span><span>${day(r.daily.at(-1).key)}</span></div>`;
    show(
      `<div class="crd sq a-big"><div class="a-kpi"><div><div class="lb">Visite</div><div class="num">${n(r.visits)}</div></div><div><div class="lb">Pagine viste</div><div class="num">${n(r.views)}</div></div></div>${bars}</div><div class="g g3">${card("Pagine più viste", rows(r.pages.slice(0, 5)))}${card(
        "Da dove arrivano",
        rows(r.refs, (k) => k || "Diretto"),
      )}${card("Paese", rows(r.countries.slice(0, 5)) + `<div class="lb a-sub">Dispositivo</div>` + rows(r.devices))}</div>`,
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
        return [key, sum((x) => x.day === key)];
      }),
      m = Math.max(...daily.map((x) => x[1])),
      w = 320,
      h = 150,
      bw = w / daily.length;
    const bars = `<svg viewBox="0 0 ${w} ${h}" width="100%" preserveAspectRatio="none" role="img" aria-label="Domande al giorno">${daily
      .map(
        ([k, v], i) =>
          `<rect x="${i * bw + 1}" y="${h - (v / m) * (h - 4)}" width="${bw - 2}" height="${(v / m) * (h - 4)}"><title>${day(k)}: ${n(v)}</title></rect>`,
      )
      .join(
        "",
      )}</svg><div class="a-ax"><span>${day(daily[0][0])}</span><span>${day(daily.at(-1)[0])}</span></div>`;
    const kinds = [
      ["Con risposta", "answer"],
      ["Fuori tema", "decline"],
      ["Oltre il limite", "limit"],
      ["Errori", "error"],
    ].map(([key, k]) => ({ key, views: sum((x) => x.kind === k) }));
    const pages = [...new Set(r.rows.map((x) => x.page))]
      .filter(Boolean) // no page: the question never reached the AI
      .map((key) => ({ key, views: sum((x) => x.page === key) }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 5);
    show(
      `<div class="g g3"><div class="crd sq a-big"><div class="a-kpi"><div><div class="lb">Domande</div><div class="num">${n(total)}</div></div><div><div class="lb">Con risposta</div><div class="num">${Math.round((kinds[0].views / total) * 100)}%</div></div></div>${bars}</div>${card("Esito", rows(kinds, undefined, total))}${pages.length ? card("Di cosa chiedono", rows(pages)) : ""}</div>`,
    );
  }
  const load = (days) => {
    asked = days;
    stats(days);
    chat(days);
  };
  $$("[data-days]").forEach((b) =>
    b.addEventListener("click", () => load(+b.dataset.days)),
  );
  load(30);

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
