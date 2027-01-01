/* The browser bundle: styles, GSAP + ScrollTrigger + Lenis, then the site behaviour (site.js reads them as globals). */
import "../styles/index.css";
import "./globals.js";
import "./site.js";
/* the AI assistant loads once the page is idle (its own chunk), and not at all when it is switched off in Settings */
if (!document.documentElement.classList.contains("noai"))
  (window.requestIdleCallback || setTimeout)(() => import("./assistant.js"), {
    timeout: 3000,
  });
