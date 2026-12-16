/* v1 project pages (/v1/<slug>/) in the old site's look, from the approved copy in src/content/projects.js (EN). */
import { PROJECTS } from "../src/content/projects.js";

const V1 = ["forvalue", "fortheroot", "holo-service", "shitos-barber"];
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const out = (href, text, cls = "card__button secondary") =>
  `<a href="${esc(href)}" class="${cls}" target="_blank" rel="noopener">${esc(text)}</a>`;
const nav = ["Home", "About", "Skills", "Projects", "Contact"]
  .map(
    (id) =>
      `<li><a href="../#${id}" class="nav-link">${id === "About" ? "About Me" : id}</a><span class="underline"></span></li>`,
  )
  .join("");

export const v1Pages = () =>
  PROJECTS.filter((p) => V1.includes(p.slug)).map((p) => {
    const c = p.en;
    const fact = (h, body) => (body ? `<h3>${h}</h3><p>${body}</p>` : "");
    const shots = p.shots
      .map(
        ([f, , en]) =>
          `<figure class="${f.includes("-p") ? "shot-p" : "shot-d"}"><img src="/img/${f}.webp" alt="${esc(en)}" loading="lazy" /><figcaption>${esc(en)}</figcaption></figure>`,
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
        <div class="project-container shots">${shots}</div>
        ${c.chaps.map(([h, b]) => fact(esc(h), esc(b))).join("\n        ")}
        ${fact("Accessibility", c.a11y && esc(c.a11y))}
        ${fact("Stack", esc(c.stack))}
        ${p.credit ? fact("Credit", `${esc(c.credit)} ${out(p.credit[1], p.credit[0], "inline")}`) : ""}
        ${fact("Note", c.note && esc(c.note))}
        <div class="links">${out(p.live, "Live", "card__button primary")}${p.code ? out(p.code, "Github repo") + `<p>${esc(c.codeNote)}</p>` : ""}</div>
      </section>
    </main>
    <footer><p>© 2026 Malaka Gonawala</p></footer>
    <script src="../js/lenis.min.js" defer></script>
    <script src="../js/page.js" defer></script>
  </body>
</html>
`;
    return [`dist/v1/${p.slug}/index.html`, html];
  });
