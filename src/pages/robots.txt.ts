import { site } from '../config/site';
export function GET() {
  const body = site.indexable
    ? `User-agent: *\nAllow: /\nDisallow: /*.md$\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
