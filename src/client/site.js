/* v2 redesign behaviour. Content is complete without this file; motion only starts from a set state when allowed. */
/* GSAP set-up runs in its own task after load, so a phone is never blocked by one long task */
const onLoad = (f) => addEventListener("load", () => setTimeout(f));
(() => {
  const d = document,
    html = d.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* theme: opposite-ink disc grows from the toggle (view transition), instant with reduced motion */
  let busy = 0,
    queued = 0; /* a click during the transition is kept and played after it */
  d.querySelectorAll("[data-theme-toggle]").forEach((b) =>
    b.addEventListener("click", function go() {
      if (busy) return;
      const next = html.dataset.theme === "dark" ? "light" : "dark";
      const set = () => {
        html.dataset.theme = next;
        window.name = window.name.replace(/\|th=\w+$/, "") + "|th=" + next;
        try {
          localStorage.setItem("mg-theme", next);
        } catch (_) {}
      };
      if (calm || !d.startViewTransition) return set();
      busy = 1;
      const r = b.getBoundingClientRect(),
        x = r.left + r.width / 2,
        y = r.top + r.height / 2;
      const end = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y),
      );
      html.classList.add("vt-theme");
      const vt = d.startViewTransition(set);
      vt.ready.then(() =>
        html.animate(
          {
            clipPath: [
              `circle(0 at ${x}px ${y}px)`,
              `circle(${end}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: "cubic-bezier(.65,0,.35,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      );
      vt.finished.finally(() => {
        html.classList.remove("vt-theme");
        busy = 0;
        if (queued) {
          queued = 0;
          go();
        }
      });
    }),
  );
  /* mid-transition Chromium sends clicks to the root, so count clicks that land on a toggle by position */
  d.addEventListener(
    "click",
    (e) => {
      if (
        busy &&
        [...d.querySelectorAll("[data-theme-toggle]")].some((t) => {
          const r = t.getBoundingClientRect();
          return (
            e.clientX >= r.left &&
            e.clientX <= r.right &&
            e.clientY >= r.top &&
            e.clientY <= r.bottom
          );
        })
      )
        queued ^= 1;
    },
    true,
  );

  /* lab: hover/focus preview, click opens the card */
  const pv = d.querySelector(".pv");
  if (pv) {
    const pi = pv.querySelector(".pv-i"),
      pt = pv.querySelector(".pv-t"),
      rest = pt.innerHTML;
    const show = (b) => {
      pv.classList.add("on");
      const img = b.dataset.img;
      pi.style.backgroundImage = img ? `url(/img/${img})` : "none";
      pi.textContent = img ? "" : b.querySelector(".el-s").textContent;
      pt.innerHTML = `<p class="lbl">${b.querySelector(".el-n").textContent} · ${b.querySelector(".el-o").textContent}</p><p class="pv-name">${b.querySelector(".el-name").textContent}</p>`;
    };
    const reset = () => {
      pv.classList.remove("on");
      pi.style.backgroundImage = "none";
      pi.textContent = "";
      pt.innerHTML = rest;
    };
    d.querySelectorAll(".el-b").forEach((b) => {
      b.addEventListener("mouseenter", () => show(b));
      b.addEventListener("focus", () => show(b));
      b.addEventListener("mouseleave", reset);
      b.addEventListener("blur", reset);
    });
  }
  d.querySelectorAll("[data-card]").forEach((b) =>
    b.addEventListener("click", () => {
      const c = d.getElementById(b.dataset.card);
      c.showModal();
      c._from = b;
    }),
  );
  d.querySelectorAll("dialog.card").forEach((c) => {
    c.addEventListener("click", (ev) => {
      if (ev.target === c || ev.target.closest("[data-close]")) c.close();
    });
    c.addEventListener("close", () => c._from && c._from.focus());
  });

  /* Bendata strip: the hint is a button that moves one screen on */
  d.querySelectorAll("[data-strip]").forEach((b) =>
    b.addEventListener("click", () => {
      const s = d.querySelector(".strip"),
        w = s.querySelector(".shot").offsetWidth + 20;
      s.scrollBy({
        left:
          s.scrollLeft + s.clientWidth >= s.scrollWidth - 4
            ? -s.scrollWidth
            : w,
        behavior: calm ? "auto" : "smooth",
      });
    }),
  );

  /* resume print */
  d.querySelectorAll("[data-print]").forEach((b) =>
    b.addEventListener("click", () => print()),
  );

  /* 404 glitch: 1.4 s burst on load and on each click */
  const gl = d.querySelector(".gl");
  if (gl && !calm) {
    const burst = () => {
      gl.classList.remove("burst");
      void gl.offsetWidth;
      gl.classList.add("burst");
      setTimeout(() => gl.classList.remove("burst"), 1400);
    };
    burst();
    gl.addEventListener("click", burst);
  }

  /* contact form: validation and the approved states */
  const f = d.querySelector(".chat-f");
  if (f) {
    const m = JSON.parse(f.dataset.msgs),
      sum = f.querySelector(".sumerr"),
      st = f.querySelector(".status"),
      done = d.querySelector(".done");
    const fields = [
      ["name", "e_name", (v) => v.trim()],
      ["msg", "e_msg", (v) => v.trim()],
      ["mail", "e_mail", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
    ];
    const check = (id, key, ok) => {
      const el = d.getElementById(id),
        fe = d.getElementById(id + "-e"),
        good = !!ok(el.value);
      el.setAttribute("aria-invalid", String(!good));
      fe.hidden = good;
      fe.textContent = good ? "" : m[key];
      return good;
    };
    fields.forEach(([id, key, ok]) =>
      d.getElementById(id).addEventListener("blur", (e) => {
        if (e.target.value) check(id, key, ok);
        if (sum.hidden) return;
        const n = f.querySelectorAll("[aria-invalid=true]").length;
        sum.hidden = !n;
        sum.textContent = n === 1 ? m.err1 : m.errn.replace("{n}", n);
      }),
    );
    f.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      if (f.getAttribute("aria-busy")) return;
      const bad = fields.filter((x) => !check(...x));
      if (bad.length) {
        sum.hidden = false;
        sum.textContent =
          bad.length === 1 ? m.err1 : m.errn.replace("{n}", bad.length);
        d.getElementById(bad[0][0]).focus();
        return;
      }
      sum.hidden = true;
      st.textContent = m.sending;
      f.setAttribute("aria-busy", "true");
      try {
        const data = new FormData(f);
        const r = await fetch(f.action, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!r.ok) throw 0;
        f.hidden = true;
        done.hidden = false;
        done.focus();
        st.textContent = "";
      } catch (_) {
        st.textContent = m.fail;
      }
      f.removeAttribute("aria-busy");
    });
    d.querySelector("[data-again]").addEventListener("click", () => {
      f.reset();
      done.hidden = true;
      f.hidden = false;
      d.getElementById("name").focus();
    });
  }

  /* motion (GSAP): rules draw, images unveil, statement words focus, git line grows, results go before → after */
  onLoad(() => {
    const g = window.gsap,
      ST = window.ScrollTrigger;
    if (calm || !g || !ST) return;
    g.registerPlugin(ST);
    const ease = "power3.out",
      once = (el, start = "top 88%") => ({ trigger: el, start, once: true });

    g.utils.toArray(".rl").forEach((el) => {
      const ln = getComputedStyle(el, "::after");
      if (ln.content === "none") return;
      el.style.setProperty("--draw", 0);
    });
    d.head.insertAdjacentHTML(
      "beforeend",
      "<style>.rl::after{transform:scaleX(var(--draw,1))}</style>",
    );
    g.utils.toArray(".rl").forEach((el) =>
      g.to(el, {
        "--draw": 1,
        duration: 0.6,
        ease: "power2.inOut",
        scrollTrigger: once(el, "top 92%"),
      }),
    );

    g.utils.toArray(".iu").forEach((el) =>
      g.fromTo(
        el,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.9,
          ease,
          scrollTrigger: once(el),
          clearProps: "clipPath",
        },
      ),
    );
    g.utils.toArray(".strip").forEach((s) =>
      g.fromTo(
        s.querySelectorAll(".frame"),
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          ease,
          stagger: 0.05,
          scrollTrigger: once(s),
          clearProps: "clipPath",
        },
      ),
    );

    /* Q2: statement words go from blur to focus as the reader reaches them; then the chip appears (HE) */
    d.querySelectorAll(".q2").forEach((p) => {
      const he = p.querySelector(".he");
      const words = [];
      [...p.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return frag.append(w);
            const s = d.createElement("span");
            s.textContent = w;
            s.style.display = "inline-block";
            words.push(s);
            frag.append(s);
          });
          n.replaceWith(frag);
        } else words.push(n);
      });
      g.set(words, {
        opacity: 0.45,
        filter: "blur(2px)",
      }); /* 3:1 contrast before the reveal */
      if (he) he.classList.add("he-off");
      d.head.insertAdjacentHTML(
        "beforeend",
        "<style>.he.he-off{background:transparent;color:inherit;transition:background-color .35s,color .35s}.he{transition:background-color .35s,color .35s}</style>",
      );
      words.forEach((w) =>
        g.to(w, {
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: once(w, "top 82%"),
          onComplete: () => {
            if (w === words[words.length - 1] && he)
              he.classList.remove("he-off");
          },
        }),
      );
    });

    /* About: git line grows with scroll, beads light in order */
    const tl = d.querySelector(".tl-l");
    if (tl) {
      d.head.insertAdjacentHTML(
        "beforeend",
        "<style>.tl-l::before{transform:scaleY(var(--grow,1))}</style>",
      );
      g.fromTo(
        tl,
        { "--grow": 0 },
        {
          "--grow": 1,
          ease: "none",
          scrollTrigger: {
            trigger: tl,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.4,
          },
        },
      );
      tl.querySelectorAll(".node").forEach((n) =>
        g.from(n.children, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: once(n, "top 75%"),
        }),
      );
    }

    /* Results: each "after" bar starts at its "before" length, then settles */
    d.querySelectorAll(".bars .b1").forEach((b) =>
      g.fromTo(
        b,
        { "--w": +b.dataset.from },
        {
          "--w": +getComputedStyle(b).getPropertyValue("--w"),
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: once(b.closest(".res"), "top 80%"),
        },
      ),
    );
  });
})();

/* ===== v3 motion layer: menu, cursor, page transitions, scroll effects. Off with reduced motion; content is complete without it. ===== */
(() => {
  const d = document,
    html = d.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wide = () => innerWidth > 860;

  /* fixed menu: compact state + reading progress */
  const hd = d.querySelector(".hd");
  const onScroll = () => {
    hd.classList.toggle("sc", scrollY > 8);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Bendata strip: drag it (or its bar) with the mouse, then it glides to the nearest screen; a custom bar replaces the native one (Malaka 12-12) */
  const mc = d.querySelector(".mc");
  d.querySelectorAll(".strip").forEach((s) => {
    const bar = d.createElement("div"),
      th = d.createElement("i");
    bar.className = "hsb";
    bar.setAttribute("aria-hidden", "true");
    bar.dataset.cursor = "drag";
    bar.append(th);
    s.after(bar);
    const max = () => s.scrollWidth - s.clientWidth,
      room = () => bar.clientWidth - th.offsetWidth;
    const paint = () => {
      const f = s.clientWidth / s.scrollWidth;
      bar.hidden = f >= 1;
      th.style.width = bar.clientWidth * f + "px";
      th.style.transform = `translateX(${(room() * s.scrollLeft) / (max() || 1)}px)`;
    };
    s.addEventListener("scroll", paint, { passive: true });
    addEventListener("resize", paint);
    paint();
    let x0 = 0,
      l0 = 0,
      lx = 0,
      lt = 0,
      v = 0,
      k = -1,
      moved = false,
      on = false;
    const settle = () => {
      /* nearest screen, nudged in the direction of the throw */
      const p = s.scrollLeft + v * 200,
        t = [...s.children]
          .map((c) =>
            Math.min(max(), c.offsetLeft - s.firstElementChild.offsetLeft),
          )
          .reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a));
      const done = () => s.classList.remove("dragging");
      s.addEventListener("scrollend", done, { once: true });
      setTimeout(done, 900);
      s.scrollTo({ left: t, behavior: calm ? "auto" : "smooth" });
    };
    const grab = (el, dir) => {
      el.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        on = true;
        moved = false;
        v = 0;
        k = dir();
        if (el === bar && e.target !== th)
          s.scrollLeft =
            ((e.clientX -
              bar.getBoundingClientRect().left -
              th.offsetWidth / 2) /
              (room() || 1)) *
            max(); /* a press on the rail jumps there */
        x0 = lx = e.clientX;
        lt = e.timeStamp;
        l0 = s.scrollLeft;
        s.classList.add("dragging");
      });
      el.addEventListener("pointermove", (e) => {
        if (!on) return;
        if (Math.abs(e.clientX - x0) > 3) moved = true;
        s.scrollLeft = l0 + k * (e.clientX - x0);
        if (e.timeStamp > lt) {
          v = (k * (e.clientX - lx)) / (e.timeStamp - lt);
          if (e.clientX !== lx)
            mc?.style.setProperty("--dv", Math.sign(e.clientX - lx));
          lx = e.clientX;
          lt = e.timeStamp;
        }
      }); /* the cursor shows which way you drag */
      const end = () => {
        if (!on) return;
        on = false;
        mc?.style.removeProperty("--dv");
        settle();
      };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    };
    grab(s, () => -1);
    grab(bar, () => max() / (room() || 1));
    s.addEventListener(
      "click",
      (e) => {
        if (moved) e.preventDefault();
      },
      true,
    );
    s.addEventListener("keydown", (e) => {
      if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        s.scrollTo({
          left: e.key === "Home" ? 0 : max(),
          behavior: calm ? "auto" : "smooth",
        });
      }
    }); /* Home/End move the strip, not the page */
  });

  /* legal: scrollspy + progress (no motion needed) */
  const spy = d.querySelector("[data-spy]");
  if (spy) {
    const links = [...spy.querySelectorAll("a")],
      secs = links.map((a) => d.querySelector(a.getAttribute("href")));
    const body = d.querySelector(".lg-body");
    const upd = () => {
      let cur = 0;
      secs.forEach((s, i) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i;
      });
      links.forEach((a, i) => {
        a.classList.toggle("on", i === cur);
        if (i === cur) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      const r = body.getBoundingClientRect();
      spy.style.setProperty(
        "--lp",
        Math.max(0, Math.min(1, (innerHeight * 0.4 - r.top) / r.height)),
      );
    };
    addEventListener("scroll", upd, { passive: true });
    upd();
  }

  if (calm) return;

  /* ---------- custom cursor: a top-layer popover; it morphs only after the pointer rests 100 ms on a target ---------- */
  const cur = d.querySelector(".mc");
  if (cur && fine) {
    html.classList.add("has-cur");
    cur.classList.add("off");
    const top = () => {
      try {
        if (cur.matches(":popover-open")) cur.hidePopover();
        cur.showPopover();
      } catch (_) {}
    };
    top();
    const sm =
      HTMLDialogElement.prototype
        .showModal; /* a modal opened later sits above us: lift the cursor again */
    HTMLDialogElement.prototype.showModal = function () {
      sm.call(this);
      top();
    };
    const dot = cur.querySelector(".cur-d"),
      ring = cur.querySelector(".cur-r"),
      txt = cur.querySelector(".cur-t");
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100,
      snapEl = null,
      onEl = null,
      rest = 0;
    const set = (el, x, y) =>
      (el.style.transform = `translate3d(${x}px,${y}px,0)`);
    const states = ["link", "snap", "round", "view", "drag", "look", "text"];
    const clear = () => {
      states.forEach((s) => cur.classList.remove(s));
      snapEl = onEl = null;
      ["--cw", "--ch", "--cr"].forEach((k) => ring.style.removeProperty(k));
    };
    const pick = (t) => {
      t = t && t.closest ? t : null;
      clear();
      const zone = t?.closest("[data-cursor]"),
        ctl = t?.closest(
          ".btn,.tool,.mn-b,.el-b,.chip-r,.logo,.ft-col a,.bgx button",
        ),
        lnk = t?.closest("a,button,label,summary"),
        field = t?.closest("input[type=text],input[type=email],textarea");
      if (field) {
        onEl = field;
        cur.classList.add("text");
      } else if (ctl) {
        snapEl = onEl = ctl;
        cur.classList.add("snap");
        cur.classList.toggle(
          "round",
          ctl.matches(".logo"),
        ); /* the round logo gets a circle, not a squircle */
        const r = ctl.getBoundingClientRect(),
          br = parseFloat(getComputedStyle(ctl).borderTopLeftRadius) || 8;
        ring.style.setProperty("--cw", r.width + 12 + "px");
        ring.style.setProperty("--ch", r.height + 12 + "px");
        ring.style.setProperty(
          "--cr",
          br /
            (parseFloat(getComputedStyle(html).getPropertyValue("--k")) || 1) +
            6 +
            "px",
        );
      } else if (zone) {
        onEl = zone;
        const k = zone.dataset.cursor;
        cur.classList.add(k);
        txt.textContent = k === "view" ? "→" : "";
      } else if (lnk) {
        onEl = lnk;
        cur.classList.add("link");
      }
    };
    /* intent: any movement restarts the 100 ms wait; leaving the current target lets go at once */
    const wait = () => {
      clearTimeout(rest);
      rest = setTimeout(() => pick(d.elementFromPoint(mx, my)), 100);
    };
    const moved = () => {
      if (d.querySelector(".dragging")) return;
      if (onEl && !onEl.contains(d.elementFromPoint(mx, my))) clear();
      wait();
    }; /* a drag keeps its cursor until it lets go */
    addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        set(dot, mx, my);
        if (cur.classList.contains("off") && rx < 0) {
          rx = mx;
          ry = my;
        }
        cur.classList.remove("off");
        moved();
      },
      { passive: true },
    );
    d.addEventListener("pointerleave", () => {
      cur.classList.add("off");
      clear();
      clearTimeout(rest);
    });
    addEventListener("pointerdown", () => cur.classList.add("down"));
    addEventListener("pointerup", () => cur.classList.remove("down"));
    addEventListener("scroll", moved, { passive: true });
    addEventListener("click", () => requestAnimationFrame(moved));
    addEventListener("keyup", moved);
    (function loop() {
      if (snapEl) {
        const r = snapEl.getBoundingClientRect();
        if (
          !r.width ||
          mx < r.left - 8 ||
          mx > r.right + 8 ||
          my < r.top - 8 ||
          my > r.bottom + 8
        )
          moved();
        else {
          rx += (r.left + r.width / 2 - rx) * 0.3;
          ry += (r.top + r.height / 2 - ry) * 0.3;
        }
      }
      if (!snapEl) {
        rx += (mx - rx) * 0.28;
        ry += (my - ry) * 0.28;
      }
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) scale(${cur.classList.contains("down") ? 0.85 : 1})`;
      set(txt, rx, ry);
      /* the label rides on the disc, not ahead of it */ requestAnimationFrame(
        loop,
      );
    })();
    d.querySelectorAll("[data-cursor=view][data-href]").forEach((z) =>
      z.addEventListener("click", () => (location.href = z.dataset.href)),
    );
  }

  /* ---------- 404: digits lean toward the pointer ---------- */
  const dg = d.querySelectorAll(".nf3-g .dg");
  if (dg.length && fine)
    addEventListener("pointermove", (e) =>
      dg.forEach((g, i) => {
        const r = g.getBoundingClientRect(),
          dx = (e.clientX - (r.left + r.width / 2)) / innerWidth,
          dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        g.style.transform = `translate(${dx * 30}px,${dy * 30}px) rotate(${dx * (i - 1 || 1) * 8}deg)`;
      }),
    );

  /* ---------- contact: the chat plays in order ---------- */
  const chat = d.querySelector(".chat3 .chat-f");
  if (chat) {
    const bubs = [...chat.querySelectorAll(".bub, .send")];
    bubs.forEach((b) => {
      b.style.opacity = 0;
      b.style.transform = "translateY(12px)";
    });
    let t = 150;
    bubs.forEach((b) => {
      const isIn = b.classList.contains("in");
      setTimeout(() => {
        if (isIn) {
          const p = b.querySelector("p"),
            keep = p.innerHTML;
          p.innerHTML =
            '<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>';
          setTimeout(() => (p.innerHTML = keep), 170);
        }
        b.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 300,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "forwards",
          },
        ).finished.then(() => {
          b.style.opacity = "";
          b.style.transform = "";
          b.getAnimations().forEach((a) => a.cancel());
        });
      }, t);
      t += isIn ? 230 : 140;
    });
  }

  /* ---------- GSAP scroll layer ---------- */
  onLoad(() => {
    const g = window.gsap,
      ST = window.ScrollTrigger;
    if (!g || !ST) return;
    g.registerPlugin(ST);
    const once = (el, start = "top 85%") => ({
      trigger: el,
      start,
      toggleActions: "play none none none",
    });

    /* headings: "Press" reveal */
    const press = (el, vars = {}, k = 1) => {
      if (el.querySelector(".pr-bar")) return null;
      el.classList.add("press");
      const gh = d.createElement("span");
      gh.className = "pr-gh";
      gh.setAttribute("aria-hidden", "true");
      gh.inert = true;
      gh.innerHTML = el.innerHTML;
      gh.querySelectorAll(".ft-go,.sr").forEach((n) => n.remove());
      const bar = d.createElement("span");
      bar.className = "pr-bar";
      bar.setAttribute("aria-hidden", "true");
      el.append(gh, bar);
      return g
        .timeline({
          ...vars,
          onComplete: () => {
            gh.remove();
            bar.remove();
            el.classList.remove("press");
            vars.onComplete?.();
          },
        })
        .fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0)
        .fromTo(
          el,
          { "--p": "0%" },
          {
            "--p": "100%",
            duration: 0.75 * k,
            ease: "power3.inOut",
            clearProps: "--p",
          },
          0,
        )
        .fromTo(
          gh,
          { x: "-.07em", y: ".04em", opacity: 0.85 },
          { x: 0, y: 0, opacity: 0, duration: 0.7 * k, ease: "power2.out" },
          0.4 * k,
        )
        .to(
          bar,
          { opacity: 0, scaleY: 0.4, duration: 0.25 * k, ease: "power2.in" },
          0.62 * k,
        );
    };
    /* headings: each word presses in on its own, in reading order */
    const words = (el) => {
      const out = [];
      const wrap = (n) => {
        const w = d.createElement("span");
        w.className = "pw";
        n.replaceWith(w);
        w.append(n);
        out.push(w);
      };
      const walk = (node) =>
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const parts = n.textContent.split(/( +|\n+)/);
            if (parts.every((x) => !x.trim())) return;
            const frag = d.createDocumentFragment();
            parts.forEach((x) => {
              if (!x) return;
              if (!x.trim()) frag.append(x);
              else {
                const w = d.createElement("span");
                w.className = "pw";
                w.textContent = x;
                frag.append(w);
                out.push(w);
              }
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && !n.matches(".sr"))
            n.matches(".ft-go") ? wrap(n) : walk(n);
        });
      walk(el);
      return out;
    };
    const t0 = Math.max(
      0.1,
      (html.classList.contains("is-ld") ? 1.1 : 0) - performance.now() / 1000,
    );
    /* split every heading first, then read all line breaks in one layout pass, then build (no read/write ping-pong) */
    const hs = [
      ...d.querySelectorAll(".ch, main h1:not(.hero-name), .ai-t, h2.lbl"),
    ].map((el) => [el, words(el)]);
    const rowsOf = hs.map(([, ws]) => {
      /* one line presses in whole; a heading on several lines presses in one line at a time */
      const rows = [];
      ws.forEach((w) => {
        const r = rows.at(-1);
        r && w.offsetTop < r[0].offsetTop + r[0].offsetHeight / 2
          ? r.push(w)
          : rows.push([w]);
      });
      return rows;
    });
    hs.forEach(([el], i) => {
      const rows = rowsOf[i],
        tl = g.timeline({
          scrollTrigger: once(el, "top 90%"),
          delay: el.matches("h1") ? t0 : 0,
        });
      if (rows.length < 2) {
        const t = press(el);
        t && tl.add(t, 0);
        return;
      }
      rows.forEach((r, i) => {
        const rg = d.createRange();
        rg.setStartBefore(r[0]);
        rg.setEndAfter(r.at(-1));
        const ln = d.createElement("span");
        ln.className = "pl";
        ln.append(rg.extractContents());
        rg.insertNode(ln);
        const t = press(ln, {
          onComplete: () => ln.replaceWith(...ln.childNodes),
        });
        t && tl.add(t, i * 0.5);
      });
    });

    /* hero: letters rise on load, then the two lines drift apart as you scroll */
    const hn = d.querySelector(".hero-name");
    if (hn) {
      const w1 = hn.querySelector(".w1"),
        w2 = hn.querySelector(".w2"),
        seal = hn.querySelector(".seal");
      if (!html.classList.contains("lx-h")) {
        /* on a fresh visit the welcome loader is the hero's entrance */
        press(w1, { delay: t0 });
        press(w2, { delay: t0 + 0.2 });
        g.from(seal, {
          scale: 0,
          rotate: -90,
          duration: 1.2,
          ease: "back.out(1.4)",
          delay: t0 + 0.35,
        });
        g.from(".hero-foot > *", {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          delay: t0 + 0.6,
        });
      }
      const tl = g.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      tl.to(w1, { xPercent: -8 }, 0)
        .to(w2, { xPercent: 8 }, 0)
        .to(seal, { rotate: 60, scale: 1.15 }, 0)
        .to(".hero-foot", { opacity: 0, y: -40 }, 0);
    }

    /* work: cards stack; the one underneath steps back */
    if (wide()) {
      const cards = g.utils.toArray(".pc");
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        g.to(c.querySelector(".pc-in"), {
          scale: 0.9,
          "--dim": 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
        });
      });
      g.utils.toArray(".pc-img img").forEach((img) =>
        g.fromTo(
          img,
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".pc"),
              start: "top bottom",
              end: "top 15%",
              scrub: true,
            },
          },
        ),
      );
    }
    if (document.querySelector(".origin"))
      g.from(".origin > *", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: once(".origin"),
      });

    /* about track: the line fills and the beads light up in order */
    const track = d.querySelector(".track-l");
    if (track) {
      g.fromTo(
        track,
        { "--tp": 0 },
        {
          "--tp": 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 85%",
            end: "top 55%",
            scrub: 0.4,
          },
        },
      );
      track.querySelectorAll("li").forEach((li, i) =>
        g.from(li.querySelectorAll(":scope > :not(.bead)"), {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: once(track, "top 80%"),
          delay: i * 0.12,
        }),
      );
    }
    if (document.querySelector(".trio3"))
      g.from(".trio3 > div", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: once(".trio3"),
      });

    /* skills: each word fills from outline as it crosses the screen */
    if (d.querySelector(".fill")) {
      html.classList.add("js-fill");
      g.utils.toArray(".fill").forEach((f) =>
        g.fromTo(
          f,
          { "--f": "0%" },
          {
            "--f": "100%",
            ease: "none",
            scrollTrigger: {
              trigger: f,
              start: "top 92%",
              end: "top 55%",
              scrub: 0.3,
            },
          },
        ),
      );
    }

    /* resume band rows and other lists */
    g.utils
      .toArray(".cvr, .chg, .ai, .res3, .facts3 section, .ct3-row > *")
      .forEach((el) =>
        g.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: once(el, "top 92%"),
        }),
      );

    /* footer: red disc grows */
    if (d.querySelector(".ft-disc")) {
      g.fromTo(
        ".ft-disc",
        { "--d": 0 },
        {
          "--d": 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".ft",
            start: "top bottom",
            end: "top 20%",
            scrub: 0.5,
          },
        },
      );
    }

    /* Bendata: cover grows to full size, chapters light up, numbers count, bars */
    if (d.querySelector(".cover-i"))
      g.fromTo(
        ".cover-i",
        { "--cs": 0.86 },
        {
          "--cs": 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".cover",
            start: "top bottom",
            end: "top 25%",
            scrub: 0.4,
          },
        },
      );
    d.querySelectorAll(".chap").forEach((c) =>
      ST.create({
        trigger: c,
        start: "top 60%",
        end: "bottom 40%",
        toggleClass: "on",
      }),
    );
    d.querySelectorAll(".count").forEach((c) => {
      const raw = c.dataset.v,
        comma = raw.includes(","),
        n = parseFloat(raw.replace(",", ".")),
        dec = (raw.split(/[.,]/)[1] || "").length;
      const o = { v: 0 };
      g.to(o, {
        v: n,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: once(c),
        onUpdate: () => {
          let s = o.v.toFixed(dec);
          c.textContent = comma ? s.replace(".", ",") : s;
        },
        onComplete: () => (c.textContent = raw),
      });
    });
    g.utils.toArray(".shot").forEach((s, i) =>
      g.from(s, {
        opacity: 0,
        x: 60,
        duration: 0.8,
        ease: "power3.out",
        delay: i * 0.05,
        scrollTrigger: once(".strip", "top 90%"),
      }),
    );

    /* About: the git line grows with scroll; each commit lights up as the tip reaches it */
    const gl = d.querySelector(".gl3");
    if (gl) {
      g.fromTo(
        gl,
        { "--g": 0 },
        {
          "--g": 1,
          ease: "none",
          scrollTrigger: {
            trigger: gl,
            start: "top 55%",
            end: "bottom 55%",
            scrub: 0.3,
          },
        },
      );
      gl.querySelectorAll(".gn").forEach((n, i) => {
        ST.create({
          trigger: n,
          start: "top 55%",
          onEnter: () => n.classList.add("on"),
          onLeaveBack: () => n.classList.remove("on"),
        });
        g.from(n.querySelector(".gn-c"), {
          opacity: 0,
          x: wide() ? (i % 2 ? 60 : -60) : 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: once(n, "top 80%"),
        });
      });
    }

    /* Resume: letters fill as each section arrives */
    d.querySelectorAll(".rs3").forEach((s) =>
      ST.create({
        trigger: s,
        start: "top 70%",
        onEnter: () => s.classList.add("on"),
      }),
    );

    /* generic image reveal */
    g.utils.toArray(".gn-i, .pc-m").forEach((el) =>
      g.fromTo(
        el,
        { clipPath: "inset(12% 12% 12% 12% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0rem)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: once(el, "top 88%"),
          clearProps: "clipPath",
        },
      ),
    );

    ST.refresh();
  });
})();

