// Project pages: smooth scroll and the compact header (no intro, no typing).
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lenis =
  !calm && window.Lenis
    ? new Lenis({ duration: 2, anchors: { offset: -130 } })
    : null;
if (lenis)
  requestAnimationFrame(function raf(t) {
    lenis.raf(t);
    requestAnimationFrame(raf);
  });
const header = document.querySelector("header");
addEventListener("scroll", () =>
  header.classList.toggle("header-onscroll", scrollY > 50),
);
