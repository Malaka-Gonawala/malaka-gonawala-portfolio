# Malaka Gonawala - Portfolio

This is the repository for [malakagonawala.dev](https://malakagonawala.dev), my personal portfolio.

## Stack

- React + Vite. Every page is rendered to static HTML at build time, in Italian (`/`) and English (`/en/`). No React runs in the browser.
- Tailwind CSS v4 (theme tokens), GSAP + ScrollTrigger, Lenis.
- Hosted on Cloudflare (Workers static assets) at malakagonawala.dev.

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

Cloudflare Workers Builds builds and deploys on every push to `main` (build command `npm run build`, deploy command `npx wrangler deploy`). `wrangler.jsonc` serves `dist/` as static assets: clean URLs (`/chi-sono` serves `chi-sono.html`), and a missing page gets the nearest `404.html` with status 404. Security and cache headers are in `public/_headers`. `src/worker.js` answers only `/api/contact`: it emails each contact message to the `MAIL_TO` secret (a verified Email Routing destination) through the `send_email` binding. Test locally with `npm run build` then `npx wrangler dev`.

## Ownership

All code, designs, copy and other original material in this repository belong to me, Malaka Gonawala. A separate licence file covers the exact terms. Third-party fonts, icons and components stay under their own licences.

## Contact

The contact details will be on the site once it launches.