/* ===== v4: menu, loader, panel transitions, Lenis, scrollbar, project index, background options ===== */
(() => {
  const d = document,
    html = d.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  let lenis = null;

  /* menu: native modal dialog (focus trap, Esc), opens as a circle from its button */
  const mn = d.getElementById("mn");
  if (mn) {
    mn.setAttribute(
      "data-lenis-prevent",
      "",
    ); /* smooth scroll is paused while the menu is open; let the menu itself scroll */
    const open = d.querySelector(".hd .mn-b");
    open.setAttribute("aria-expanded", "false");
    open.addEventListener("click", () => {
      const r = open.getBoundingClientRect();
      mn.style.setProperty("--mx", r.left + r.width / 2 + "px");
      mn.style.setProperty("--my", r.top + r.height / 2 + "px");
      mn.showModal();
      open.setAttribute("aria-expanded", "true");
      lenis?.stop();
    });
    const close = () => mn.close();
    mn.querySelector(".mn-x").addEventListener("click", close);
    mn.addEventListener("close", () => {
      open.setAttribute("aria-expanded", "false");
      lenis?.start();
      open.focus({ focusVisible: false });
    });
    mn.querySelectorAll('a[href*="#"]').forEach((a) =>
      a.addEventListener("click", () => {
        if (new URL(a.href).pathname === location.pathname) close();
      }),
    );
  }

  /* home: project index follows the stack; a click lands on the card's own spot */
  const pjx = d.querySelector(".pjx");
  const cards = [...d.querySelectorAll(".stack > .pc")];
  const cardY = (i) => {
    const ol = cards[0].parentElement;
    let y = ol.getBoundingClientRect().top + scrollY;
    for (let k = 0; k < i; k++) y += cards[k].offsetHeight;
    return y - parseFloat(getComputedStyle(cards[i]).top || 0);
  };
  if (pjx && cards.length) {
    const links = [...pjx.querySelectorAll("a")];
    const sticky = () => getComputedStyle(cards[0]).position === "sticky";
    links.forEach((a, i) =>
      a.addEventListener("click", (e) => {
        if (!sticky()) return;
        e.preventDefault();
        const y = cardY(i);
        lenis
          ? lenis.scrollTo(y, { duration: 1.2 })
          : scrollTo({ top: y, behavior: calm ? "auto" : "smooth" });
        history.replaceState(null, "", a.hash);
      }),
    );
    const upd = () => {
      let on = 0;
      cards.forEach((c, i) => {
        if (
          scrollY + innerHeight * 0.5 >=
          (sticky() ? cardY(i) : c.getBoundingClientRect().top + scrollY)
        )
          on = i;
      });
      links.forEach((a, i) => {
        a.classList.toggle("on", i === on);
        if (i === on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      const ol = links[on].closest("ol");
      ol.scrollLeft = Math.max(
        0,
        links[on].parentElement.offsetLeft - ol.clientWidth / 2,
      );
    };
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    upd();
    if (location.hash && /^#p\d$/.test(location.hash) && sticky())
      addEventListener("load", () =>
        scrollTo(0, cardY(+location.hash.slice(2) - 1)),
      );
  }

  if (calm) return;

  onLoad(() => {
    /* Lenis smooth scroll on fine pointers, driven by the GSAP ticker */
    const g = window.gsap,
      ST = window.ScrollTrigger;
    if (window.Lenis && fine) {
      lenis = new Lenis({
        lerp: 0.1,
        anchors: {
          offset: -(
            parseFloat(getComputedStyle(html).getPropertyValue("--hd-h")) *
              16 || 90
          ),
        },
      });
      if (g && ST) {
        lenis.on("scroll", ST.update);
        g.ticker.add((t) => lenis.raf(t * 1000));
        g.ticker.lagSmoothing(0);
      } else
        (function raf(t) {
          lenis.raf(t);
          requestAnimationFrame(raf);
        })(0);
      if (mn?.open) lenis.stop();
    }

    /* custom scrollbar: thumb size = share of the page on screen; drag to scroll */
    const sb = d.querySelector(".sb");
    if (sb && fine) {
      html.classList.add("has-sb");
      const t = sb.querySelector(".sb-t");
      const geo = () => {
        const H = html.scrollHeight,
          track = sb.clientHeight,
          th = Math.max(40, (track * innerHeight) / H);
        return { H, track, th, max: H - innerHeight };
      };
      const draw = () => {
        const { track, th, max } = geo();
        sb.style.setProperty("--sh", th + "px");
        sb.style.setProperty(
          "--st",
          (max > 0 ? scrollY / max : 0) * (track - th) + "px",
        );
        sb.hidden = max <= 0;
      };
      addEventListener("scroll", draw, { passive: true });
      addEventListener("resize", draw);
      draw();
      let y0 = 0,
        s0 = 0;
      t.addEventListener("pointerdown", (e) => {
        y0 = e.clientY;
        s0 = scrollY;
        t.setPointerCapture(e.pointerId);
        t.classList.add("drag");
      });
      t.addEventListener("pointermove", (e) => {
        if (!t.classList.contains("drag")) return;
        const { track, th, max } = geo(),
          y = s0 + ((e.clientY - y0) * max) / (track - th);
        lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
      });
      t.addEventListener("pointerup", () => t.classList.remove("drag"));
      sb.addEventListener("click", (e) => {
        if (e.target !== sb) return;
        const r = sb.getBoundingClientRect(),
          { max } = geo(),
          y = ((e.clientY - r.top) / r.height) * max;
        lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" });
      });
    }
  });
})();

/* ===== v5: backgrounds that answer the cursor, registration loader, strips page transition, work preview ===== */
(() => {
  const d = document,
    html = d.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const keep = () =>
    (window.name =
      "|th=" +
      html.dataset
        .theme); /* the theme rides along in window.name too, for when storage is blocked */
  keep();

  /* ---------- background: a contour map; the cursor raises a hill and the lines gather round it ---------- */
  const cv = d.querySelector(".bgc"),
    cx = cv?.getContext("2d");
  let W = 0,
    H = 0,
    px = -1e4,
    py = -1e4,
    tx = -1e4,
    ty = -1e4,
    col = "",
    red = "",
    run = 0;
  const size = () => {
    const r = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * r;
    cv.height = H * r;
    cx.setTransform(r, 0, 0, r, 0, 0);
    field();
  };
  const colors = () => {
    const s = getComputedStyle(html);
    col = s.getPropertyValue("--fg").trim();
    red = s.getPropertyValue("--red-t").trim();
  };
  /* smooth value noise for the contour map */
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const noise = (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      f = x - i,
      g = y - j,
      u = f * f * (3 - 2 * f),
      v = g * g * (3 - 2 * g),
      a = hash(i, j),
      b = hash(i + 1, j),
      c = hash(i, j + 1),
      e = hash(i + 1, j + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v;
  };
  /* the still noise is computed once per resize; only the hill moves */
  let base;
  const field = () => {
    const s = 14,
      c = Math.ceil(W / s) + 1,
      r = Math.ceil(H / s) + 1;
    base = new Float32Array(c * r);
    for (let j = 0; j < r; j++)
      for (let i = 0; i < c; i++)
        base[j * c + i] =
          noise((i * s) / 260, (j * s) / 260) * 0.8 +
          noise((i * s) / 90, (j * s) / 90) * 0.2;
  };
  const contour = () => {
    /* a topographic map; the cursor raises a hill, so the lines gather round it */
    const s = 14,
      cols = Math.ceil(W / s) + 1,
      rows = Math.ceil(H / s) + 1,
      f = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const x = i * s,
          y = j * s,
          q = (x - px) ** 2 + (y - py) ** 2;
        f[j * cols + i] =
          base[j * cols + i] + Math.exp(-q / (2 * 120 * 120)) * 1.1;
      }
    const lvl = [0.2, 0.3, 0.4, 0.5, 0.6, 0.72, 0.86, 1, 1.14, 1.28];
    lvl.forEach((t) => {
      const top = t > 0.9;
      cx.strokeStyle = top ? red : col;
      cx.globalAlpha = top ? 0.85 : 0.26;
      cx.lineWidth = top ? 1.3 : 1;
      cx.beginPath();
      for (let j = 0; j < rows - 1; j++)
        for (let i = 0; i < cols - 1; i++) {
          const a = f[j * cols + i],
            b = f[j * cols + i + 1],
            c = f[(j + 1) * cols + i + 1],
            e = f[(j + 1) * cols + i];
          const p = [],
            x = i * s,
            y = j * s,
            m = (u, v) => (t - u) / (v - u);
          if (a < t !== b < t) p.push([x + m(a, b) * s, y]);
          if (b < t !== c < t) p.push([x + s, y + m(b, c) * s]);
          if (e < t !== c < t) p.push([x + m(e, c) * s, y + s]);
          if (a < t !== e < t) p.push([x, y + m(a, e) * s]);
          for (let n = 0; n + 1 < p.length; n += 2) {
            cx.moveTo(p[n][0], p[n][1]);
            cx.lineTo(p[n + 1][0], p[n + 1][1]);
          }
        }
      cx.stroke();
    });
  };
  const draw = () => {
    if (!cx) return;
    cx.clearRect(0, 0, W, H);
    contour();
    cx.globalAlpha = 1;
  };
  const tick = () => {
    px += (tx - px) * 0.14;
    py += (ty - py) * 0.14;
    draw();
    run =
      Math.abs(tx - px) + Math.abs(ty - py) > 0.4
        ? requestAnimationFrame(tick)
        : 0;
  };
  const wake = () => {
    if (!run) run = requestAnimationFrame(tick);
  };
  if (cv) {
    size();
    colors();
    px = tx = W * 0.78;
    py = ty = H * 0.22;
    draw(); /* the hill starts top right until the cursor moves */
    addEventListener("resize", () => {
      size();
      draw();
    });
    new MutationObserver(() => {
      colors();
      draw();
    }).observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    if (fine && !calm)
      addEventListener(
        "pointermove",
        (e) => {
          tx = e.clientX;
          ty = e.clientY;
          wake();
        },
        { passive: true },
      );
  }
  /* ---------- work: a preview of the project follows the pointer over closed rows ---------- */
  const pv = d.querySelector(".wx-pv");
  if (pv && fine && !calm) {
    const img = pv.querySelector("img");
    let vx = 0,
      vy = 0,
      ax = 0,
      ay = 0,
      on = false,
      raf = 0;
    d.querySelectorAll(".wr summary").forEach((s) => {
      s.addEventListener("pointerenter", (e) => {
        if (s.parentElement.open) return;
        img.src = s.dataset.img;
        if (!on) {
          vx = e.clientX;
          vy = e.clientY;
          [ax, ay] = fit();
        }
        on = true;
        pv.classList.add("on");
        raf ||= requestAnimationFrame(follow);
      });
      s.addEventListener("pointerleave", () => {
        on = false;
        pv.classList.remove("on");
      });
      s.addEventListener("click", () => {
        on = false;
        pv.classList.remove("on");
      });
    });
    addEventListener(
      "pointermove",
      (e) => {
        vx = e.clientX;
        vy = e.clientY;
      },
      { passive: true },
    );
    /* the preview stays on screen: past the right edge it flips to the left of the pointer, and it never crosses the top or bottom */
    let side = 1; /* 1 = right of the pointer, -1 = left; switching back needs a clear margin, so it never flickers */
    const fit = () => {
      const w = img.offsetWidth,
        h = img.offsetHeight,
        g = parseFloat(getComputedStyle(img).translate) || 32,
        room = innerWidth - 16 - (vx + g + w);
      if (room < 0) side = -1;
      else if (room > 120) side = 1;
      return [
        side > 0 ? vx : vx - w - 2 * g,
        Math.max(h / 2 + 16, Math.min(innerHeight - h / 2 - 16, vy)),
      ];
    };
    function follow() {
      const [tx, ty] = fit();
      ax += (tx - ax) * 0.16;
      ay += (ty - ay) * 0.16;
      pv.style.transform = `translate3d(${ax}px,${ay}px,0) rotate(${Math.max(-8, Math.min(8, (tx - ax) * 0.04))}deg)`;
      raf = on ? requestAnimationFrame(follow) : 0;
    } /* runs only while the preview shows */
  }

  if (calm) return;

  /* ---------- loader: on every fresh visit (not between pages) ---------- */

  /* ---------- page transition: Index roll. The page dims behind its giant red number, which rolls like an odometer to the next page's number and names it ---------- */
  const pt = d.querySelector(".pt"),
    mn = d.getElementById("mn"),
    g = window.gsap;
  if (!pt) return;
  const E = Object.fromEntries(
    Object.entries({
      roll: "M0,0 C0.58,0 0.12,1 0.64,1.016 0.8,1.016 0.9,1 1,1",
      enter: "M0,0 C0.16,1 0.3,1 1,1",
      leave: "M0,0 C0.7,0 0.84,0 1,1",
      cover: "M0,0 C0.3,0 0.2,1 1,1",
      bell: "M0,0 C0.3,0 0.35,1 0.5,1 0.65,1 0.7,0 1,0",
    }).map(([k, v]) => [k, window.CustomEase.create("pt-" + k, v)]),
  );
  if (html.classList.contains("pt-in"))
    d.fonts.ready.then(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const hold =
            g.exportRoot(); /* the page behind keeps still until the cover is gone */
          hold.pause();
          g.timeline({
            onComplete: () => {
              html.classList.remove("pt-in");
              hold.resume();
              window.ScrollTrigger?.refresh();
            },
          })
            .to(
              ".pt-l span",
              {
                yPercent: -110,
                duration: 0.14,
                ease: E.leave,
                stagger: Math.min(
                  0.006,
                  0.06 / pt.querySelectorAll(".pt-l span").length,
                ),
              },
              0.26,
            )
            .set(".pt-u", { transformOrigin: "right" }, 0.26)
            .to(".pt-u", { scaleX: 0, duration: 0.14, ease: E.leave }, 0.26)
            .to(".pt-s", { opacity: 0, duration: 0.14 }, 0.26)
            .to(
              ".pt-num",
              { opacity: 0, scale: 1.04, duration: 0.1, ease: E.leave },
              0.26,
            )
            .to(".pt-d", { opacity: 0, duration: 0.24, ease: E.cover }, 0.46);
        }),
      ),
    );
  const menuNum = (u) =>
    [...d.querySelectorAll(".mn-nav a")].find(
      (x) => x.pathname === u.pathname && (x.hash === u.hash || !x.hash),
    )?.firstChild.textContent ??
    (/^(\/en)?\/(lavori|work)\//.test(u.pathname) ? "01" : "00");
  const label = (a, u) => {
    if (a.lang)
      return a.lang === "en"
        ? "English"
        : "Italiano"; /* the language switch names the language, not its hidden label */
    const m = [...d.querySelectorAll(".mn-nav a, .mn-pj a")].find(
      (x) => x.href === u.href || (x.pathname === u.pathname && !x.hash),
    );
    if (m)
      return (m.querySelector(".mn-t") || m).textContent
        .replace(/^\d\d/, "")
        .trim();
    /* pages that are not in the menu */
    const pg = {
      "/": "Home",
      "/en/": "Home",
      "/contatti": "Contatti",
      "/en/contact": "Contact",
      "/privacy": "Privacy",
      "/en/privacy": "Privacy",
      "/accessibilita": "Accessibilità",
      "/en/accessibility": "Accessibility",
      "/rendi-accessibile": "Rendere accessibile",
      "/en/make-accessible": "Make it accessible",
      "/personalizza-shopify": "Negozio Shopify",
      "/en/customise-shopify": "Shopify store",
    }[u.pathname];
    if (pg && !u.hash) return pg;
    const t = a.textContent.replace(/[→↗]/g, "").trim();
    return a.closest(".mn,.hd,.ft") && t && t.length < 26
      ? t
      : "Malaka Gonawala";
  };
  d.querySelectorAll(".logo").forEach((a) => {
    if (a.pathname === location.pathname) {
      a.setAttribute("aria-current", "page");
      a.addEventListener("click", (e) => e.preventDefault());
    }
  }); /* on home the logo does nothing (Release 2: double click opens the time machine) */
  d.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (
      !a ||
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.button ||
      a.target ||
      a.hasAttribute("download")
    )
      return;
    if (html.classList.contains("pt-go"))
      return e.preventDefault(); /* a second click mid-sheet: keep the first page */
    const u = new URL(a.href, location.href);
    if (
      u.origin !== location.origin ||
      /\.\w+$/.test(u.pathname) ||
      (u.pathname === location.pathname && u.hash)
    )
      return;
    e.preventDefault();
    const [name, sub = ""] = a.dataset.step?.split("|") ?? [
      label(a, u),
    ]; /* hire buttons: "Contattami" + step 1 of 2, not "Pacchetti" */
    const n0 = pt.dataset.n,
      n1 = a.lang
        ? n0
        : menuNum(u); /* the language switch keeps the page's number */
    window.name = `mg-pt|${name}~${sub}~${n1}|th=${html.dataset.theme}`;
    d.querySelector(".mc")?.classList.add("off");
    if (mn?.open) {
      mn.append(pt);
      mn.classList.add("go");
    } /* the menu sits in the top layer: run the cover inside it */
    window.ptBuild(n0, name, sub);
    const fs = parseFloat(pt.style.getPropertyValue("--fs")),
      blur = { v: 0 },
      fe = pt.querySelector("feGaussianBlur");
    g.set(".pt-d", { opacity: 0 });
    g.set(".pt-num", { opacity: 0, scale: 0.94 });
    g.set(".pt-l span", { yPercent: 110 });
    g.set(".pt-u", { scaleX: 0 });
    g.set(".pt-s", { opacity: 0 });
    html.classList.add("pt-go");
    const tl = g
      .timeline({ onComplete: () => (location.href = a.href) })
      .to(".pt-d", { opacity: 0.9, duration: 0.2, ease: E.cover }, 0)
      .to(".pt-num", { scale: 1, duration: 0.22, ease: E.enter }, 0.02)
      .to(".pt-num", { opacity: 1, duration: 0.14, ease: "power2.out" }, 0.04);
    /* the digits roll up to a higher page number and down to a lower one; a vertical blur follows the speed */
    pt.querySelectorAll(".pt-num b").forEach((b, i) => {
      if (n0[i] === n1[i]) return;
      b.style.filter = "url(#ptb)";
      tl.to(
        b.firstChild,
        { y: -n1[i] * fs, duration: 0.32, ease: E.roll },
        0.12,
      );
    });
    if (n0 !== n1)
      tl.to(
        blur,
        {
          v: fs * Math.min(0.022, 0.006 * Math.abs(n1 - n0)),
          duration: 0.24,
          ease: E.bell,
          onUpdate: () =>
            fe.setAttribute("stdDeviation", "0 " + blur.v.toFixed(2)),
        },
        0.13,
      );
    tl.to(
      ".pt-l span",
      {
        yPercent: 0,
        duration: 0.26,
        ease: E.enter,
        stagger: Math.min(0.014, 0.1 / name.length),
      },
      0.16,
    )
      .to(".pt-u", { scaleX: 1, duration: 0.26, ease: E.enter }, 0.3)
      .to(".pt-s", { opacity: 0.7, duration: 0.26 }, 0.3)
      .to(
        ".pt-d",
        { opacity: 1, duration: 0.08, ease: "none" },
        0.3,
      ) /* solid before the swap */
      .to(
        {},
        { duration: 0.2 },
        0.48,
      ); /* hold: number and name still before the page changes */
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      html.classList.remove("pt-go");
      keep();
    }
  });
})();

