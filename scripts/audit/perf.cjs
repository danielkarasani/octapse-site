// Part of the site audit (scripts/audit/README.md). Run against a served build:
//   npm run build && npx serve -l 4331 dist   (any static server), then node scripts/audit/perf.cjs
// Needs Playwright with Chromium; not part of npm run build and adds no dependency to package.json.
// Speed on a mid-range phone: 360 px, CPU 4x slower, "Fast 4G"-like network (CDP). Median of 3 cold loads.
const { chromium } = require('playwright');
const B = process.env.B || 'http://localhost:4331';
const pages = ['/', '/features', '/demo', '/download', '/migrate', '/roadmap', '/guides', '/support', '/privacy', '/legal', '/zh', '/de/demo'];
(async () => {
  const b = await chromium.launch();
  console.log('page'.padEnd(12), 'req  kB    FCP   LCP   CLS    TBT  DOMnodes');
  for (const u of pages) {
    const runs = [];
    for (let i = 0; i < 3; i++) {
      const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
      await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      let bytes = 0, reqs = 0;
      cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; reqs++; });
      await p.addInitScript(() => {
        window.__m = { lcp: 0, cls: 0, tbt: 0 };
        new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
        new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.tbt += Math.max(0, e.duration - 50)))).observe({ type: 'longtask', buffered: true });
      });
      await p.goto(B + u, { waitUntil: 'load' }); await p.waitForTimeout(1500);
      const m = await p.evaluate(() => ({ ...window.__m, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0, nodes: document.getElementsByTagName('*').length }));
      runs.push({ ...m, bytes, reqs }); await ctx.close();
    }
    const med = (k) => runs.map((r) => r[k]).sort((a, b) => a - b)[1];
    console.log(u.padEnd(12), String(med('reqs')).padStart(3), String(Math.round(med('bytes') / 1024)).padStart(4), String(Math.round(med('fcp'))).padStart(6), String(Math.round(med('lcp'))).padStart(5), med('cls').toFixed(3).padStart(6), String(Math.round(med('tbt'))).padStart(5), String(med('nodes')).padStart(6));
  }
  await b.close();
})();
