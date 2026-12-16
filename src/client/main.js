/* The browser bundle: styles, GSAP + ScrollTrigger + Lenis, then the site behaviour (site.js reads them as globals). */
import "../styles/index.css";
import "./globals.js";
import "./site.js";

/* First-party visit count: one beacon per page view (page transitions are full loads), no cookie, nothing kept on the device.
   Not sent while prerendered or opened hidden. Only the referrer's host leaves the page, and only from another site. */
if (!document.prerendering && document.visibilityState === "visible") {
  const r = document.referrer && new URL(document.referrer).host;
  navigator.sendBeacon(
    "/api/hit",
    JSON.stringify({
      p: location.pathname,
      l: document.documentElement.lang,
      r: r === location.host ? "" : r,
    }),
  );
}