/* deep links: ScrollTrigger resets the scroll just after load (and the loader holds the page), so go to the #section once both are done */
addEventListener("load", () => {
  const h = location.hash;
  if (h.length < 2) return;
  const go = () => {
      document
        .getElementById(decodeURIComponent(h.slice(1)))
        ?.scrollIntoView({ behavior: "instant" });
      scrollBy(
        0,
        -parseFloat(
          getComputedStyle(document.querySelector("main")).translate.split(
            " ",
          )[1],
        ) || 0,
      );
    },
    /* the arrival lift is still on: aim where the page will settle */ wait =
      () =>
        setTimeout(
          document.querySelector(".is-ld .lx") ? wait : go,
          document.querySelector(".is-ld .lx") ? 100 : 150,
        );
  wait();
});

/* contact: a messenger with Malaka (12-11). One composer at the bottom: the visitor types and sends, the answer becomes a sent message, then Malaka types the next question.
   ?p=key fills the red card, #m= the message, #s= the price lines, #u= the site. The real fields stay in the form (hidden) and carry the answers; without JS they show as a plain form. */
(() => {
  const f = document.querySelector(".ct3-f");
  if (!f) return;
  const d = document,
    th = f.querySelector(".ct3-th"),
    th0 = th.textContent,
    hr = new Date().getHours(),
    hi = f.querySelector(".ct3-hi");
  hi.textContent = hi.dataset.hi.split("|")[hr < 13 ? 0 : hr < 18 ? 1 : 2];
  f.querySelector(".ct3-time").textContent =
    " · " + new Date().toTimeString().slice(0, 5);
  const map = JSON.parse(f.dataset.pk),
    Q = JSON.parse(f.dataset.q),
    M = JSON.parse(f.dataset.msgs),
    card = f.querySelector(".ct3-pk"),
    sum = card.querySelector(".ct2-sum"),
    $ = (s) => sum.querySelector(s);
  const draw = (k, s) => {
    const v = map[k];
    card.hidden = !v;
    th.textContent = v && th.dataset.t ? `${th.dataset.t} ${v[0]}.` : th0;
    if (!v) return;
    $(".ct2-n").textContent = v[0];
    $(".ct2-p .lbl").hidden = !(s && s.e);
    $(".pk-eur").textContent = s ? s.t : v[1];
    $(".ct2-o").textContent = s ? s.o : v[2];
    $(".ct2-l").innerHTML = "";
    (s ? s.l : []).forEach(([a, b]) => {
      const li = d.createElement("li"),
        x = d.createElement("span"),
        y = d.createElement("span");
      x.textContent = a;
      y.textContent = b;
      li.append(x, y);
      $(".ct2-l").append(li);
    });
  };
  const k = new URLSearchParams(location.search).get("p"),
    h = new URLSearchParams(location.hash.slice(1)),
    t = d.getElementById("msg"),
    nm = d.getElementById("name"),
    site = d.getElementById("site"),
    mail = d.getElementById("mail");
  let s = null;
  try {
    s = JSON.parse(h.get("s"));
  } catch (_) {}
  const pk0 = map[k] ? k : null,
    m0 = h.get("m") || "",
    u0 = h.get("u") || "";
  const prime = () => {
    pk = pk0;
    if (pk) {
      draw(pk, s);
      f.querySelector(`input[name=tipo][value="${map[pk][0]}"]`).checked = true;
    } else {
      delete th.dataset.t;
      draw(null);
    }
    if (m0) {
      t.maxLength = 6000;
      t.value = m0;
    }
    if (u0) site.value = u0;
  };
  let pk;
  prime();
  if (location.hash.length > 1)
    history.replaceState(
      null,
      "",
      location.pathname + location.search + "#modulo",
    );
  const log = f.querySelector(".ct3-log"),
    cmp = d.getElementById("cmp"),
    qr = f.querySelector(".ct3-qr"),
    err = d.getElementById("cmp-e"),
    pv = f.querySelector(".ct3-pv"),
    typing = f.querySelector(".ct3-typing"),
    av = typing.querySelector(".ct3-av");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    who = () => nm.value.trim().split(/\s+/)[0],
    fill = (x) => x.replace("{n}", who()),
    wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  const end = () =>
    log.scrollTo({ top: log.scrollHeight, behavior: calm ? "auto" : "smooth" });
  const say = (x, out) => {
    const b = d.createElement("div"),
      p = d.createElement("p");
    b.className = "bub sq " + (out ? "out ct3-o" : "in");
    typeof x === "string"
      ? (p.textContent = x)
      : p.append(...x.cloneNode(true).childNodes);
    b.append(p);
    if (out) log.append(b);
    else {
      const r = d.createElement("div");
      r.className = "ct3-r";
      r.append(av.cloneNode(), b);
      log.append(r);
    }
    end();
  };
  const type = async (...xs) => {
    log.setAttribute("aria-busy", "true");
    for (const x of xs) {
      log.append(typing);
      typing.hidden = false;
      end();
      await wait(
        650 + Math.min(900, (typeof x === "string" ? x.length : 40) * 8),
      );
      typing.hidden = true;
      say(x);
      await wait(200);
    }
  };
  const steps = [
      "name",
      pk0 ? 0 : "kind",
      "biz",
      u0 ? 0 : "site",
      "mail",
      "end",
    ].filter(Boolean),
    ph = {
      name: nm.placeholder,
      biz: t.placeholder,
      site: "https://",
      mail: mail.placeholder,
    };
  let cur = null,
    busy = 1;
  const set = (n, replies, text) => {
    cur = n;
    qr.innerHTML = "";
    replies.forEach(([l, fn]) => {
      const b = d.createElement("button");
      b.type = "button";
      b.className = "chip-r sq";
      b.textContent = l;
      b.onclick = () => !busy && fn(l);
      qr.append(b);
    });
    cmp.disabled = !text;
    cmp.placeholder = text ? ph[n] || Q.wr : Q.pick;
    cmp.inputMode = n === "mail" ? "email" : n === "site" ? "url" : "text";
    cmp.autocomplete = { name: "name", mail: "email", site: "url" }[n] || "off";
    pv.hidden = n !== "end" || !replies.some((r) => r[0] === Q.send);
    busy = 0;
    log.setAttribute("aria-busy", "false"); // a busy log is read once Malaka's message lands

    (text ? cmp : qr.querySelector("button"))?.focus({ preventScroll: true });
  };
  const ask = async (n) => {
    busy = 1;
    qr.innerHTML = "";
    err.hidden = true;
    cmp.setAttribute("aria-invalid", "false");
    cmp.disabled = true;
    const key = pk || "altro",
      pre = steps[steps.indexOf(n) - 1] === "name" ? fill(Q.pre) : "",
      base = (q) =>
        f.querySelector(`[data-s=${q}] .ct3-q, [data-s=${q}] label`)
          .textContent;
    if (n === "name") {
      await type(base("name"));
      return set(n, [], 1);
    }
    if (n === "kind") {
      await type(pre + base("kind"));
      return set(
        n,
        [...f.querySelectorAll("input[name=tipo]")].map((i) => [
          i.value,
          (l) => pickKind(i, l),
        ]),
        0,
      );
    }
    if (n === "biz") {
      const pm = m0 && pk === pk0;
      await type(pre + (pm ? Q.pre_m : Q.biz[key]));
      return set(
        n,
        pm
          ? [
              [
                Q.keep,
                (l) => {
                  say(l, 1);
                  next();
                },
              ],
            ]
          : [],
        1,
      );
    }
    if (n === "site") {
      await type(Q.site[key] || Q.site.altro);
      return set(
        n,
        [
          [
            Q.skip,
            (l) => {
              say(l, 1);
              site.value = "";
              next();
            },
          ],
        ],
        1,
      );
    }
    if (n === "mail") {
      await type(Q.mail);
      return set(n, [], 1);
    }
    await type(fill(Q.end));
    set(
      n,
      [
        [Q.send, () => f.requestSubmit()],
        [
          Q.again,
          () => {
            f.reset();
            start();
          },
        ],
      ],
      0,
    );
  };
  const pickKind = async (i, l) => {
    busy = 1;
    say(l, 1);
    i.checked = true;
    pk = Object.keys(map).find((x) => map[x][0] === l) || "altro";
    draw(pk, pk === pk0 ? s : null);
    if (map[pk]) {
      await wait(250);
      log.append(card);
      end();
    } else await type(f.querySelector(".ct2-none .bub p"));
    next();
  };
  const next = () => ask(steps[steps.indexOf(cur) + 1]);
  const ok = (n, v) => {
    const e =
      n === "name" && !v
        ? M.e_name
        : n === "biz" && !v
          ? M.e_msg
          : n === "mail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
            ? M.e_mail
            : "";
    err.hidden = !e;
    err.textContent = e;
    cmp.setAttribute("aria-invalid", String(!!e));
    return !e;
  };
  const send = () => {
    if (busy || cmp.disabled) return;
    const v = cmp.value.trim();
    if (!ok(cur, v)) return cmp.focus();
    if (!v) return qr.querySelector("button")?.click(); // an empty site answer is a skip
    ({ name: nm, site, mail })[cur]
      ? ({ name: nm, site, mail }[cur].value = v)
      : (t.value = m0 && pk === pk0 ? m0 + "\n\n" + v : v);
    say(v, 1);
    cmp.value = "";
    cmp.style.height = "";
    next();
  };
  cmp.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      send();
    }
  }); // Enter sends, Shift+Enter starts a new line
  cmp.addEventListener("input", () => {
    cmp.style.height = "";
    cmp.style.height = cmp.scrollHeight + "px";
    if (cmp.getAttribute("aria-invalid") === "true") ok(cur, cmp.value.trim());
  });
  f.querySelector(".ct3-send").addEventListener("click", send);
  const start = async () => {
    f.querySelector("[data-s=hi]").append(card);
    log.innerHTML = "";
    err.hidden = true;
    prime();
    cur = null;
    await type(f.querySelector(".ct3-s[data-s=hi] .bub p"));
    if (pk) {
      await wait(250);
      log.append(card);
      end();
    }
    ask("name");
  };
  d.querySelector("[data-again]").addEventListener("click", () => start());
  /* sending happens inside the chat: a receipt under the last message goes "sending…" then "delivered" (or "not sent"), and Malaka answers */
  f.addEventListener(
    "submit",
    async (e) => {
      if (!f.classList.contains("js-chat")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (busy) return;
      busy = 1;
      qr.querySelectorAll("button").forEach((b) =>
        b.setAttribute("aria-disabled", "true"),
      );
      pv.hidden = true;
      cmp.placeholder = M.sending;
      log.setAttribute("aria-busy", "true");
      if (!log.querySelector(".ct3-pkt")) {
        say(
          `${M.out}\n${nm.value.trim()} · ${f.querySelector("input[name=tipo]:checked")?.value || "—"} · ${mail.value}`,
          1,
        );
        log.lastElementChild.classList.add("ct3-pkt");
      } // the whole message leaves as one sent bubble
      log.querySelector(".ct3-rc")?.remove();
      const rc = d.createElement("p");
      rc.className = "ct3-rc lbl";
      rc.textContent = M.sending;
      log.append(rc);
      end();
      let good = 0;
      try {
        const data = new FormData(f);
        const r = await fetch(f.action, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        good = r.ok;
      } catch (_) {}
      rc.textContent = good
        ? `${M.tick} · ${new Date().toTimeString().slice(0, 5)}`
        : M.no;
      rc.classList.toggle("bad", !good);
      await wait(400);
      await type(good ? M.sent : M.fail);
      set(
        "end",
        good
          ? [
              [
                M.again,
                () => {
                  f.reset();
                  start();
                },
              ],
            ]
          : [
              [M.retry, () => f.requestSubmit()],
              [
                Q.again,
                () => {
                  f.reset();
                  start();
                },
              ],
            ],
        0,
      );
    },
    true,
  ); // runs before the plain form's own handler
  f.classList.add("js-chat");
  const go = () =>
    d.querySelector(".is-ld .lx, .pt-in") ? setTimeout(go, 100) : start();
  go();
})(); // the loader and the page transition lift first, then Malaka starts typing
const pack = (m, s, u) =>
  new URLSearchParams(
    Object.assign({ m, s: JSON.stringify(s) }, u ? { u } : {}),
  ).toString();

