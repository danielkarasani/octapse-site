import { site, gates } from '../config/site';
import { apps } from '../data/apps';
import { translated } from '../i18n';
export function GET() {
  const paths = ['/', '/features', '/demo', '/download', '/migrate', '/roadmap', '/guides', '/support', '/privacy', '/legal',
    ...(gates.appNames ? apps.map((a) => `/guides/coming-from/${a.slug}`) : []),
    ...(gates.donate && site.donateUrl ? ['/donate'] : [])];
  // Translated pages also exist under /de and /it (src/i18n/index.ts).
  const local = [...translated].flatMap((p) => ['de', 'it'].map((l) => (p === '/' ? `/${l}` : `/${l}${p}`)));
  const urls = [...paths, ...local].map((p) => `<url><loc>${new URL(p, site.url).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } });
}
