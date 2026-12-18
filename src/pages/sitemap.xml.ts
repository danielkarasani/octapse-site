import { site, gates } from '../config/site';
import { apps } from '../data/apps';
export function GET() {
  const paths = ['/', '/features', '/demo', '/download', '/migrate', '/roadmap', '/guides', '/support', '/privacy', '/legal',
    ...(gates.appNames ? apps.map((a) => `/guides/coming-from/${a.slug}`) : []),
    ...(gates.donate && site.donateUrl ? ['/donate'] : [])];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site.url).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } });
}