/* package extras: - / + counters, euro format, card ticks and the customise pages' live estimate */
document.addEventListener(
  "change",
  (e) => {
    const i = e.target;
    if (!i.matches(".ac-n input")) return;
    const v = Math.round(Math.min(+i.max, Math.max(+i.min, +i.value || 0)));
    if (+i.value !== v) {
      i.value = v;
      i.dispatchEvent(new Event("input", { bubbles: true }));
    }
  },
  true,
); // typed counts stay whole and inside min/max
const eur = (n) => {
  const it = document.documentElement.lang === "it",
    s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, it ? "." : ",");
  return it ? s + " €" : "€" + s;
};
const lab = (el) => el.firstChild.textContent.split(" · ")[0].trim(),
  kv = (l, v) => `${l}${l.endsWith("?") ? "" : ":"} ${v}`;
document.addEventListener("click", (e) => {
  const b = e.target.closest(".ac-n [data-d]");
  if (!b) return;
  const i = b.parentNode.querySelector("input");
  b.dataset.d > 0 ? i.stepUp() : i.stepDown();
  i.dispatchEvent(new Event("input", { bubbles: true }));
});
document.querySelectorAll("[data-tk]").forEach((c) => {
  const pe = c.querySelector(".pk-eur"),
    base = +pe.textContent.replace(/\D/g, ""),
    a = c.querySelector("a.btn"),
    href = a.getAttribute("href").split("#")[0],
    n = c.querySelector(".pk-xt input[type=number]"),
    m = c.querySelector(".pk-xt input[type=checkbox]"),
    y = c.querySelector(".pk-yr");
  const up = () => {
    const k = Math.max(0, Math.min(10, +n.value || 0)),
      q = [];
    if (k) q.push(kv(lab(n.closest(".ac-o").querySelector("b")), k));
    if (m.checked)
      q.push(
        kv(
          lab(m.closest(".ac-o").querySelector("b")),
          m.closest(".ac-o").querySelector(".ac-pp").textContent,
        ),
      );
    pe.textContent = eur(base + k * 60);
    c.querySelector(".pk-dep b").textContent = eur(
      Math.round((base + k * 60) / 2),
    );
    y.hidden = !m.checked;
    const l = [[lab(c.querySelector(".pk-n")), eur(base)]];
    if (k)
      l.push([
        `${lab(n.closest(".ac-o").querySelector("b"))} × ${k}`,
        "+" + eur(k * 60),
      ]);
    if (m.checked)
      l.push([
        lab(m.closest(".ac-o").querySelector("b")),
        m.closest(".ac-o").querySelector(".ac-pp").textContent,
      ]);
    a.href =
      href +
      (q.length
        ? "#" +
          pack(q.join("\n"), {
            t: eur(base + k * 60),
            l,
            o: c.querySelector(".pk-pr .lbl").textContent,
          })
        : "#modulo");
  };
  c.addEventListener("input", up);
  c.addEventListener("change", up);
});
(() => {
  const f = document.getElementById("acf");
  if (!f) return;
  const pg = f.querySelector("#pg"),
    [one, many] = f.dataset.w.split("|"),
    free = +f.dataset.free,
    $ = (id) => document.getElementById(id);
  let tot = 0;
  const up = () => {
    let t = +f.dataset.base,
      l = "",
      y = 0;
    f.querySelectorAll("[name=o]:checked").forEach((c) => {
      t += +c.dataset.p;
      y = y || +c.dataset.y || 0;
      l += `<li><span>${c.value}</span><span>${c.closest("label").querySelector(".ac-pp").textContent}</span></li>`;
    });
    const n = Math.max(0, Math.min(+pg.max, +pg.value || 0) - free),
      x = n * 60;
    t += x;
    $("xp").hidden = !x;
    $("xpt").textContent = `${n} ${n === 1 ? one : many}`;
    $("xpp").textContent = "+" + eur(x);
    $("ln").innerHTML = l;
    $("yr").hidden = !y;
    $("tot").textContent = $("tot2").textContent = eur((tot = t));
    $("dep").textContent = eur(Math.round(t / 2));
  };
  f.addEventListener("input", up);
  f.addEventListener("change", up);
  $("alt").addEventListener(
    "input",
    (e) => ($("cn").textContent = e.target.value.length),
  );
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = [`${f.dataset.pl}: ${f.dataset.n}`];
    f.querySelectorAll(".ac-l").forEach((r) => {
      const i = r.querySelector("input:not([type=checkbox]),select");
      if (i && i.value.trim())
        q.push(kv(lab(r.querySelector("label") || r), i.value.trim()));
    });
    const o = [...f.querySelectorAll("[name=o]:checked")].map(
      (c) => "- " + c.value,
    );
    if (o.length)
      q.push(f.querySelectorAll("legend")[2].textContent + ":", ...o);
    const al = $("alt");
    if (al.value.trim()) q.push(kv(lab(al.parentNode), al.value.trim()));
    q.push(
      `${document.querySelector(".ac-tot .lbl").textContent}: ${eur(tot)}${$("yr").hidden ? "" : " (" + $("yr").textContent.replace(/^\+ /, "") + ")"}`,
    );
    const l = [
        ...document.querySelectorAll(".ac-r div:not([hidden]), #ln li"),
      ].map((r) => [r.children[0].textContent, r.children[1].textContent]),
      u = f.querySelector("[name=sito]").value.trim();
    location.href =
      `${f.getAttribute("action")}?p=${f.dataset.k}#` +
      pack(
        q.join("\n"),
        {
          e: 1,
          t: eur(tot),
          l,
          o: document.querySelector(".ac-sm .pk-n2").textContent,
        },
        u,
      );
  });
  up();
})();

