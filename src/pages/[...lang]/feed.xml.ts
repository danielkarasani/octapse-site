// What's new as an Atom feed (/feed.xml, /de/feed.xml, …): one entry per version in src/data/changes.ts, in the
// page's language, with the Simple points first and the Expert points after them. Built from the same strings as
// /whats-new, so the two never disagree. Like the page, it is built for review before gates.whatsNew is on, but
// only linked (page and <head>) once the gate is on. Readers poll it; the site sends nothing and stores nothing.
// Entry ids are UUIDs derived from tag and language, so they stay the same when the site moves to its own domain.
import type { APIContext } from 'astro';
import { createHash } from 'node:crypto';
import { site } from '../../config/site';
import { langOf, langPaths, langTags, localize } from '../../i18n';
import { changes } from '../../data/changes';
import { whatsNew } from '../../i18n/strings/whatsnew';
import { chrome } from '../../i18n/strings/chrome';

export const getStaticPaths = langPaths;

/** A name-based UUID (version 5 layout, SHA-1) for a stable Atom id. */
function uuid(name: string): string {
  const h = createHash('sha1').update(`octapse:${name}`).digest('hex').slice(0, 32).split('');
  h[12] = '5';
  h[16] = ((parseInt(h[16], 16) & 0x3) | 0x8).toString(16);
  const s = h.join('');
  return `urn:uuid:${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
}
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET({ url }: APIContext) {
  const lang = langOf(url);
  const t = whatsNew[lang];
  const c = chrome[lang];
  const page = new URL(localize('/whats-new', lang), site.url).href;
  const self = new URL(lang === 'en' ? '/feed.xml' : `/${lang}/feed.xml`, site.url).href;
  const list = (points: string[]) => `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
  const entries = changes.map((ch) => {
    const e = t.entries[ch.tag];
    const title = ch.test ? `${ch.tag} · ${t.test}` : ch.tag;
    const html = `<p><strong>${esc(c.simple)}</strong></p>${list(e.s)}<p><strong>${esc(c.expert)}</strong></p>${list(e.e)}`;
    return `<entry><title>${esc(title)}</title><id>${uuid(`${ch.tag}:${lang}`)}</id>` +
      `<link rel="alternate" type="text/html" href="${esc(`${page}#${ch.tag}`)}"/>` +
      `<updated>${ch.date}T00:00:00Z</updated><summary>${esc(e.s.join(' '))}</summary>` +
      `<content type="html">${esc(html)}</content></entry>`;
  }).join('');
  const updated = changes.length ? `${changes[0].date}T00:00:00Z` : '2026-01-01T00:00:00Z';
  const xml = `<?xml version="1.0" encoding="utf-8"?>` +
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${langTags[lang]}">` +
    `<title>${esc(`${site.name}: ${t.kicker}`)}</title><subtitle>${esc(t.description)}</subtitle>` +
    `<link rel="self" type="application/atom+xml" href="${esc(self)}"/><link rel="alternate" type="text/html" href="${esc(page)}"/>` +
    `<id>${uuid(`feed:${lang}`)}</id><updated>${updated}</updated><author><name>${esc(site.publisher || site.name)}</name></author>` +
    `${entries}</feed>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
