/* npm run build: client bundle -> render every route to static HTML -> sitemap. Output in dist/. */
import { build } from "vite";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { v1Cards, v1Pages } from "./v1-pages.js";
import { adminPage } from "../src/admin-ui/page.js";

await build();
await build({
  build: {
    ssr: "src/render.jsx",
    outDir: ".ssr",
    emptyOutDir: true,
    manifest: false,
  },
});

const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const entry = manifest["src/client/main.js"];
const assets = {
  js: "/" + entry.file,
  css: (entry.css ?? []).map((f) => "/" + f),
  preload: (entry.imports ?? []).map((k) => "/" + manifest[k].file),
};
const { render } = await import("../.ssr/render.js");

const SITE = "https://malakagonawala.dev";
const urls = [];
for (const { path, html } of render(assets)) {
  /* GitHub Pages serves /chi-sono from chi-sono.html and /en/ from en/index.html, so no redirects */
  const file =
    "dist" + (path.endsWith("/") ? path + "index.html" : path + ".html");
  await mkdir(dirname(file), { recursive: true });
  /* React adds image preload hints; the approved pages load images in document order, so drop them */
  await writeFile(
    file,
    html
      .replace(/(\d) €/g, "$1\u00a0€") // a price never breaks across two lines
      .replace(/<link rel="preload"[^>]* as="image"[^>]*\/>/g, "")
      /* every WebP srcset gets an AVIF twin in a <picture>; browsers without AVIF keep the WebP */
      .replace(/<img [^>]*srcSet="([^"]+)"[^>]*>/g, (img, set) => {
        const sizes = / sizes="[^"]*"/.exec(img)?.[0] ?? "";
        return `<picture><source type="image/avif" srcset="${set.replaceAll(".webp", ".avif")}"${sizes}/>${img}</picture>`;
      }),
  );
  if (!path.endsWith("404")) urls.push(SITE + path);
}
/* /admin: not a route, not in the sitemap, linked from nowhere; the Worker serves it only through Cloudflare Access */
await writeFile("dist/admin.html", await adminPage(assets.css));
/* the commit this build came from (Workers Builds sets it): /admin waits for it after a save to say the site is updated */
await writeFile("dist/version.txt", process.env.WORKERS_CI_COMMIT_SHA || "dev");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
/* Release 2: the finished v1 site (v1/, a working copy of archive/old-site) at /v1/, kept out of search (noindex here and in _headers, not in the sitemap) */
await cp("v1", "dist/v1", { recursive: true });
await writeFile(
  "dist/v1/index.html",
  (await readFile("dist/v1/index.html", "utf8"))
    .replace("<head>", '<head>\n    <meta name="robots" content="noindex" />')
    .replace("<!-- v1 cards -->", v1Cards()),
);
for (const [file, html] of v1Pages()) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
/* the old site's way back (time machine) is built on its own, so today's pages carry nothing extra for it */
await build({
  base: "/v1/app/",
  publicDir: false,
  build: {
    outDir: "dist/v1/app",
    manifest: false,
    rollupOptions: {
      input: "src/client/v1.js",
      output: { entryFileNames: "[name].js", manualChunks: undefined },
    },
  },
});
await rm(".ssr", { recursive: true });
await rm("dist/.vite", { recursive: true });
console.log(`${urls.length + 2} pages written to dist/`);
