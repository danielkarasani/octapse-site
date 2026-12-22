// Link preview images (Open Graph, 1200 × 630, JPEG), shown by WhatsApp, Telegram, Signal, Mastodon and others
// when someone shares a page. Home: public/og.jpg (English) and public/og-<lang>.jpg. Each page in `pages` below
// gets its own card too: public/og/<page>.jpg and public/og/<page>-<lang>.jpg, with the page's kicker, headline and
// Simple lede. Every other page uses the home card (src/layouts/Base.astro, ogPages).
//
// Not part of `npm run build`: run it by hand after one of those texts or the home page's "No account, works
// offline" or "soon" line changes, then commit the images. It reads the texts from the built pages, so the images always say
// what the site says:
//   npm run build && node scripts/og/make-og.cjs
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions; elsewhere `npx playwright`),
// and the Inter font plus a Simplified Chinese font (Droid Sans Fallback or Noto Sans CJK SC) installed.
// Colours are the light theme's values from src/styles/tokens.css (--fg, --muted, --accent, --accent-soft).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const langs = ['en', 'de', 'it', 'sq', 'zh', 'fr', 'es', 'pt', 'pl', 'cs', 'tr', 'ja', 'ru', 'uk', 'sr', 'hr', 'bs', 'gsw', 'bar-it'];
// Pages with their own card; keep in step with ogPages in src/layouts/Base.astro.
const pages = ['features', 'demo', 'download', 'contribute'];
const mark = fs.readFileSync(path.join(root, 'public/mark.svg'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const card = (t) => `<!doctype html><html lang="${t.tag}"><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #FFFFFF; color: #0F172A;
    font-family: Inter, "Noto Sans CJK SC", "Droid Sans Fallback", sans-serif; }
  .glow { position: absolute; inset: 0;
    background: radial-gradient(640px 420px at 88% 8%, rgba(56,189,248,.20), transparent 70%),
                radial-gradient(560px 380px at 6% 100%, rgba(219,49,120,.10), transparent 70%),
                radial-gradient(520px 360px at 60% 110%, rgba(249,182,27,.12), transparent 70%); }
  .dots { position: absolute; inset: 0; opacity: .5;
    background-image: radial-gradient(#CBD5E1 1.2px, transparent 1.2px); background-size: 26px 26px;
    mask-image: linear-gradient(90deg, transparent 35%, #000 100%); }
  main { position: relative; height: 100%; padding: 52px 80px 44px; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; gap: 18px; }
  .top svg { width: 64px; height: 64px; }
  .name { font-size: 38px; font-weight: 700; letter-spacing: -.01em; }
  .chip { margin-left: auto; padding: 10px 22px; border-radius: 999px; background: #EBF4FF; color: #0B69D4;
    font-size: 24px; font-weight: 600; }
  h1 { margin-top: auto; font-size: ${(/^(zh|ja)/.test(t.tag) ? 70 : 64) - (t.page ? 4 : 0)}px; line-height: 1.1; font-weight: 800;
    letter-spacing: ${/^(zh|ja)/.test(t.tag) ? '0' : '-.025em'}; max-width: 1000px; text-wrap: balance; }
  p { margin-top: 22px; font-size: 28px; line-height: 1.4; color: #475569; max-width: 980px; }
  .foot { margin-top: auto; display: flex; justify-content: space-between; gap: 32px; font-size: 20px; color: #475569;
    border-top: 1px solid #E2E8F0; padding-top: 20px; }
  .foot b { flex: none; color: #0B69D4; font-weight: 600; }
</style><div class="glow"></div><div class="dots"></div><main>
  <div class="top">${mark}<span class="name">Octapse</span><span class="chip">${esc(t.platforms)}</span></div>
  <h1>${esc(t.h1)}</h1><p>${esc(t.sub)}</p>
  <div class="foot"><span>${esc(t.soon)} · ${esc(t.noAccount)}</span><b>${esc(t.host)}</b></div>
</main></html>`;

/** Writes one card; throws when a text is missing or does not fit, so nothing clipped ships. */
async function shoot(page, t, out) {
  if (!t.h1 || !t.sub || !t.soon || !t.noAccount) throw new Error(`missing text for ${out}`);
  await page.setContent(card(t), { waitUntil: 'load' });
  const over = await page.evaluate(() => document.querySelector('main').scrollHeight > 630);
  if (over) throw new Error(`text does not fit: ${out}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // JPEG keeps each card near 100 kB: some messengers skip previews of large images.
  await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
  console.log('wrote', path.relative(root, out));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const lang of langs) {
    const dist = (p) => path.join(root, 'dist', lang === 'en' ? p : `${lang}${p === 'index' ? '' : `/${p}`}`) + '.html';
    await page.goto('file://' + dist('index'));
    const home = await page.evaluate(() => {
      const q = (s) => document.querySelector(s)?.textContent.trim() || '';
      const all = q('.cta-sub a');
      return {
        tag: document.documentElement.lang,
        h1: q('#hero-h'),
        sub: q('.hero-sub.only-simple'),
        noAccount: q('.cta-sub span:last-child'),
        platforms: (/[(（]([^)）]+)[)）]/.exec(all) || [, q('.cta-sub > span:first-child')])[1],
        soon: q('.cta-sub > :nth-child(3)'),
        host: new URL(document.querySelector('link[rel="canonical"]').href).host,
      };
    });
    await shoot(page, home, path.join(root, 'public', lang === 'en' ? 'og.jpg' : `og-${lang}.jpg`));
    for (const p of pages) {
      await page.goto('file://' + dist(p));
      const own = await page.evaluate(() => {
        const h1 = document.querySelector('main h1');
        const head = h1?.closest('section') || document;
        const q = (s) => head.querySelector(s)?.textContent.trim() || '';
        return { h1: h1?.textContent.trim() || '', sub: q('.lede.only-simple') || q('.lede'), platforms: q('.kicker') };
      });
      await shoot(page, { ...home, ...own, page: p }, path.join(root, 'public', 'og', lang === 'en' ? `${p}.jpg` : `${p}-${lang}.jpg`));
    }
  }
  await browser.close();
})();
