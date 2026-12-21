// Languages of the site: English at the root, German under /de, Italian under /it, Albanian under /sq,
// Chinese (Simplified) under /zh, French under /fr, Spanish under /es, Portuguese (Brazil) under /pt, Polish under /pl, Czech under /cs,
// Turkish under /tr, Japanese under /ja, Russian /ru, Ukrainian /uk, Serbian (Cyrillic) /sr, Croatian /hr, Bosnian /bs,
// Swiss German /gsw and South Tyrolean /bar-it (BCP 47 bar-IT: it has no ISO 639 code) (BRIEF.md §6).
// Every component finds its language from the page address with langOf(Astro.url) and picks its strings
// from a dictionary { en, de, it } with the same shape in each language (src/i18n/strings/*.ts).
// A page exists in German and Italian only once it is listed in `translated`; until then the German and
// Italian header and footer link to the English page. German and Italian texts: drafted by Claude, reviewed
// by the owner; terms follow src/i18n/GLOSSARY.md and the app's term lists. Readers are addressed informally in
// German, Italian and Chinese (du / tu / 你, owner 2026-12-19) and politely in Albanian (ju), as the app's Albanian is. French uses "vous" and impersonal forms, Spanish
// "tú", Portuguese (Brazil) "você", Polish, Czech and Turkish informal forms
// unless the glossary says otherwise, Japanese です/ます, each as its glossary in octapse-translations says (drafted by Claude, 2026-12-19).

import { donateOn } from '../config/site';

export const langs = ['en', 'de', 'it', 'sq', 'zh', 'fr', 'es', 'pt', 'pl', 'cs', 'tr', 'ja', 'ru', 'uk', 'sr', 'hr', 'bs', 'gsw', 'bar-it'] as const;
export type Lang = (typeof langs)[number];
export type Dict<T> = Record<Lang, T>;
// Translations a native speaker has read and approved (owner's word). The others show a calm note in the footer
// saying so, next to the link that reports a mistake; adding a language here removes its note.
export const nativeChecked: Lang[] = ['de', 'it']; // owner, 2026-12-20

/** Language names, each written in its own language (the picker shows these). */
export const langNames: Dict<string> = { en: 'English', de: 'Deutsch', it: 'Italiano', sq: 'Shqip', zh: '中文', fr: 'Français', es: 'Español', pt: 'Português', pl: 'Polski', cs: 'Čeština', tr: 'Türkçe', ja: '日本語', ru: 'Русский', uk: 'Українська', sr: 'Српски', hr: 'Hrvatski', bs: 'Bosanski', gsw: 'Schwiizerdütsch', 'bar-it': 'Südtirolerisch' };
/** BCP 47 tags for <html lang> and hreflang; og:locale uses the underscore form. */
export const langTags: Dict<string> = { en: 'en', de: 'de', it: 'it', sq: 'sq', zh: 'zh-Hans', fr: 'fr', es: 'es', pt: 'pt-BR', pl: 'pl', cs: 'cs', tr: 'tr', ja: 'ja', ru: 'ru', uk: 'uk', sr: 'sr-Cyrl', hr: 'hr', bs: 'bs', gsw: 'gsw', 'bar-it': 'bar-IT' };
export const ogLocales: Dict<string> = { en: 'en_GB', de: 'de_DE', it: 'it_IT', sq: 'sq_AL', zh: 'zh_CN', fr: 'fr_FR', es: 'es_ES', pt: 'pt_BR', pl: 'pl_PL', cs: 'cs_CZ', tr: 'tr_TR', ja: 'ja_JP', ru: 'ru_RU', uk: 'uk_UA', sr: 'sr_RS', hr: 'hr_HR', bs: 'bs_BA', gsw: 'de_CH', 'bar-it': 'de_IT' };
/** The languages with an address prefix (/de, /it, …): every language but English. */
export const prefixed = langs.filter((l) => l !== 'en');
// Punctuation that components add around translated words. Chinese and Japanese use full-width forms with no space
// before them (语言：, 全部下载（Linux 和 Android）); French puts a no-break space before the colon (Langue :);
// every other language uses ': ' and ' (...)'.
export const colon: Dict<string> = { en: ':', de: ':', it: ':', sq: ':', zh: '：', fr: '\u00a0:', es: ':', pt: ':', pl: ':', cs: ':', tr: ':', ja: '：', ru: ':', uk: ':', sr: ':', hr: ':', bs: ':', gsw: ':', 'bar-it': ':' };
/** Chinese and Japanese: full-width punctuation, no space before it, 、 between list items. */
export const cjk = (lang: Lang) => lang === 'zh' || lang === 'ja';
export const inParens = (lang: Lang, s: string) => (cjk(lang) ? `（${s}）` : ` (${s})`);

/** English paths (no language prefix) that also exist in every other language. Add a page once it is translated. */
// /donate is listed only while it is built (donateOn), so no link or sitemap entry points to a missing page.
export const translated = new Set<string>(['/', '/download', '/support', '/contribute', '/features', '/demo', '/migrate', '/roadmap', '/whats-new', '/guides', '/privacy', '/legal', ...(donateOn ? ['/donate'] : [])]);

/** getStaticPaths for a page in src/pages/[...lang]/: the English root plus one prefix per other language. */
export const langPaths = () => [{ params: { lang: undefined } }, ...prefixed.map((lang) => ({ params: { lang } }))];

/** The language of a page address: /de/… is German, /it/… Italian, /sq/… Albanian, /zh/… Chinese, /fr/… French,
 *  /es/… Spanish, /pt/… Portuguese, /pl/…, /cs/…, /tr/…, /ja/… likewise; else English. */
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
