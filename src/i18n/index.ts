// Languages of the site: English at the root, German under /de, Italian under /it, Albanian under /sq and
// Chinese (Simplified) under /zh (BRIEF.md §6).
// Every component finds its language from the page address with langOf(Astro.url) and picks its strings
// from a dictionary { en, de, it } with the same shape in each language (src/i18n/strings/*.ts).
// A page exists in German and Italian only once it is listed in `translated`; until then the German and
// Italian header and footer link to the English page. German and Italian texts: drafted by Claude, reviewed
// by the owner; terms follow src/i18n/GLOSSARY.md and the app's term lists. Readers are addressed informally in
// German, Italian and Chinese (du / tu / 你, owner 2026-12-19) and politely in Albanian (ju), as the app's Albanian is.

import { donateOn } from '../config/site';

export const langs = ['en', 'de', 'it', 'sq', 'zh'] as const;
export type Lang = (typeof langs)[number];
export type Dict<T> = Record<Lang, T>;

/** Language names, each written in its own language (the picker shows these). */
export const langNames: Dict<string> = { en: 'English', de: 'Deutsch', it: 'Italiano', sq: 'Shqip', zh: '中文' };
/** BCP 47 tags for <html lang> and hreflang; og:locale uses the underscore form. */
export const langTags: Dict<string> = { en: 'en', de: 'de', it: 'it', sq: 'sq', zh: 'zh-Hans' };
export const ogLocales: Dict<string> = { en: 'en_GB', de: 'de_DE', it: 'it_IT', sq: 'sq_AL', zh: 'zh_CN' };
/** The languages with an address prefix (/de, /it, …): every language but English. */
export const prefixed = langs.filter((l) => l !== 'en');
// Punctuation that components add around translated words. Chinese uses full-width forms with no space
// before them (语言：, 全部下载（Linux 和 Android）); every other language uses ': ' and ' (...)'.
export const colon: Dict<string> = { en: ':', de: ':', it: ':', sq: ':', zh: '：' };
export const inParens = (lang: Lang, s: string) => (lang === 'zh' ? `（${s}）` : ` (${s})`);

/** English paths (no language prefix) that also exist in every other language. Add a page once it is translated. */
// /donate is listed only while it is built (donateOn), so no link or sitemap entry points to a missing page.
export const translated = new Set<string>(['/', '/download', '/support', '/contribute', '/features', '/demo', '/migrate', '/roadmap', '/whats-new', '/guides', '/privacy', '/legal', ...(donateOn ? ['/donate'] : [])]);

/** getStaticPaths for a page in src/pages/[...lang]/: the English root plus one prefix per other language. */
export const langPaths = () => [{ params: { lang: undefined } }, ...prefixed.map((lang) => ({ params: { lang } }))];

/** The language of a page address: /de/… is German, /it/… Italian, /sq/… Albanian, /zh/… Chinese, else English. */
export function langOf(url: URL | string): Lang {
  const path = typeof url === 'string' ? url : url.pathname;
  const first = path.split('/')[1]?.replace(/\.html$/, '');
  return (prefixed as readonly string[]).includes(first) ? (first as Lang) : 'en';
}

/** A page address without its language prefix and without .html: /de/download.html → /download, /it → /. */
export function basePath(url: URL | string): string {
  const path = (typeof url === 'string' ? url : url.pathname).replace(/\.html$/, '').replace(/\/index$/, '/');
  const rest = path.replace(new RegExp(`^/(${prefixed.join('|')})(?=/|$)`), '');
  return rest.replace(/\/$/, '') || '/';
}

/**
 * The address of an English path in a language. Keeps a #fragment. A page that is not translated yet
 * stays English (`/features`), so no link ever leads to a missing page.
 */
export function localize(href: string, lang: Lang): string {
  if (lang === 'en' || !href.startsWith('/')) return href;
  const [path, hash] = href.split('#');
  const clean = path || '/';
  if (!translated.has(clean)) return href;
  const out = clean === '/' ? `/${lang}` : `/${lang}${clean}`;
  return hash !== undefined ? `${out}#${hash}` : out;
}

/** The same page in another language, for the picker and hreflang; falls back to that language's home page. */
export function switchTo(url: URL | string, lang: Lang): string {
  const base = basePath(url);
  if (lang === 'en') return base;
  return translated.has(base) ? localize(base, lang) : `/${lang}`;
}
