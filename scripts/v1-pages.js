/* v1 project pages (/v1/<slug>/) in the old site's look, in the launch home page's order.
   Copy is the approved EN copy word for word: src/content/projects.js, and Bendata from src/pages/en/work-bendata.jsx. */
import { PROJECTS, SIZE } from "../src/content/projects.js";

const BENDATA = {
  slug: "bendata",
  name: "Bendata",
  live: "https://officialbendata.com",
  shots: [
    ["bendata-p", "Home", 780, 1688],
    ["pp-p2", "Collection", 780, 1688],
    ["pp-p3", "Product", 780, 1688],
    ["pp-p4", "Drop", 780, 1688],
    ["pp-p5", "Cart", 780, 1688],
    ["pp-d1", "Home", 1280, 800],
    ["pp-d2", "Drop", 1280, 800],
    ["bendata-d", "Product", 1280, 800],
  ],
  en: {
    kick: "Client project",
    pitch:
      "A mobile-first redesign and rebuild of the Shopify store for Bendata, a premium streetwear brand from Milan, built for shoppers who buy limited clothing drops on their phones.",
    chaps: [
      [
        "Context",
        "Bendata sells hoodies, T-shirts, tracksuits and accessories online, released as limited drops.",
      ],
      [
        "The problem",
        "The store ran on a heavily customised Shopify theme that was hard to use on phones. Text was too small or unreadable (black on black), changing the size never worked so “Add to cart” always added the first size, two cookie banners stacked on top of each other, and pages were heavy.",
      ],
      [
        "My role",
        [
          "I planned and directed the whole project: I set the working rules, chose every design from preview options, approved each change before it went live and worked with the owner.",
          "The code, tests and documentation were written by an AI coding tool, Claude Code, under my direction.",
        ],
      ],
      [
        "What changed",
        [
          "Readable mobile layout: 16 px text, square buttons, a solid header, and a rebuilt menu, search, cart drawer and footer.",
          "Product page: the size bug fixed, a redesign with round size pills, a correct shipping table and a “notify me when back in stock” form.",
          "Collections: a SOLD OUT strip under each photo, dimmed sold-out photos and a “hide sold out” switch, plus filter and sort panels.",
          "Drop mode: a launch page with an email waitlist, in English and Italian.",
          "Light and dark mode, and the whole store in Italian on /it.",
          "Old scripts (jQuery, Slick, AOS) replaced with plain JavaScript and CSS sliders.",
        ],
      ],
      [
        "Results",
        [
          "Product page PageSpeed · mobile: 82, from 67",
          "LCP · product page on mobile: 4.4 s, from 8.6 s",
          "Home page images: 383 KB, from 610 KB",
          "Layout shift · collection pages: 0, from 0.5–0.69",
          "Lighthouse accessibility: 92–97",
        ],
      ],
    ],
    a11y: "16 px text, contrast fixes, 44 px tap targets, a visible keyboard focus ring and keyboard-friendly footer menus, checked with Lighthouse, contrast checks and keyboard tests. No full WCAG audit and no screen reader test yet.",
    scope:
      "Mobile was the paid, fully optimised scope. Desktop received selected functional updates and a few redesigned screens, and other desktop screens may still show layout issues.",
    stack:
      "Shopify Online Store 2.0 (Dawn), Liquid, HTML, CSS, JavaScript. Tools: Shopify CLI, GitHub, Claude Code, Playwright, Lighthouse.",
    liveNote: "(currently shows the drop page until the store opens)",
  },
};

/* the launch home page's work list order */
const ORDER = [
  "bendata",
  "forvalue",
  "fortheroot",
  "holo-service",
  "antigravity-bikes",
  "shitos-barber",
];
const all = [
  BENDATA,
  ...PROJECTS.map((p) => ({
    ...p,
    shots: p.shots.map(([f, , en]) => [f, en, ...SIZE[f]]),
  })),
];
const V1_PROJECTS = ORDER.map((s) => all.find((p) => p.slug === s));
/* card tags, taken from each project's approved Stack line */
const TAGS = {
  bendata: "Shopify, Liquid, HTML, CSS, JavaScript",
  forvalue: "HTML, CSS, JavaScript",
  fortheroot: "HTML, CSS, JavaScript",
  "holo-service": "HTML, CSS, JavaScript, FormSubmit",
  "antigravity-bikes": "React, Vite, Lucide, CSS3",
  "shitos-barber": "HTML, CSS, JavaScript, Leaflet",
};

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const out = (href, text, cls = "card__button secondary") =>
  `<a href="${esc(href)}" class="${cls}" target="_blank" rel="noopener">${esc(text)}</a>`;
