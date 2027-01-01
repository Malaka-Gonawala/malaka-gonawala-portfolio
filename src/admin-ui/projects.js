/* global api */
/* /admin Progetti (Malaka 12-24, review lab rounds 13, 15, 16): every project in its groups. U6 = drag handle + arrows, I2 = "Aggiungi gruppo" row at the end,
   DX1 = dragging across a group edge opens a gap where the row will land, GP3 = group select in the add form. The home page and "Prossimo progetto"
   follow the saved groups and order. Changes stay a draft (also in sessionStorage) until "Salva modifiche": one commit through /api/admin/order. */
(() => {
  const d = document,
    $ = (s, r = d) => r.querySelector(s),
    $$ = (s, r = d) => [...r.querySelectorAll(s)],
    esc = (x) => String(x).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  // Wording: review-lab round13/admin-projects-strings.md + round15/admin-groups-strings.md (critic + S34). load and 409 strings: S34 12-24.
  const S = {
    next: "Prossimo progetto",
    inc: "Originale",
    addd: "Aggiunto",
    dirty: "Modifiche non salvate",
    saving: "Salvataggio…",
    saved: "Modifiche salvate.",
    build: "Il sito si sta aggiornando…",
    live: "Il sito è aggiornato.",
    addg: "Aggiungi gruppo",
    nameg: "Nome del gruppo",
    nameen: "Nome in inglese",
    make: "Crea gruppo",
    cancel: "Annulla",
    rename: "Rinomina",
    savename: "Salva nome",
    del: "Elimina",
    empty: "Nessun progetto in questo gruppo.",
    blocked:
      "Il gruppo contiene ancora dei progetti: spostali prima di eliminarlo.",
    lastg: "Non puoi eliminare l'ultimo gruppo rimasto.",
    miss: "Manca: Nome del gruppo.",
    missen: "Manca: Nome in inglese.",
    dup: "Esiste già un gruppo con questo nome. Scegline un altro.",
    expired: "Sessione scaduta. Accedi di nuovo.",
    fail: "Salvataggio non riuscito. I dati sono ancora nel modulo: riprova.",
    loadErr: "Progetti non disponibili. Riprova tra poco.",
    changed:
      "Le tue modifiche non sono state salvate. Nel frattempo i progetti sono cambiati. Ricarica la pagina e riprova.",
    lift: (n, i, t) =>
      `${n} sollevato. Posizione ${i} di ${t}. Usa le frecce su e giù per spostarlo, Spazio per posarlo ed Esc per annullare.`,
    at: (n, i, t, g) => `${n}: posizione ${i} di ${t}, gruppo «${g}».`,
    drop: (n, i, t, g) =>
      `${n} posato in posizione ${i} di ${t}, gruppo «${g}».`,
    esc: "Spostamento annullato.",
    made: (g) => `Gruppo «${g}» creato.`,
    renamed: (a, b) => `Gruppo «${a}» rinominato in «${b}».`,
    deleted: (g) => `Gruppo «${g}» eliminato.`,
    gat: (g, i, t) => `Gruppo «${g}»: posizione ${i} di ${t}.`,
    mv: (n) => `Sposta ${n}`,
    upn: (n) => `Sposta ${n} su`,
    dnn: (n) => `Sposta ${n} giù`,
    gup: (g) => `Sposta il gruppo ${g} su`,
    gdn: (g) => `Sposta il gruppo ${g} giù`,
    ren: (g) => `Rinomina il gruppo ${g}`,
    delg: (g) => `Elimina il gruppo ${g}`,
  };
  const IC = {
    grip: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg>',
    dn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>',
  };
  const root = $("#proj"),
    gs = $(".pj-gs", root),
    msg = $("#pj-msg"),
    stt = $(".pj-st", root),
    liveEl = $("#pj-live"),
    say = (t) => (liveEl.textContent = t),
    KEY = "mg-admin-groups";
  /* a new project's picture is online only after the redeploy: an empty box until then, not a broken image */
  gs.addEventListener(
    "error",
    (e) =>
      (e.target.src =
        "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>"),
    true,
  );
  let P = {}, // slug -> { title, source, cover }
    groups = [], // [{ id, name, en, items: [slug] }]
    init = "[]",
    state = "", // "", saving, build, live
    lifted = null,
    pre = null,
    naming = false,
    renaming = null,
    note = null,
    gid = 0;

  const flat = () => groups.flatMap((g) => g.items),
    T = () => flat().length,
    pos = (s) => flat().indexOf(s) + 1,
    G = (s) => groups.find((g) => g.items.includes(s)),
    GI = (id) => groups.find((g) => g.id === id),
    plain = () =>
      groups.map((g) => ({ name: g.name, en: g.en, slugs: g.items })),
    dirty = () => JSON.stringify(plain()) !== init,
    copy = (x) => JSON.parse(JSON.stringify(x)),
    nextOf = (s) => P[flat()[pos(s) % T()]].title,
    nameErr = (v, except) =>
      !v
        ? S.miss
        : groups.some(
              (g) => g !== except && g.name.toLowerCase() === v.toLowerCase(),
            )
          ? S.dup
          : "";

  /* ---------- list ---------- */
  const nameForm = (id, label, val = "", en = "") =>
    `<form class="pj-nm sq" data-nf="${id}"><label class="f-l" for="pj-nn">${S.nameg}</label><input class="f-i sq" id="pj-nn" maxlength="40" autocomplete="off" value="${esc(val)}" aria-describedby="pj-ne"><label class="f-l" for="pj-en">${S.nameen}</label><input class="f-i sq" id="pj-en" lang="en" maxlength="40" autocomplete="off" value="${esc(en)}" aria-describedby="pj-ne"><p class="pj-err" id="pj-ne" role="alert"></p><div class="row"><button class="btn-a p sq" type="submit">${label}</button><button class="btn-a sq" type="button" data-ncancel>${S.cancel}</button></div></form>`;
  const row = (slug) => {
    const p = P[slug],
      i = pos(slug),
      bd = `<span class="pj-bd${p.source === "added" ? " pj-new" : ""}">${p.source === "added" ? S.addd : S.inc}</span>`;
    return `<li class="pj-row sq${lifted === slug ? " is-lift" : ""}" data-slug="${slug}"><button class="pj-b pj-grip sq" type="button" data-grip aria-label="${esc(S.mv(p.title))}" aria-pressed="${lifted === slug}">${IC.grip}</button><span class="pj-n">${String(i).padStart(2, "0")}</span><img class="pj-th sq" src="/img/${p.cover}-640.webp" alt="" loading="lazy"><div class="pj-t"><b>${esc(p.title)}</b><span class="pa">/lavori/${slug}</span><span>${S.next}: ${esc(nextOf(slug))}</span></div>${bd}<div class="pj-ct"><button class="pj-b sq" type="button" data-mv="-1" aria-label="${esc(S.upn(p.title))}"${canStep(slug, -1) ? "" : " disabled"}>${IC.up}</button><button class="pj-b sq" type="button" data-mv="1" aria-label="${esc(S.dnn(p.title))}"${canStep(slug, 1) ? "" : " disabled"}>${IC.dn}</button></div></li>`;
  };
  function render() {
    const n = groups.length;
    gs.innerHTML =
      groups
        .map((g, gi) => {
          const nm = esc(g.name),
            locked = g.items.length || n === 1;
          return `<section class="pj-gsec sq" data-gid="${g.id}" aria-labelledby="gh-${g.id}"><div class="pj-gh">${
            renaming === g.id
              ? nameForm("ren", S.savename, g.name, g.en)
              : `<h2 id="gh-${g.id}">${nm}</h2><div class="pj-ga"><button class="pj-b sq" type="button" data-gmv="-1" aria-label="${S.gup(nm)}"${gi ? "" : " disabled"}>${IC.up}</button><button class="pj-b sq" type="button" data-gmv="1" aria-label="${S.gdn(nm)}"${gi < n - 1 ? "" : " disabled"}>${IC.dn}</button><button class="pj-b sq" type="button" data-ren aria-label="${S.ren(nm)}">${S.rename}</button><button class="pj-b sq" type="button" data-del aria-label="${S.delg(nm)}"${locked ? ' aria-disabled="true"' : ""}>${S.del}</button></div>`
          }</div>${note === g.id ? `<p class="pj-note sq" role="status"><i></i>${n === 1 ? S.lastg : S.blocked}</p>` : ""}<ol class="pj-list" aria-labelledby="gh-${g.id}">${
            g.items.map(row).join("") ||
            `<li class="pj-empty sq">${S.empty}</li>`
          }</ol></section>`;
        })
        .join("") +
      (naming
        ? nameForm("new", S.make)
        : `<button class="pj-add sq" type="button" data-addg>${S.addg}</button>`);
    bar();
    fillSelect();
  }
  function bar() {
    const busy = state === "saving" || state === "build";
    $("[data-save]", root).disabled = !dirty() || busy;
    $("[data-reset]", root).disabled = !dirty() || busy;
    try {
      dirty()
        ? sessionStorage.setItem(KEY, JSON.stringify(groups))
        : sessionStorage.removeItem(KEY);
    } catch {}
    stt.classList.toggle("wide", state === "build" || state === "live");
    stt.innerHTML =
      state === "saving"
        ? S.saving
        : state === "build"
          ? `<div class="ok sq"><p>${S.saved}</p><div class="pj-trk" role="progressbar" aria-label="${S.build}"><i></i></div><p class="pj-sub">${S.build}</p></div>`
          : state === "live"
            ? `<p class="ok sq">${S.live}</p>`
            : dirty()
              ? `<i></i>${S.dirty}`
              : "";
  }
  const changed = () => {
    if (state !== "saving") state = "";
    render();
  };
  const focus = (sel) => {
    const el = $$(sel, root).find((e) => !e.disabled) || $(sel, root);
    el?.focus();
  };
  const announce = (s, t = S.at) => say(t(P[s].title, pos(s), T(), G(s).name));
  // one step up or down; at the edge of a group the row crosses into the next group (an empty one too)
  const canStep = (s, dir) => {
    const g = G(s),
      k = g.items.indexOf(s) + dir;
    return (k >= 0 && k < g.items.length) || !!groups[groups.indexOf(g) + dir];
  };
  function step(s, dir) {
    const g = G(s),
      k = g.items.indexOf(s),
      j = k + dir;
    g.items.splice(k, 1);
    if (j >= 0 && j <= g.items.length) g.items.splice(j, 0, s);
    else groups[groups.indexOf(g) + dir].items[dir < 0 ? "push" : "unshift"](s);
    changed();
  }

  /* ---------- load and save ---------- */
  async function load() {
    try {
      const res = await api("/api/admin/projects");
      if (res.expired) throw S.expired;
      const r = await res.json();
      if (!res.ok) throw 0;
      P = {};
      groups = r.groups.map((g) => ({
        id: ++gid,
        name: g.name,
        en: g.en,
        items: g.projects.map((p) => ((P[p.slug] = p), p.slug)),
      }));
      init = JSON.stringify(plain());
      // a draft from this tab survives a reload, unless the projects themselves changed meanwhile
      const dr = JSON.parse(sessionStorage.getItem(KEY) || "null"),
        all = flat().sort().join();
      if (
        dr &&
        dr
          .flatMap((g) => g.items)
          .sort()
          .join() === all
      )
        groups = dr.map((g) => ({ ...g, id: ++gid }));
      msg.hidden = true;
    } catch (e) {
      msg.textContent = typeof e === "string" ? e : S.loadErr;
      msg.hidden = false;
    }
    render();
  }
  let poll = 0;
  async function save() {
    state = "saving";
    bar();
    try {
      const res = await api("/api/admin/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ groups: plain() }),
      });
      const r = await res.json().catch(() => ({}));
      if (!res.ok)
        throw res.expired ? S.expired : res.status === 409 ? S.changed : S.fail;
      init = JSON.stringify(plain());
      state = "build";
      // the redeploy writes its commit to /version.txt: when it matches this save, the site is updated
      clearInterval(poll);
      poll = setInterval(async () => {
        const v = await fetch("/version.txt?" + Date.now(), {
          cache: "no-store",
        })
          .then((x) => x.text())
          .catch(() => "");
        if (v.trim() === r.commit) {
          clearInterval(poll);
          state = "live";
          bar();
        }
      }, 15e3);
    } catch (e) {
      state = "";
      bar();
      say(e);
      stt.innerHTML = `<p class="ok bad sq">${typeof e === "string" ? e : S.fail}</p>`;
      return;
    }
    bar();
  }
  window.addEventListener("beforeunload", (e) => {
    if (dirty()) e.preventDefault();
  });
  d.addEventListener("pj:added", load);

  /* ---------- clicks ---------- */
  d.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) {
      $$('[data-pane="main"]').forEach(
        (p) => (p.hidden = p.dataset.id !== go.dataset.go),
      );
      focus(`#${go.dataset.go} h2, #${go.dataset.go} [data-go]`);
      scrollTo(0, 0);
    }
  });
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const s = t.closest(".pj-row")?.dataset.slug,
      g = GI(+t.closest(".pj-gsec")?.dataset.gid);
    if (t.matches("[data-mv]")) {
      step(s, +t.dataset.mv);
      announce(s);
      focus(
        `[data-slug="${s}"] [data-mv="${t.dataset.mv}"], [data-slug="${s}"] [data-mv]`,
      );
    } else if (t.matches("[data-gmv]")) {
      const i = groups.indexOf(g);
      groups.splice(i, 1);
      groups.splice(i + +t.dataset.gmv, 0, g);
      changed();
      say(S.gat(g.name, groups.indexOf(g) + 1, groups.length));
      focus(
        `[data-gid="${g.id}"] [data-gmv="${t.dataset.gmv}"], [data-gid="${g.id}"] [data-gmv]`,
      );
    } else if (t.matches("[data-ren]")) {
      renaming = g.id;
      note = null;
      render();
      $("#pj-nn").select();
    } else if (t.matches("[data-del]")) {
      if (g.items.length || groups.length === 1) {
        note = note === g.id ? null : g.id;
        render();
        if (note) say(groups.length === 1 ? S.lastg : S.blocked); // with one group there is nowhere to move its projects
        focus(`[data-gid="${g.id}"] [data-del]`);
      } else {
        const i = groups.indexOf(g);
        groups.splice(i, 1);
        changed();
        say(S.deleted(g.name));
        focus(
          `[data-gid="${groups[Math.min(i, groups.length - 1)].id}"] [data-del]`,
        );
      }
    } else if (t.matches("[data-addg]")) {
      naming = true;
      render();
      $("#pj-nn").focus();
    } else if (t.matches("[data-ncancel]")) {
      const was = renaming;
      naming = false;
      renaming = null;
      render();
      focus(was ? `[data-gid="${was}"] [data-ren]` : "[data-addg]");
    } else if (t.matches("[data-reset]")) {
      groups = JSON.parse(init).map((x) => ({
        id: ++gid,
        name: x.name,
        en: x.en,
        items: x.slugs,
      }));
      naming = renaming = note = lifted = null;
      changed();
      say(S.esc);
    } else if (t.matches("[data-save]")) save();
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target,
      [v, en] = $$("input", f).map((i) => i.value.trim()),
      old = GI(renaming),
      bad = nameErr(v, old),
      err = bad || (en ? "" : S.missen);
    if (err) {
      const inp = $(bad ? "#pj-nn" : "#pj-en", f);
      $$("input", f).forEach((i) => i.removeAttribute("aria-invalid"));
      $(".pj-err", f).textContent = err;
      inp.setAttribute("aria-invalid", "true");
      return inp.focus();
    }
    if (old) {
      const was = old.name;
      old.name = v;
      old.en = en;
      renaming = null;
      changed();
      say(S.renamed(was, v));
      focus(`[data-gid="${old.id}"] [data-ren]`);
    } else {
      groups.push({ id: ++gid, name: v, en, items: [] });
      naming = false;
      changed();
      say(S.made(v));
      focus("[data-addg]");
    }
  });

  /* ---------- U6 keyboard: lift with Space or Enter, arrows move (across group edges), Esc puts it back ---------- */
  root.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      (naming || renaming) &&
      e.target.closest("form")
    ) {
      e.preventDefault();
      return $("[data-ncancel]", root).click();
    }
    const grip = e.target.closest("[data-grip]");
    if (!grip) return;
    const s = grip.closest(".pj-row").dataset.slug,
      at = `[data-slug="${s}"] [data-grip]`;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (lifted === s) {
        lifted = null;
        render();
        announce(s, S.drop);
      } else {
        lifted = s;
        pre = copy(groups);
        render();
        say(S.lift(P[s].title, pos(s), T()));
      }
      focus(at);
    } else if (lifted === s && /^Arrow(Up|Down)$/.test(e.key)) {
      e.preventDefault();
      const dir = e.key === "ArrowUp" ? -1 : 1;
      if (!canStep(s, dir)) return;
      step(s, dir);
      announce(s);
      focus(at);
    } else if (lifted === s && e.key === "Escape") {
      e.preventDefault();
      groups = pre;
      lifted = null;
      changed();
      say(S.esc);
      focus(at);
    }
  });
  /* ---------- DX1 pointer drag: the row follows the pointer and a gap opens where it will land, in any group ---------- */
  root.addEventListener("pointerdown", (e) => {
    const grip = e.target.closest("[data-grip]");
    if (!grip || e.button) return;
    e.preventDefault();
    const rowEl = grip.closest(".pj-row"),
      s = rowEl.dataset.slug,
      rb = rowEl.getBoundingClientRect(),
      oy = e.clientY - rb.top,
      fly = rowEl.cloneNode(true),
      gap = d.createElement("li");
    fly.className += " pj-fly";
    fly.style.cssText = `left:${rb.left}px;top:${rb.top}px;width:${rb.width}px`;
    gap.className = "pj-gap sq";
    gap.style.height = rb.height + "px";
    d.body.append(fly);
    rowEl.hidden = true;
    rowEl.after(gap);
    root.classList.add("pj-drag");
    grip.setPointerCapture(e.pointerId);
    say(S.lift(P[s].title, pos(s), T()).replace(/ Usa le frecce.*$/, ""));
    let y = e.clientY,
      raf;
    const secs = $$(".pj-gsec", root);
    // the nearest group to the pointer, and the slot among its other rows
    const place = () => {
      let best,
        bd = Infinity;
      for (const sec of secs) {
        const r = sec.getBoundingClientRect(),
          dd = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
        if (dd < bd) ((bd = dd), (best = sec));
      }
      const rows = $$(".pj-row:not([hidden])", best),
        i = rows.filter((r) => {
          const b = r.getBoundingClientRect();
          return b.top + b.height / 2 < y;
        }).length,
        ol = $(".pj-list", best);
      secs.forEach((x) => x.classList.toggle("is-target", x === best));
      if (
        rows[i]
          ? rows[i].previousElementSibling !== gap
          : ol.lastElementChild !== gap
      )
        rows[i] ? ol.insertBefore(gap, rows[i]) : ol.append(gap);
      $$(".pj-empty", root).forEach((x) => (x.hidden = x.parentNode === ol));
      return [GI(+best.dataset.gid), i];
    };
    const frame = () => {
      fly.style.top = y - oy + "px";
      if (y < 70) scrollBy(0, -14);
      else if (y > innerHeight - 70) scrollBy(0, 14);
      place();
      raf = requestAnimationFrame(frame);
    };
    const mv = (ev) => (y = ev.clientY);
    const end = (ok) => {
      cancelAnimationFrame(raf);
      grip.removeEventListener("pointermove", mv);
      grip.removeEventListener("pointerup", up);
      grip.removeEventListener("pointercancel", cx);
      const [g, i] = place();
      fly.remove();
      root.classList.remove("pj-drag");
      if (ok) {
        G(s).items.splice(G(s).items.indexOf(s), 1);
        g.items.splice(i, 0, s);
      }
      changed();
      ok ? announce(s, S.drop) : say(S.esc);
      focus(`[data-slug="${s}"] [data-grip]`);
    };
    const up = () => end(true),
      cx = () => end(false);
    grip.addEventListener("pointermove", mv);
    grip.addEventListener("pointerup", up);
    grip.addEventListener("pointercancel", cx); // a cut-off touch = Esc
    raf = requestAnimationFrame(frame);
  });

  /* ---------- GP3: the add form's group select, with "Aggiungi gruppo" as its last entry ---------- */
  const sel = $("#grp-s"),
    box = $("#grp .pj-nn"),
    gin = $("#grp-n"),
    gen = $("#grp-en"),
    gerr = $("#grp-e"),
    made = [];
  function fillSelect(pick) {
    const names = [
        ...groups.map((g) => g.name),
        ...made
          .map((m) => m.name)
          .filter((m) => !groups.some((g) => g.name === m)),
      ],
      cur = pick ?? (sel.value === "__new" ? "" : sel.value),
      one = names.length === 1;
    sel.innerHTML =
      (one ? "" : '<option value=""></option>') +
      names
        .map(
          (n) =>
            `<option data-en="${esc(made.find((m) => m.name === n)?.en ?? "")}"${one || n === cur ? " selected" : ""}>${esc(n)}</option>`,
        )
        .join("") +
      `<option value="__new">${S.addg}</option>`;
    if (!one) sel.value = names.includes(cur) ? cur : "";
  }
  const closeNew = () => {
    box.hidden = true;
    gin.value = gen.value = gerr.textContent = "";
    for (const i of [gin, gen]) i.removeAttribute("aria-invalid");
  };
  sel.addEventListener("change", () => {
    box.hidden = sel.value !== "__new";
    if (!box.hidden) gin.focus();
  });
  $("#grp [data-mk]").addEventListener("click", () => {
    const v = gin.value.trim(),
      en = gen.value.trim(),
      bad = !v
        ? S.miss
        : [...sel.options].some(
              (o) =>
                o.value !== "__new" &&
                o.value.toLowerCase() === v.toLowerCase(),
            )
          ? S.dup
          : "";
    if (bad || !en) {
      for (const i of [gin, gen]) i.removeAttribute("aria-invalid");
      gerr.textContent = bad || S.missen;
      const i = bad ? gin : gen;
      i.setAttribute("aria-invalid", "true");
      return i.focus();
    }
    made.push({ name: v, en }); // the group is made when the project is published
    closeNew();
    fillSelect(v);
    sel.focus();
  });
  $("#grp [data-cn]").addEventListener("click", () => {
    closeNew();
    fillSelect("");
    sel.focus();
  });
  $("#add").addEventListener("reset", () => {
    made.length = 0;
    closeNew();
    setTimeout(() => fillSelect(""));
  });

  load();
})();
