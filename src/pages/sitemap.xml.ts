import { site, gates, donateOn } from '../config/site';
import { apps } from '../data/apps';
import { translated as all, prefixed } from '../i18n';
// /whats-new is built for review before gates.whatsNew is on, but listed only once the gate is on.
const translated = [...all].filter((p) => p !== '/whats-new' || gates.whatsNew);
export function GET() {
  const paths = ['/', '/features', '/demo', '/download', '/migrate', '/roadmap', ...(gates.whatsNew ? ['/whats-new'] : []), '/guides', '/support', '/contribute', '/privacy', '/legal',
    ...(gates.appNames ? apps.map((a) => `/guides/coming-from/${a.slug}`) : []),
    ...(gates.comparison ? ['/guides/compare'] : []),
    ...(donateOn ? ['/donate'] : [])];
  // Translated pages also exist under every language prefix (src/i18n/index.ts).
  const local = translated.flatMap((p) => prefixed.map((l) => (p === '/' ? `/${l}` : `/${l}${p}`)));
  const urls = [...paths, ...local].map((p) => `<url><loc>${new URL(p, site.url).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } });
}