/* packages: "What you get" is always open on desktop, an accordion on phones */
(() => {
  const m = matchMedia("(min-width: 53.75em)"),
    f = () =>
      document.querySelectorAll(".pk-dt").forEach((d) => (d.open = m.matches));
  f();
  m.addEventListener("change", f);
})();

/* custom dropdown (Malaka 12-11): the native select stays in the form (and is what shows without JS); on screen a button opens a listbox (ARIA select-only combobox pattern: arrows, Home/End, letters, Enter, Esc) */
document.querySelectorAll(".ac-l select").forEach((sel, n) => {
  const d = document,
    lab = sel.closest("label"),
    box = d.createElement("div"),
    t = d.createElement("span"),
    w = d.createElement("div"),
    b = d.createElement("button"),
    v = d.createElement("span"),
    ul = d.createElement("ul"),
    id = "dd" + n;
  box.className = lab.className;
  t.id = id + "t";
  t.textContent = lab.firstChild.textContent;
  sel.remove();
  box.append(t, sel, w);
  lab.replaceWith(box);
  sel.hidden = true;
  w.className = "dd";
  b.type = "button";
  b.className = "dd-b sq";
  b.id = id + "b";
  v.className = "dd-v";
  b.append(v);
  b.setAttribute("aria-haspopup", "listbox");
  b.setAttribute("aria-expanded", "false");
  b.setAttribute("aria-controls", id);
  b.setAttribute("aria-labelledby", t.id + " " + b.id);
  ul.className = "dd-l sq";
  ul.id = id;
  ul.hidden = true;
  ul.tabIndex = -1;
  ul.setAttribute("role", "listbox");
  ul.setAttribute("aria-labelledby", t.id);
  w.append(b, ul);
  const li = [...sel.options].map((o, i) => {
    const x = d.createElement("li");
    x.id = `${id}-${i}`;
    x.setAttribute("role", "option");
    x.textContent = o.text;
    x.onclick = () => pick(i);
    x.onpointermove = () => act(i);
    ul.append(x);
    return x;
  });
  let at = sel.selectedIndex;
  const act = (i) => {
    at = Math.max(0, Math.min(li.length - 1, i));
    li.forEach((x, j) => x.classList.toggle("on", j === at));
    ul.setAttribute("aria-activedescendant", li[at].id);
    li[at].scrollIntoView({ block: "nearest" });
  };
  const show = () => {
    li.forEach((x, j) =>
      x.setAttribute("aria-selected", String(j === sel.selectedIndex)),
    );
    v.textContent = sel.options[sel.selectedIndex].text;
  };
  const open = () => {
    ul.hidden = false;
    b.setAttribute("aria-expanded", "true");
    act(sel.selectedIndex);
    ul.focus({ preventScroll: true });
    ul.scrollIntoView({ block: "nearest" });
  };
  const close = () => {
    if (ul.hidden) return;
    ul.hidden = true;
    b.setAttribute("aria-expanded", "false");
    b.focus({ preventScroll: true });
  };
  const pick = (i) => {
    if (sel.selectedIndex !== i) {
      sel.selectedIndex = i;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    show();
    close();
  };
  b.onclick = () => (ul.hidden ? open() : close());
  b.onkeydown = (e) => {
    if (["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      open();
    }
  };
  ul.onkeydown = (e) => {
    const k = e.key,
      m = {
        ArrowDown: at + 1,
        ArrowUp: at - 1,
        Home: 0,
        End: li.length - 1,
        PageDown: at + 5,
        PageUp: at - 5,
      }[k];
    if (m !== undefined) {
      e.preventDefault();
      act(m);
    } else if (k === "Enter" || k === " ") {
      e.preventDefault();
      pick(at);
    } else if (k === "Escape") {
      e.preventDefault();
      close();
    } else if (k === "Tab") {
      pick(at);
    } else if (k.length === 1) {
      const j = li.findIndex(
          (x, j) =>
            j > at && x.textContent.toLowerCase().startsWith(k.toLowerCase()),
        ),
        f = li.findIndex((x) =>
          x.textContent.toLowerCase().startsWith(k.toLowerCase()),
        );
      if (j > -1 || f > -1) act(j > -1 ? j : f);
    }
  };
  ul.addEventListener("focusout", (e) => {
    if (!w.contains(e.relatedTarget)) {
      ul.hidden = true;
      b.setAttribute("aria-expanded", "false");
    }
  });
  sel.form?.addEventListener("reset", () => setTimeout(show));
  show();
});

/* ===== home effects (Malaka 12-14, picked 1-5 from the home engagement lab); reduced motion keeps the plain page ===== */
onLoad(() => {
  const g = window.gsap,
    ST = window.ScrollTrigger,
    d = document,
    $ = (s) => d.querySelector(s);
  if (
    !g ||
    !ST ||
    !$(".hero") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const wide = matchMedia("(min-width:861px)").matches,
    fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1 Bendata: pinned on desktop while the shot opens up, the phone slides in, then the text */
  const w = $(".wf");
  if (w) {
    const m = w.querySelector(".wf-m"),
      mi = m.querySelector("img"),
      p = w.querySelector(".wf-ph"),
      t = w.querySelector(".wf-t");
    let ctx,
      lw = innerWidth,
      lh = innerHeight;
    const build = () => {
      ctx?.revert();
      m.style.maxHeight = mi.style.cssText = "";
      let pin = matchMedia("(min-width:861px)").matches;
      ctx = g.context(() => {
        if (pin) {
          const ov = w.offsetHeight - (innerHeight - 86);
          if (ov > 0) {
            const mh = m.offsetHeight - ov;
            if (mh < 280) pin = false;
            else {
              m.style.maxHeight = mh + "px";
              mi.style.cssText =
                "width:100%;height:100%;object-fit:cover;object-position:top";
            }
          }
        } /* the pinned block must fit the screen */
        g.set(m, {
          scale: 0.78,
          clipPath: "inset(8% 6% round 2rem)",
          transformOrigin: "50% 40%",
        });
        g.set(mi, { scale: 1.2 });
        p && g.set(p, { xPercent: 140, rotate: 8 });
        g.set(t, { autoAlpha: 0, y: 40 });
        const tl = g
          .timeline({
            scrollTrigger: {
              trigger: w,
              start: pin ? "top 70px" : "top 60%",
              end: pin ? "+=110%" : "+=70%",
              scrub: 0.6,
              pin,
            },
          })
          .to(
            m,
            { scale: 1, clipPath: "inset(0% 0% round 0rem)", duration: 1 },
            0,
          )
          .to(mi, { scale: 1, duration: 1 }, 0)
          .to(t, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.7);
        p &&
          tl.to(
            p,
            { xPercent: 0, rotate: 0, duration: 1, ease: "power3.out" },
            0.3,
          );
      });
    };
    build();
    addEventListener("resize", () => {
      clearTimeout(build.t);
      build.t = setTimeout(() => {
        if (innerWidth !== lw || (innerWidth > 860 && innerHeight !== lh)) {
          lw = innerWidth;
          lh = innerHeight;
          build();
          ST.refresh();
        }
      }, 250);
    });
  } /* rebuild after a real resize; phones skip the URL-bar height changes */

  /* 2 other images: the frame opens with the scroll */
  d.querySelectorAll(".origin-i").forEach((m) => {
    const st = (s) => ({ trigger: m, start: "top 92%", end: s, scrub: true });
    g.fromTo(
      m,
      { clipPath: "inset(6% 5% round 2rem)" },
      {
        clipPath: "inset(0% 0% round 0rem)",
        ease: "none",
        scrollTrigger: st("top 55%"),
      },
    );
    g.fromTo(
      m.querySelector("img"),
      { scale: 1.2 },
      { scale: 1, ease: "none", scrollTrigger: st("top 40%") },
    );
  });

  /* 3 hero name: the letter under the pointer pops and turns red, then fades back (desktop pointer only) */
  const h = $(".hero .hero-name");
  if (h && fine) {
    let L = null,
      cur = -1;
    const split = () => {
      if (h.querySelector(".pr-bar")) return;
      h.style.position = "relative"; /* wait for the entrance to finish */
      h.querySelectorAll(".w1,.w2").forEach((e) => {
        const t = e.textContent;
        e.style.display = "inline-block";
        e.innerHTML =
          `<span class="sr">${t}</span>` +
          [...t]
            .map((c) => `<span class="lt" aria-hidden="true">${c}</span>`)
            .join("");
      });
      L = [...h.querySelectorAll(".lt")];
    };
    const set = (i) => {
      if (i === cur) return;
      if (cur >= 0) L[cur].classList.remove("in");
      cur = i;
      if (i >= 0) L[i].classList.add("in");
    };
    h.addEventListener(
      "pointermove",
      (e) => {
        if (!L) split();
        if (!L) return;
        const r = h.getBoundingClientRect(),
          x = e.clientX - r.left,
          y = e.clientY - r.top;
        set(
          L.findIndex(
            (l) =>
              x >= l.offsetLeft &&
              x < l.offsetLeft + l.offsetWidth &&
              y >= l.offsetTop &&
              y < l.offsetTop + l.offsetHeight,
          ),
        );
      },
      { passive: true },
    ); /* untransformed boxes: a lifted letter never slips out from under the pointer */
    h.addEventListener("pointerleave", () => L && set(-1));
  }

  /* 4 a slim marquee between the name and the intro; it runs faster as you scroll, and stops off screen */
  const s = $(".mq-h");
  if (s) {
    const t = s.firstChild;
    let v = 0,
      dir = 1,
      x = 0,
      W = 0; /* loop width, read once per refresh, not every frame */
    ST.addEventListener("refreshInit", () => (W = 0));
    ST.create({
      onUpdate: (self) => {
        v = self.getVelocity() / 100;
        dir = self.direction > 0 ? 1 : -1;
      },
    });
    const f = () => {
      if (d.documentElement.matches(".pt-go,.pt-in"))
        return; /* still while the page cover is up */
      v = g.utils.interpolate(v, 0, 0.06);
      x -= dir * (0.6 + Math.abs(v) * 0.5);
      W ||= t.scrollWidth / 8;
      if (x < -W) x += W;
      if (x > 0) x -= W;
      g.set(t, { x });
    };
    ST.create({
      trigger: s,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) =>
        self.isActive ? g.ticker.add(f) : g.ticker.remove(f),
    });
  }

  /* 5 packages: an inverted panel that grows to full width as it arrives */
  const pk = $(".pkm");
  if (pk) {
    pk.classList.add("inv", "pkm-inv");
    g.fromTo(
      pk,
      { clipPath: "inset(9% 5% 0 5% round 1.25rem)" },
      {
        clipPath: "inset(0% 0% 0 0% round 0rem)",
        ease: "none",
        scrollTrigger: {
          trigger: pk,
          start: "top 95%",
          end: "top 15%",
          scrub: true,
        },
      },
    );
  }

  /* second set (Malaka 12-15) */
  const rec =
    $(
      ".pkm-rec",
    ); /* 6 the recommended package draws its red border, then rises 14px with a faint glow */
  if (rec) {
    const o = { d: 0, e: 0 };
    rec.classList.add("draw");
    ST.create({
      trigger: rec,
      start: "top 85%",
      once: true,
      onEnter: () =>
        g
          .timeline({ delay: 0.4 })
          .to(o, {
            d: 360,
            duration: 1.2,
            ease: "power2.inOut",
            onUpdate: () => rec.style.setProperty("--d", o.d + "deg"),
          })
          .to(
            o,
            {
              e: 1,
              duration: 0.7,
              ease: "power3.out",
              onUpdate: () => rec.style.setProperty("--e", o.e),
            },
            "-=.5",
          ),
    });
  }
  const cards =
    d.querySelectorAll(
      ".pkm-g>li",
    ); /* 7 the package cards rise one after another */
  if (cards.length) {
    g.set(cards, { y: 24, autoAlpha: 0 });
    ST.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: (e) =>
        g.to(e, {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform",
        }),
    });
  }
  d.querySelectorAll(".wr-th").forEach((i) => {
    g.set(i, {
      filter: "grayscale(1)",
    }); /* 9 project thumbnails turn colour near the middle of the screen (they show on phones) */
    ST.create({
      trigger: i,
      start: "top 75%",
      end: "bottom 25%",
      onToggle: (s) =>
        g.to(i, {
          filter: s.isActive ? "grayscale(0)" : "grayscale(1)",
          duration: 0.6,
          overwrite: true,
        }),
    });
  });
  const ph = $(".wf-ph"); /* 10 the Bendata phone floats in front of the shot */
  if (ph)
    g.fromTo(
      ph,
      { y: 36 },
      {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: ".wf",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  const en = d.documentElement.lang === "en",
    ch = d.createElement("p"); /* 11 the header names the chapter you are in */
  const go = (n) =>
    g.to(ch, {
      autoAlpha: 0,
      y: -6,
      duration: 0.15,
      overwrite: true,
      onComplete: () => {
        ch.textContent = n;
        g.fromTo(ch, { y: 6 }, { autoAlpha: n ? 1 : 0, y: 0, duration: 0.25 });
      },
    });
  ch.className = "hd-ch lbl";
  ch.setAttribute("aria-hidden", "true");
  $(".hd .logo").after(ch);
  [
    [".hero", ""],
    ["#lavori", en ? "Work" : "Lavori"],
    [".pkm", en ? "Packages" : "Pacchetti"],
    [".abm", en ? "About" : "Chi sono"],
    [".ct3", en ? "Contact" : "Contatti"],
  ].forEach(
    ([q, n]) =>
      $(q) &&
      ST.create({
        trigger: q,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: () => go(n),
        onEnterBack: () => go(n),
      }),
  ); /* enter, not toggle: a jump to the bottom still ends on Contatti */
  const ap = $(".abm-ph"); /* 13 the About portrait opens as a circle */
  if (ap)
    g.fromTo(
      ap,
      { clipPath: "circle(0% at 50% 50%)", scale: 1.2 },
      {
        clipPath: "circle(50% at 50% 50%)",
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ap,
          start: "top 90%",
          end: "top 45%",
          scrub: true,
        },
      },
    );
  if (wide && scrollY < 60) {
    const c =
      d.createElement(
        "p",
      ); /* 15 scroll cue, bottom centre, gone after the first scroll (desktop) */
    c.className = "cue lbl";
    c.setAttribute("aria-hidden", "true");
    c.innerHTML = `<i></i>${en ? "Scroll" : "Scorri"}`;
    d.body.append(c);
    g.fromTo(
      c.firstChild,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: "power2.inOut",
        transformOrigin: "left",
      },
    );
    ST.create({
      start: 60,
      once: true,
      onEnter: () =>
        g.to(c, {
          autoAlpha: 0,
          y: 10,
          duration: 0.4,
          onComplete: () => c.remove(),
        }),
    });
  }
  ST.refresh();
});

