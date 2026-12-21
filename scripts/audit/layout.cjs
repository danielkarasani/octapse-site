// Part of the site audit (scripts/audit/README.md). Run against a served build:
//   npm run build && npx serve -l 4331 dist   (any static server), then node scripts/audit/layout.cjs
// Needs Playwright with Chromium; not part of npm run build and adds no dependency to package.json.
// Reflow at 320 px and text at 200 % (WCAG 1.4.10, 1.4.4); a visible focus ring at every Tab stop (2.4.7).
const { chromium } = require('playwright');
const B = process.env.B || 'http://localhost:4331';
const pages = ['', '/features', '/demo', '/download', '/migrate', '/roadmap', '/guides', '/support', '/privacy', '/legal', '/whats-new', '/contribute'];
(async () => {
  const b = await chromium.launch(); const out = [];
  // 1.4.10 reflow at 320 px, and 1.4.4 text at 200 % in a 640 px window
  for (const l of ['', '/de', '/sq', '/zh', '/fr', '/ja', '/ru', '/bar-it']) for (const pg of pages) for (const [w, zoom] of [[320, 1], [640, 2]]) for (const mode of ['simple', 'expert']) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    await p.goto(B + ((l + pg) || '/'));
    const r = await p.evaluate(([z, m]) => {
      document.documentElement.dataset.mode = m;
      if (z > 1) document.documentElement.style.fontSize = z * 100 + '%';
      const W = document.documentElement.clientWidth; const wide = [];
      document.querySelectorAll('body *').forEach((e) => { const rc = e.getBoundingClientRect(); if (rc.width && rc.right > W + 1 && e.offsetParent && !e.closest('[aria-hidden="true"],svg,pre,.table-scroll,[data-scroll]')) wide.push(e.tagName.toLowerCase() + '.' + [...e.classList].join('.') + ' ' + Math.round(rc.right)); });
      return { sw: document.documentElement.scrollWidth, W, wide: wide.slice(0, 3) };
    }, [zoom, mode]);
    if (r.sw > r.W) out.push(`overflow ${(l + pg) || '/'} w=${w} text=${zoom * 100}% ${mode}: page ${r.sw}>${r.W} ${r.wide.join(' | ')}`);
    await p.close();
  }
  // 2.4.7 focus visible: tab through the home page and /demo, every stop must change outline or box-shadow
  for (const u of ['/', '/demo', '/download', '/zh/whats-new']) {
    const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p.goto(B + u);
    let bad = [], n = 0;
    for (let i = 0; i < 80; i++) {
      await p.keyboard.press('Tab');
      const r = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null;
        const s = getComputedStyle(e); const vis = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
        const lab = getComputedStyle(e.closest('label') || e);
        return { id: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + '.' + [...e.classList].slice(0, 2).join('.'), vis: vis || (lab.outlineStyle !== 'none' && parseFloat(lab.outlineWidth) > 0) }; });
      if (!r) break; n++; if (!r.vis) bad.push(r.id);
    }
    out.push(`focus ${u}: ${n} stops, ${bad.length} without a visible ring ${[...new Set(bad)].slice(0, 6).join(', ')}`);
    if (bad.length || n === 0) process.exitCode = 1;
    await p.close();
  }
  if (out.some((l) => l.startsWith('overflow'))) process.exitCode = 1; // CI fails on overflow or a missing focus ring
  console.log(out.join('\n')); await b.close();
})();
