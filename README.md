# Malaka Gonawala - Portfolio

This is the repository for [malakagonawala.dev](https://malakagonawala.dev), my personal portfolio.

## Stack

- React + Vite. Every page is rendered to static HTML at build time, in Italian (`/`) and English (`/en/`). No React runs in the browser.
- Tailwind CSS v4 (theme tokens), GSAP + ScrollTrigger, Lenis.
- Hosted on GitHub Pages at malakagonawala.dev.

## Working on it

```
npm install
npm run build      # writes dist/: one HTML file per page, sitemap.xml, robots.txt
npm run preview    # serves dist/ at http://localhost:4173
npm run lint
node tests/check.cjs   # full check suite against the preview (axe, overflow, links, keyboard, contact chat)
```

- Pages: `src/pages/it/` and `src/pages/en/`. URLs, titles and descriptions: `src/routes.js`.
- Header, menu, footer, head tags and the welcome loader: `src/components/Layout.jsx`.
- Styles: `src/styles/site.css`. Behaviour (cursor, transitions, chat, easter eggs): `src/client/site.js`.
- Images, fonts and the CV PDFs: `public/`. The old site is kept in `archive/old-site/`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. Pages must be set to deploy from GitHub Actions (Settings > Pages > Source).

## Ownership

All code, designs, copy and other original material in this repository belong to me, Malaka Gonawala. A separate licence file covers the exact terms. Third-party fonts, icons and components stay under their own licences.

## Contact

The contact details will be on the site once it launches.