/* easter eggs, the five for launch: fast-scroll note, copy-email note, tab away, "Sei qui", stamp on double click. Static, no storage, no network. */
(() => {
  const d = document,
    html = d.documentElement,
    it = html.lang === "it",
    T = (a, b) => (it ? a : b);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    g = window.gsap,
    fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const el = (t, c, h) => {
    const e = d.createElement(t);
    if (c) e.className = c;
    if (h) e.innerHTML = h;
    return e;
  };
  let px = -1e4,
    py = -1e4;

  /* ---- 1. margin slip: where the notes appear (bottom-right corner, never on the pointer) ---- */
  const L = it
    ? {
        fast: [
          "Ehi, piano! Hai appena saltato mezza pagina.",
          "Non è una gara: le cose belle stanno in mezzo.",
          "Frena, turbo. Ci ho messo un sacco a farle, quelle sezioni.",
        ],
        copy: ["Copiato! Ti rispondo entro 2-3 giorni lavorativi."],
      }
    : {
        fast: [
          "Whoa, easy! You just skipped half the page.",
          "It is not a race: the good stuff is in the middle.",
          "Brake, turbo. Those sections took me a while.",
        ],
        copy: ["Copied! I will reply within 2-3 working days."],
      };
  const seen = {};
  let slip,
    slipT,
    lastNote = 0;
  const nudge = (k, force) => {
    const n = (seen[k] = (seen[k] || 0) + 1);
    if (
      !force &&
      (n > (k === "fast" ? 3 : 1) || Date.now() - lastNote < 8000 || d.hidden)
    )
      return;
    lastNote = Date.now();
    slip?.remove();
    clearTimeout(slipT);
    slip = d.body.appendChild(
      el(
        "p",
        "egg-n",
        `<b aria-hidden="true">☾ ${T("Nota", "Note")}</b><span>${L[k][(n - 1) % L[k].length]}</span><i aria-hidden="true"></i>`,
      ),
    );
    slip.setAttribute("role", "status");
    if (g && !calm) {
      g.from(slip, { x: 28, opacity: 0, duration: 0.35, ease: "power3.out" });
      g.fromTo(
        slip.lastChild,
        { scaleX: 1 },
        { scaleX: 0, duration: 4.4, ease: "none" },
      );
    }
    slipT = setTimeout(() => {
      const o = slip;
      g && !calm
        ? g.to(o, {
            x: 16,
            opacity: 0,
            duration: 0.3,
            onComplete: () => o.remove(),
          })
        : o.remove();
    }, 4400);
  };
  let hist = [],
    act = 0;
  const mark = () => (act = Date.now());
  ["click", "keydown", "pointerdown"].forEach((n) =>
    addEventListener(n, mark, { capture: true, passive: true }),
  );
  addEventListener("pointermove", (e) => e.buttons && mark(), {
    capture: true,
    passive: true,
  }); /* dragging the scrollbar is deliberate */
  addEventListener(
    "scroll",
    () => {
      const t = Date.now();
      hist.push([t, scrollY]);
      hist = hist.filter(
        (a) => t - a[0] < 600,
      ); /* fast scroll: over two screens in 600 ms, not from a click or key */
      if (t - act > 1500 && Math.abs(scrollY - hist[0][1]) > innerHeight * 2) {
        nudge("fast");
        hist = [];
      }
    },
    { passive: true },
  );
  d.addEventListener("copy", () => {
    if (/@/.test(String(getSelection()))) nudge("copy");
  });

  /* ---- 2. tab away: title and icon turn into a red crescent ---- */
  const t0 = d.title,
    ic = d.querySelector("link[rel~=icon]"),
    i0 = ic?.href;
  const moon =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M20 3a13 13 0 1 0 9 22A11 11 0 0 1 20 3z" fill="#B30000"/></svg>',
    );
  let bk;
  const away = (on) => {
    clearTimeout(bk);
    if (on) {
      d.title = "☾ " + T("Torna presto…", "Come back soon…");
      if (ic) ic.href = moon;
    } else {
      d.title = T("Bentornato ☾", "Welcome back ☾");
      bk = setTimeout(() => {
        d.title = t0;
        if (ic) ic.href = i0;
      }, 2200);
      if (ic) ic.href = i0;
    }
  };
  d.addEventListener("visibilitychange", () => away(d.hidden));

  /* ---- 3. "Sei qui": rest the pointer anywhere (hand tremor allowed) and the map marks the spot ---- */
  let pin,
    still,
    ax = 0,
    ay = 0;
  const live =
    "a,button,input,textarea,select,summary,dialog,[data-cursor]"; /* no pin over the drag strip or other cursor zones */
  const drop = () => {
    if (!pin) return;
    const p = pin;
    pin = null;
    g && !calm
      ? g.to(p, { opacity: 0, duration: 0.2, onComplete: () => p.remove() })
      : p.remove();
  };
  const arm = () => {
    clearTimeout(still);
    still = setTimeout(() => {
      const h = html.scrollHeight - innerHeight,
        q = h > 0 ? Math.round((scrollY / h) * 100) : 0;
      pin = d.body.appendChild(
        el(
          "div",
          "egg-pin",
          `<svg viewBox="0 0 24 24"><path d="M12 3 22 20H2z"/><circle cx="12" cy="14" r="1.2"/></svg><span>${T("Sei qui", "You are here")} · ${T("quota", "altitude")} ${q}%</span>`,
        ),
      );
      pin.setAttribute("aria-hidden", "true");
      const pw = pin.offsetWidth,
        ph =
          pin.offsetHeight; /* stays on screen: flips left near the right edge */
      pin.style.transform = `translate(${ax + 28 + pw > innerWidth - 12 ? ax - 28 - pw : ax + 28}px,${Math.max(8, Math.min(innerHeight - ph - 8, ay - 12))}px)`;
      g && !calm && g.from(pin, { opacity: 0, scale: 0.8, duration: 0.25 });
    }, 2000);
  };
  fine &&
    addEventListener(
      "pointermove",
      (e) => {
        px = e.clientX;
        py = e.clientY;
        if (Math.hypot(px - ax, py - ay) < 12) return;
        ax = px;
        ay = py;
        drop();
        clearTimeout(still);
        if (!e.target.closest(live) && !d.querySelector("dialog[open]")) arm();
      },
      { passive: true },
    );
  addEventListener("scroll", drop, { passive: true });

  /* ---- 4. stamp: double click (or double tap) an empty spot and a crescent rubber stamp lands there ---- */
  const txt = T(
    "MALAKA GONAWALA · SVILUPPATORE FRONT-END · ",
    "MALAKA GONAWALA · FRONT-END DEVELOPER · ",
  );
  let stamps = 0,
    lc = [0, 0, 0];
  /* a double click on words selects them; only an empty spot gets a stamp */
  const onText = (x, y) => {
    const r = d.caretRangeFromPoint?.(x, y),
      n = r?.startContainer;
    if (!n || n.nodeType !== 3 || !n.data.trim()) return false;
    const g = d.createRange();
    g.selectNodeContents(n);
    return [...g.getClientRects()].some(
      (b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom,
    );
  };
  const stamp = (x, y) => {
    if (!d.getElementById("egg-rough"))
      d.body.insertAdjacentHTML(
        "beforeend",
        '<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="egg-rough"><feTurbulence baseFrequency=".05" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>',
      );
    const n = ++stamps;
    const s = d.body.appendChild(
      el(
        "div",
        "egg-stamp",
        `<svg viewBox="0 0 200 200" width="190" height="190"><defs><path id="sp${n}" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0"/></defs><g filter="url(#egg-rough)" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="94" stroke-width="5"/><circle cx="100" cy="100" r="58" stroke-width="2"/><path d="M110 70a30 30 0 1 0 12 50 25 25 0 0 1-12-50z" fill="currentColor" stroke="none"/><text fill="currentColor" stroke="none" font-family="JetBrains Mono,monospace" font-weight="600" font-size="13" letter-spacing="2"><textPath href="#sp${n}" startOffset="0">${txt}</textPath></text></g></svg>`,
      ),
    );
    s.setAttribute("aria-hidden", "true");
    s.style.left = x - 95 + "px";
    s.style.top = y - 95 + "px";
    s.style.rotate = Math.random() * 32 - 16 + "deg";
    if (g && !calm)
      g.timeline({ onComplete: () => s.remove() })
        .fromTo(
          s,
          { scale: 1.7, opacity: 0 },
          { scale: 1, opacity: 0.92, duration: 0.18, ease: "power3.in" },
        )
        .to(s, { opacity: 0, duration: 0.8, delay: 2.4 });
    else {
      s.style.opacity = 0.92;
      setTimeout(() => s.remove(), 2500);
    }
  };
  d.addEventListener("click", (e) => {
    if (e.target.closest(live + ",.seal,.ab-p")) {
      lc = [0, 0, 0];
      return;
    }
    const t = Date.now();
    if (
      t - lc[0] < 400 &&
      !onText(e.clientX, e.clientY) &&
      Math.hypot(e.clientX - lc[1], e.clientY - lc[2]) < 40
    ) {
      lc = [0, 0, 0];
      getSelection().removeAllRanges();
      stamp(e.clientX, e.clientY);
    } else lc = [t, e.clientX, e.clientY];
  });
})();

/* the language switch remembers the choice, so the first-visit language redirect (src/worker.js) never overrides it */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[lang]");
  if (a)
    document.cookie = `mg-lang=${a.lang}; path=/; max-age=31536000; samesite=lax; secure`;
});