/* a paragraph is a string, or an array of strings and [href, text] links (projects.js) */
const para = (v) =>
  typeof v === "string"
    ? esc(v)
    : v
        .map((x) => (typeof x === "string" ? esc(x) : out(...x, "inline")))
        .join("");
/* a chapter body is one paragraph, or (Bendata) a list of paragraphs */
const body = (b) =>
  Array.isArray(b) && b.every((x) => typeof x === "string")
    ? b.map((x) => `<p>${esc(x)}</p>`).join("")
    : `<p>${para(b)}</p>`;
const fact = (h, b) => (b ? `<h3>${h}</h3>${b}` : "");
const nav = [
  ["Home", "Home"],
  ["About", "About Me"],
  ["Skills", "Skills"],
  ["Projects", "Projects"],
  ["Contact", "Contact"],
]
  .map(
    ([id, t]) =>
      `<li><a href="../#${id}" class="nav-link">${t}</a><span class="underline"></span></li>`,
  )
  .join("");

export const v1Pages = () =>
  V1_PROJECTS.map((p) => {
    const c = p.en;
    const shots = p.shots
      .map(
        ([f, cap, w, h]) =>
          `<figure><img src="/img/${f}.webp" alt="${esc(cap)}" width="${w}" height="${h}" loading="lazy" /><figcaption>${esc(cap)}</figcaption></figure>`,
      )
      .join("");
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>${esc(p.name)} · Malaka Gonawala</title>
    <meta name="description" content="${esc(c.pitch)}" />
    <link rel="icon" href="../public/img/favicon.png" type="image/png" />
    <link rel="stylesheet" href="../css/style.css" />
    <link rel="stylesheet" href="../css/preload.css" />
  </head>
  <body>
    <div class="orb-container orb-1"></div>
    <div class="orb-container orb-2"></div>
    <div class="orb-container orb-3"></div>
    <header class="header-intro">
      <p class="logo resize"><a href="../">M<span class="title-rest">alaka</span>G<span class="title-rest">onawala</span></a></p>
      <nav><ul class="nav-ul ul-appear">${nav}</ul></nav>
    </header>
    <main>
      <section class="project-page">
        <a href="../#Projects" class="back">← All projects</a>
        <p class="kick">${esc(c.kick)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="pitch">${esc(c.pitch)}</p>
        <div class="shots">${shots}</div>
        ${c.chaps.map(([h, b]) => fact(esc(h), body(b))).join("\n        ")}
        ${fact("Accessibility", c.a11y && body(c.a11y))}
        ${fact("Stack", body(c.stack))}
        ${p.credit ? fact("Credit", `<p>${esc(c.credit)} ${out(p.credit[1], p.credit[0], "inline")}</p>`) : ""}
        ${fact("Scope", c.scope && body(c.scope))}
        ${fact("Note", c.note && body(c.note))}
        <div class="links">${out(p.live, "Live", "card__button primary")}${p.code ? out(p.code, "Github repo") : ""}${c.liveNote || (p.code && c.codeNote) ? `<p>${esc(c.liveNote || c.codeNote)}</p>` : ""}</div>
      </section>
    </main>
    <footer><p>© 2026 Malaka Gonawala</p></footer>
    <script src="../js/lenis.min.js" defer></script>
    <script src="../js/page.js" defer></script>
    <script type="module" src="/v1/app/v1.js"></script>
  </body>
</html>
`;
    return [`dist/v1/${p.slug}/index.html`, html];
  });

/* the project cards on /v1/ (replace <!-- v1 cards --> in v1/index.html) */
export const v1Cards = () =>
  V1_PROJECTS.map((p) => {
    const cover = p.shots.find(([, , w]) => w > 1000)[0];
    return `<div class="project-card card">
            <img src="/img/${cover}-640.webp" alt="" width="640" height="400" loading="lazy" class="card__image" />
            <div class="card__content">
              <p class="card__title">${esc(p.name)}</p>
              <p class="card__description">Tags: ${TAGS[p.slug]}<br />${esc(p.en.pitch)}</p>
              <a href="${p.slug}/" class="card__button primary">Details</a>${out(p.live, "Live")}${p.code ? out(p.code, "Github repo") : ""}
            </div>
          </div>`;
  }).join("\n          ");
