// Part of the site audit (scripts/audit/README.md). Run against a served build:
//   npm run build && npx serve -l 4331 dist   (any static server), then node scripts/audit/a11y.cjs
// Needs Playwright with Chromium; not part of npm run build and adds no dependency to package.json.
// Accessibility (axe-core, WCAG 2.2 A/AA + best practice) on every page and language, in Simple, Expert and dark.
const { chromium } = require('playwright');
const fs = require('fs');
// axe-core is fetched for the run only: npm i --no-save axe-core@4, or AXE=/path/to/axe.min.js.
const axe = fs.readFileSync(process.env.AXE || require.resolve('axe-core/axe.min.js'), 'utf8');
const B = process.env.B || 'http://localhost:4331';
const pages = ['', '/features', '/demo', '/download', '/migrate', '/roadmap', '/guides', '/support', '/privacy', '/legal', '/whats-new', '/contribute'];
const englishOnly = ['/guides/compare', '/nope-404'];
const langs = ['', '/de', '/it', '/sq', '/zh', '/fr', '/es', '/pt', '/pl', '/cs', '/tr', '/ja', '/ru', '/uk', '/sr', '/hr', '/bs', '/gsw', '/bar-it'];
(async () => {
  const b = await chromium.launch(); const agg = {};
  for (const scheme of ['light', 'dark']) for (const mode of ['simple', 'expert']) {
    if (scheme === 'dark' && mode === 'expert') continue;
    const ctx = await b.newContext({ colorScheme: scheme, viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    for (const l of langs) for (const pg of [...pages, ...englishOnly]) {
      if (l && englishOnly.includes(pg)) continue;
      const url = (l + pg) || '/';
      await p.goto(B + url, { waitUntil: 'load' });
      await p.evaluate((m) => { document.documentElement.dataset.mode = m; }, mode);
      await p.addScriptTag({ content: axe });
      const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], resultTypes: ['violations'] }));
      for (const v of r.violations) {
        const k = `${v.impact} ${v.id}`; agg[k] = agg[k] || { help: v.help, n: 0, where: new Set(), ex: [] };
        agg[k].n += v.nodes.length; agg[k].where.add(`${url}[${mode[0]}${scheme[0]}]`);
        if (agg[k].ex.length < 4) agg[k].ex.push(...v.nodes.slice(0, 2).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(1, 2).join('').slice(0, 140)));
      }
    }
    await ctx.close();
  }
  for (const [k, v] of Object.entries(agg).sort()) {
    console.log(`\n${k} — ${v.help} — ${v.n} nodes on ${v.where.size} page-views`);
    console.log('  e.g. ' + [...v.where].slice(0, 6).join(' '));
    v.ex.slice(0, 4).forEach((e) => console.log('   · ' + e));
  }
  if (!Object.keys(agg).length) console.log('no violations');
  else process.exitCode = 1; // CI (.github/workflows/ci.yml, job audit) fails on any violation
  await b.close();
})();
