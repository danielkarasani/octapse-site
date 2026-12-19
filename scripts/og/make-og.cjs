// Link preview images (Open Graph, 1200 × 630, JPEG), one per language: public/og.jpg (English) and
// public/og-<lang>.jpg. Shown by WhatsApp, Telegram, Signal, Mastodon and others when someone shares a page.
//
// Not part of `npm run build`: run it by hand after the home page's Simple headline, sub-line or the
// "No account, works offline" line changes, then commit the images. It reads those texts from the built
// pages, so the images always say what the site says:
//   npm run build && node scripts/og/make-og.cjs
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions; elsewhere `npx playwright`),
// and the Inter font plus a Simplified Chinese font (Droid Sans Fallback or Noto Sans CJK SC) installed.
// Colours are the light theme's values from src/styles/tokens.css (--fg, --muted, --accent, --accent-soft).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const langs = ['en', 'de', 'it', 'sq', 'zh'];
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
  main { position: relative; height: 100%; padding: 64px 80px 56px; display: flex; flex-direction: column; }
  .top { display: flex; align-items: center; gap: 18px; }
  .top svg { width: 64px; height: 64px; }
  .name { font-size: 38px; font-weight: 700; letter-spacing: -.01em; }
  .chip { margin-left: auto; padding: 10px 22px; border-radius: 999px; background: #EBF4FF; color: #0B69D4;
    font-size: 24px; font-weight: 600; }
  h1 { margin-top: auto; font-size: ${t.tag === 'zh-Hans' ? 70 : 64}px; line-height: 1.1; font-weight: 800;
    letter-spacing: ${t.tag === 'zh-Hans' ? '0' : '-.025em'}; max-width: 1000px; text-wrap: balance; }
  p { margin-top: 22px; font-size: 28px; line-height: 1.4; color: #475569; max-width: 980px; }
  .foot { margin-top: auto; display: flex; justify-content: space-between; font-size: 22px; color: #475569;
    border-top: 1px solid #E2E8F0; padding-top: 20px; }
  .foot b { color: #0B69D4; font-weight: 600; }
</style><div class="glow"></div><div class="dots"></div><main>
  <div class="top">${mark}<span class="name">Octapse</span><span class="chip">${esc(t.platforms)}</span></div>
  <h1>${esc(t.h1)}</h1><p>${esc(t.sub)}</p>
  <div class="foot"><span>${esc(t.noAccount)}</span><b>${esc(t.host)}</b></div>
</main></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const lang of langs) {
    const built = path.join(root, 'dist', lang === 'en' ? 'index.html' : `${lang}.html`);
    await page.goto('file://' + built);
    const t = await page.evaluate(() => {
      const q = (s) => document.querySelector(s)?.textContent.trim() || '';
      const all = q('.cta-sub a');
      return {
        tag: document.documentElement.lang,
        h1: q('#hero-h'),
        sub: q('.hero-sub.only-simple'),
        noAccount: q('.cta-sub span:last-child'),
        platforms: (/[(（]([^)）]+)[)）]/.exec(all) || [, 'Linux & Android'])[1],
        host: new URL(document.querySelector('link[rel="canonical"]').href).host,
      };
    });
    if (!t.h1 || !t.sub || !t.noAccount) throw new Error(`missing text in ${built}`);
    await page.setContent(card(t), { waitUntil: 'load' });
    // A headline that would push the footer off the card fails loudly instead of shipping clipped.
    const over = await page.evaluate(() => document.querySelector('main').scrollHeight > 630);
    if (over) throw new Error(`text does not fit for ${lang}`);
    const out = path.join(root, 'public', lang === 'en' ? 'og.jpg' : `og-${lang}.jpg`);
    // JPEG keeps each card near 100 kB: some messengers skip previews of large images.
    await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
    console.log('wrote', path.relative(root, out));
  }
  await browser.close();
})();
