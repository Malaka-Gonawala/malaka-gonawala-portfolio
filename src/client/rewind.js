/* Time machine slider (Malaka 12-29: SL1 nudge, KN1 Moon knob, CU1 Clock cursor; lab v5, plan/release2/rewind-slider). The old site is always left of the line, today's right of it.
   The page you are on stays underneath; the other one is a real page in a sandboxed iframe where no script can run: no loader, transition, chat or visit count. */
import gsap from "gsap";
import css from "./rewind.css?inline";
import { date, leave, left, old, settings, today } from "./time.js";

const d = document,
  D1 = "19.03.2026",
  calm =
    settings().rm || matchMedia("(prefers-reduced-motion: reduce)").matches,
  T =
    d.documentElement.lang === "it"
      ? {
          h: "Confronta il vecchio sito con quello di oggi",
          old: "Sito del 19 marzo 2026",
          now: "Sito di oggi",
          x: "Chiudi e resta qui",
        }
      : {
          h: "Compare the old site with today's",
          old: "Site from 19 March 2026",
          now: "Today's site",
          x: "Close and stay here",
        };

const theme = () => {
  try {
    return localStorage.getItem("mg-theme");
  } catch {} // storage blocked
};

/* the other site, ready to be seen at the spot where the visitor will land */
const load = async (f) => {
  const was = left(),
    pic = old && was.w === innerWidth && was.h;
  f.sandbox = "allow-same-origin";
  if (pic) f.srcdoc = pic;
  else f.src = old ? today() : "/v1/";
  let F;
  do {
    if (!f.isConnected) return; // given up: the 3 seconds are over
    await new Promise((r) => setTimeout(r, 30));
    F = f.contentDocument;
  } while (
    !F?.body ||
    F.URL === "about:blank" ||
    F.readyState === "loading" ||
    [...F.querySelectorAll("link[rel=stylesheet]")].some((l) => !l.sheet)
  );
  if (!F.querySelector(".logo")) throw 0; // an error page
  const H = F.documentElement;
  F.querySelectorAll("noscript").forEach((e) => e.remove());
  // fixed parts on their own layer: without it Chrome never paints what was clipped away at first (the header buttons)
  F.head.append(
    Object.assign(F.createElement("style"), {
      textContent:
        "*{transition:none!important}header,.sb,.cue{will-change:transform}",
    }),
  );
  if (!old) {
    H.classList.add("tm");
    // the line that types itself, as it stands on arrival: its cursor gives it its height
    F.querySelector(".rotate").innerHTML = calm
      ? "A Front-End Developer."
      : '<span class="cursor"></span>';
  } else if (!pic) {
    // what the head script of today's site does with the visitor's settings
    const S = settings();
    for (const k in S) if (S[k]) H.classList.add(k);
    H.style.setProperty("--z", ["", "1.125", "1.25"][S.z || 0]);
    H.dataset.bg = "contour";
    H.dataset.theme =
      theme() ||
      (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  }
  await F.fonts.ready;
  if (old) f.contentWindow.scrollTo({ top: was.y || 0, behavior: "instant" });
};

export async function open(late) {
  const st = d.createElement("dialog"),
    s = old ? -1 : 1; // the way the line travels
  st.className = "rw";
  st.ariaLabel = T.h;
  st.innerHTML = `<style>${css}</style><div class="rw-dk"></div><iframe inert aria-hidden="true" tabindex="-1" title=""></iframe><span class="rw-ch" aria-hidden="true">${D1}</span><span class="rw-ch rw-now" aria-hidden="true">${date}</span><div class="rw-ln"></div><button type="button" class="rw-hd" role="slider" aria-label="${T.h}" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 34 24" width="34" height="24" aria-hidden="true"><path d="M10 6 4 12l6 6M24 6l6 6-6 6"/></svg></button><svg class="rw-ck" viewBox="-60 -60 120 120" width="120" height="120" aria-hidden="true"><circle class="hal" r="41"/><circle class="trk" r="41"/><path/><circle class="bead" r="5.5"/></svg><span class="rw-ch rw-tag" aria-hidden="true">${old ? date : D1}</span><button type="button" class="rw-x" aria-label="${T.x}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
  const [dark, frame, cL, cR, line, h, clock, tag, xb] = [...st.children].slice(
    1,
  );
  st.dataset.cursor = "out"; // the site's own cursor shows an x while a click means never mind
  d.body.append(st);
  try {
    await Promise.race([load(frame), late]);
  } catch (e) {
    st.remove();
    throw e;
  }

  let W = st.clientWidth,
    used = false, // the handle was grabbed: the dark lifts, both dates and the × show
    done = false, // sliding off an edge
    drag = null,
    tl;
  const P = { x: old ? W + 40 : -40, dim: 0 },
    narrow = W < 768,
    rest = narrow ? 64 : 128,
    nudge = narrow ? 0.1 : 0.05,
    y0 = scrollY,
    arc = clock.querySelector("path"),
    bead = clock.querySelector(".bead"),
    ring = (on) => d.documentElement.classList.toggle("rw-on", on);
  const render = () => {
    const { x } = P,
      H = st.clientHeight;
    frame.style.clipPath = old
      ? `inset(0 0 0 ${Math.max(0, x)}px)`
      : `inset(0 calc(100% - ${Math.max(0, x)}px) 0 0)`;
    line.style.transform = `translateX(${x - 1.5}px)`;
    h.style.transform = `translate(${x - 28}px,${H / 2 - 28}px)`;
    dark.style.opacity = P.dim;
    cL.style.opacity = +(used && x > 150);
    cR.style.opacity = +(used && x < W - 210);
    /* the ring winds back like a clock on the way to the old site, forward on the way to today */
    const p = Math.max(0.001, Math.min(0.999, old ? 1 - x / W : x / W)),
      a = p * 2 * Math.PI,
      bx = -s * 41 * Math.sin(a),
      by = -41 * Math.cos(a);
    clock.style.transform = `translate(${x - 64}px,${H / 2 - 60}px)`;
    arc.setAttribute("d", `M0-41A41 41 0 ${+(p > 0.5)} ${+old} ${bx} ${by}`);
    bead.setAttribute("cx", bx);
    bead.setAttribute("cy", by);
    tag.style.opacity = used ? 0 : P.dim / 0.68;
    tag.style.transform = `translate(${old ? x - 60 - tag.offsetWidth : x + 60}px,${H / 2 - 16}px)`;
    xb.style.visibility = used ? "" : "hidden";
    h.setAttribute(
      "aria-valuenow",
      Math.round((Math.min(W, Math.max(0, x)) / W) * 100),
    );
    h.setAttribute("aria-valuetext", x > W / 2 ? T.old : T.now);
  };
  const to = (v) => ({ ...v, onUpdate: render });
  /* slide off an edge: 1 = the old site fills the screen, 0 = today's */
  const land = (toOld) => {
    if (done) return;
    done = true;
    drag = null;
    tl.kill();
    gsap.killTweensOf(P);
    const x = toOld ? W + 40 : -40;
    tl = gsap.to(
      P,
      to({
        x,
        dim: 0,
        duration: calm ? 0.01 : 0.12 + 0.4 * Math.min(1, Math.abs(x - P.x) / W),
        ease: "power2.out",
        onComplete: () => (toOld === old ? st.close() : leave(true)),
      }),
    );
  };
  const grab = () => {
    tl.kill();
    used = true;
    delete st.dataset.cursor;
    render();
    gsap.to(P, to({ dim: 0, duration: 0.25, overwrite: true }));
  };
  const move = (x) => {
    P.x = Math.max(0, Math.min(W, x));
    render();
    if (P.x >= W - 6) land(true);
    else if (P.x <= 6) land(false);
  };

  /* mouse only: over the knob the cursor becomes the clock ring around it */
  if (!calm && !settings().nocur) {
    h.addEventListener("pointerenter", (e) => ring(e.pointerType === "mouse"));
    h.addEventListener("pointerleave", () => ring(false));
  }
  h.addEventListener("pointerdown", (e) => {
    if (done || e.button) return;
    h.setPointerCapture(e.pointerId);
    drag = { off: e.clientX - P.x, from: e.clientX, moved: false };
    grab();
  });
  h.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.from) > 4) drag.moved = true;
    if (drag.moved) move(e.clientX - drag.off);
  });
  h.addEventListener("pointerup", () => {
    if (!drag) return;
    const { moved } = drag;
    drag = null;
    if (!moved)
      land(!old); // a tap on the handle goes all the way, for people who can't drag
    else if (P.x > W * 0.88) land(true);
    else if (P.x < W * 0.12) land(false);
  });
  h.addEventListener("pointercancel", () => (drag = null));
  h.addEventListener("click", (e) => e.detail || land(!old)); // screen readers
  st.addEventListener("keydown", (e) => {
    const k = e.key,
      a = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[k],
      on = e.target === h;
    if (/^(Arrow|Page|Home|End)/.test(k) || (on && /^(Enter| )$/.test(k)))
      e.preventDefault(); // nothing scrolls behind
    if (!on || done) return;
    if (a) {
      grab();
      move(P.x + a * W * 0.05);
    } else if (k === "Home") land(false);
    else if (k === "End") land(true);
    else if (k === "Enter" || k === " ") land(!old);
  });
  /* while the page is dark a click anywhere else means never mind; after the first drag only × and Esc do */
  st.addEventListener("pointerdown", (e) => {
    if (!used && !h.contains(e.target) && performance.now() - born > 600)
      land(old);
  });
  st.addEventListener("mousedown", (e) => e.preventDefault()); // the handle keeps the focus, so the keys keep working
  xb.addEventListener("click", () => land(old));
  st.addEventListener("cancel", (e) => {
    e.preventDefault();
    land(old);
  });
  /* neither page scrolls (Lenis listens on window, so it never hears these) */
  for (const t of ["wheel", "touchmove"])
    st.addEventListener(
      t,
      (e) => {
        e.preventDefault();
        e.stopPropagation();
      },
      { passive: false },
    );
  const stay = () => scrollTo({ top: y0, behavior: "instant" }),
    size = () => {
      const w = st.clientWidth;
      P.x *= w / W;
      W = w;
      render();
    },
    off = () => {
      tl.kill();
      gsap.killTweensOf(P);
      removeEventListener("scroll", stay);
      removeEventListener("resize", size);
      removeEventListener("pagehide", off);
      ring(false);
      st.remove();
    };
  addEventListener("scroll", stay);
  addEventListener("resize", size);
  addEventListener("pagehide", off); // the Back button finds the page without the slider
  st.addEventListener("close", off);

  const born = performance.now(); // the rest of a double click is not a "never mind"
  st.showModal();
  h.focus({ preventScroll: true });
  const x0 = old ? W - rest : rest;
  tl = gsap.timeline();
  if (calm) {
    P.x = x0;
    tl.to(P, to({ dim: 0.68, duration: 0.3, ease: "none" }));
  } else
    tl.to(P, to({ dim: 0.68, duration: 0.4, ease: "power1.inOut" }), 0)
      .to(P, to({ x: x0, duration: 0.55, ease: "power3.out" }), 0.1)
      .to(
        P,
        to({ x: x0 + s * nudge * W, duration: 0.5, ease: "power2.out" }),
        0.75,
      )
      .to(P, to({ x: x0, duration: 0.45, ease: "power2.inOut" }))
      .to(
        P,
        to({ x: x0 + (s * nudge * W) / 2, duration: 0.35, ease: "power2.out" }),
      )
      .to(P, to({ x: x0, duration: 0.4, ease: "power2.inOut" }));
  render();
}
