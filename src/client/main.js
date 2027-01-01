/* The browser bundle: styles, GSAP + ScrollTrigger + Lenis, then the site behaviour (site.js reads them as globals). */
import "../styles/index.css";
import "./globals.js";
import "./site.js";
/* the AI assistant loads once the page is idle (its own chunk), and not while it is switched off in Settings */
const html = document.documentElement,
  on = () => !html.classList.contains("noai"),
  load = () =>
    (window.requestIdleCallback || setTimeout)(() => import("./assistant.js"), {
      timeout: 3000,
    });
if (on()) load();
else
  new MutationObserver((_, o) => {
    if (on()) (o.disconnect(), load());
  }).observe(html, { attributeFilter: ["class"] });
