// /v1 (the archived old site) check: crawl every page from /v1/, resolve each local link against the page URL and
// expect 200, and at 390 and 1280 look for sideways scroll, broken images and text running past the screen edge.
// Serve dist/ first (npx wrangler@4 dev --port 4173). Also run at the end of tests/check.cjs.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:4173';
(async () => {
  const b = await chromium.launch(), fails = [], seen = new Set(), queue = ['/v1/'], status = {};
  const ok = async u => status[u] ??= (await fetch(BASE + u)).status;
  const p = await b.newPage();
  while (queue.length) {
    const pg = queue.shift();
    if (seen.has(pg)) continue;
    seen.add(pg);
    await p.goto(BASE + pg);
    const refs = await p.evaluate(() => [...document.querySelectorAll('a[href],link[href],img[src],script[src],source[srcset]')].map(e => e.getAttribute('href') || e.getAttribute('src') || e.getAttribute('srcset').split(/[ ,]/)[0]).map(h => new URL(h, location.href)).filter(u => u.origin === location.origin).map(u => u.pathname));
    for (const u of new Set(refs)) {
      if ((await ok(u)) !== 200) fails.push(`${pg}: dead link ${u} (${status[u]})`);
      else if (u.startsWith('/v1/') && /\/$|\.html$/.test(u)) queue.push(u);
    }
  }
  for (const w of [390, 1280]) {
    await p.setViewportSize({ width: w, height: 844 });
    for (const pg of seen) {
      await p.goto(BASE + pg); await p.waitForTimeout(3500); /* the logo spells the name out on load */
      const r = await p.evaluate(() => ({
        over: document.documentElement.scrollWidth - innerWidth,
        broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.getAttribute('src')),
        cut: (() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), g = document.createRange(); let n = 0; while (w.nextNode()) { const t = w.currentNode; if (!t.textContent.trim() || t.parentElement.closest('[aria-hidden=true],[hidden]')) continue; g.selectNodeContents(t); if ([...g.getClientRects()].some(r => r.width && (r.left < -1 || r.right > innerWidth + 1))) n++ } return n })(),
      }));
      if (r.over > 0) fails.push(`${pg} ${w}: sideways scroll ${r.over}px`);
      if (r.broken.length) fails.push(`${pg} ${w}: broken images ${r.broken}`);
      if (r.cut) fails.push(`${pg} ${w}: ${r.cut} text runs cut at the screen edge`);
    }
  }
  await b.close();
  console.log(`v1: ${seen.size} pages, ${Object.keys(status).length} local links, ${fails.length} failures`);
  fails.forEach(f => console.log(' - ' + f));
  process.exitCode = fails.length ? 1 : 0;
})();
