// Terms audit: the site's German, Italian, Albanian and Chinese pages use the app's word for each of the app's
// own things (src/i18n/GLOSSARY.md: "the app's term lists come first"). Compares the built pages in dist/ with
// src/i18n/app-terms.json, the copy of the app's glossaries made by scripts/terms/sync-app-terms.mjs.
// Zero dependencies; runs in `npm run build` after check-rules.mjs and stops the build on a finding.
//
// Two checks per language, on visible prose only (no code, file names, comments, attributes or quoted app labels,
// since the app's own button names stay English and in quotes, GLOSSARY.md):
//   1. The English term where the app translated it: "Snapshot" on a German page means the site drifted from the
//      app's "Sicherungspunkt". Forms that are also correct in that language ("note" in Italian) do not count.
//   2. A word the app's glossary rules out ("Not "Tresor"", "Not 收件箱").
// A deliberate exception goes in `allowed` below with its reason; everything else is fixed on the page.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const app = JSON.parse(readFileSync(join(root, 'src/i18n/app-terms.json'), 'utf8'));

// Deliberate exceptions: language, the word as it appears, a piece of the sentence around it, and why.
const allowed = [
  { lang: '*', word: 'Note', near: 'Note legali', why: 'title of the binding Italian legal notice, named as is' },
  { lang: '*', word: 'Canvas', near: 'JSON Canvas 1.0', why: 'name of the file format' },
  { lang: 'de', word: 'Vault', near: 'sogenannten Vault', why: 'explains the word other apps use (guides)' },
  { lang: 'it', word: 'Diario', near: 'Diario allenamenti', why: 'a training log in the health example folder, not the daily note' },
  { lang: 'it', word: 'Diario', near: 'Diario degli allenamenti', why: 'the same training log, described' },
  { lang: 'zh', word: '仓库', near: '翻译仓库', why: 'a GitHub repository (Contribute), not the notes folder' },
  { lang: 'fr', word: 'focus', near: 'reprend le focus', why: 'keyboard or window focus (What\'s new), not the app\'s Focus mode' },
  { lang: 'fr', word: 'focus', near: 'contour de focus', why: 'keyboard or window focus (What\'s new), not the app\'s Focus mode' },
  { lang: 'fr', word: 'focus', near: 'avec focus visible', why: 'keyboard or window focus (What\'s new), not the app\'s Focus mode' },
  { lang: 'fr', word: 'focus', near: 'au focus clavier', why: 'keyboard or window focus (What\'s new), not the app\'s Focus mode' },
  // Croatian and Bosnian decline the app's own "Modul": "module" is its accusative plural, not the English word.
  { lang: 'hr', word: 'module', near: '', why: 'accusative plural of the app\'s word "Modul"' },
  { lang: 'bs', word: 'module', near: '', why: 'accusative plural of the app\'s word "Modul"' },
];

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
// The language folders of dist/ are the language codes in app-terms.json (de, it, sq, zh, fr, …).
const langRe = new RegExp(`^(${Object.keys(app.langs).join('|')})(?:/|\\.html$)`);
const langOfPage = (f) => (relative(dist, f).match(langRe) || [])[1];
/** Visible prose: no scripts, styles, code, comments, tags or attribute values, and no quoted labels. */
const prose = (html) => html
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<(script|style|code|kbd|pre|samp)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, ' ')
  .replace(/&[a-zA-Z]+;|&#\d+;|&#x[0-9a-fA-F]+;/g, ' ')
  .replace(/“[^”]*”|„[^“”]*[“”]|«[^»]*»|"[^"]*"/g, ' ')
  .replace(/\s+/g, ' ');
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const cjk = (s) => /[\u3400-\u9fff]/.test(s);
// A whole word: not part of a longer word, a file name (.ink.svg, Workspace.canvas) or a path.
const wordRe = (w, plural) => cjk(w)
  ? new RegExp(escRe(w), 'g')
  : new RegExp(`(?<![\\p{L}._/])${escRe(w)}${plural ? '(?:s|es)?' : ''}(?![\\p{L}\\-._])`, 'giu');
// An exception matches its word (also as a plural) in its language, next to its piece of sentence.
const isAllowed = (lang, found, around) => allowed.some((a) => (a.lang === '*' || a.lang === lang)
  && [found, found.replace(/e?s$/, '')].some((f) => f.toLowerCase() === a.word.toLowerCase()) && around.includes(a.near));

const errors = [];
let checked = 0;
for (const page of pages) {
  const lang = langOfPage(page);
  if (!lang || !app.langs[lang]) continue;
  checked++;
  const text = prose(readFileSync(page, 'utf8'));
  // A word one term rules out can be another term's own word (Czech "nástěnka": not the whiteboard, but the Kanban
  // board), so a ruled-out word that is some term's word, form or one word of it does not count.
  const own = new Set(Object.values(app.langs[lang]).flatMap((x) => [x.word, ...x.forms]).map((w) => w.toLowerCase()));
  for (const [term, { word, forms, not }] of Object.entries(app.langs[lang])) {
    const native = [word, ...forms].map((w) => w.toLowerCase());
    const hits = [];
    // 1. The English term, where the app chose another word.
    if (!native.includes(term.toLowerCase())) {
      for (const m of text.matchAll(wordRe(term, true))) if (!native.includes(m[0].toLowerCase())) hits.push([m, `"${word}"`]);
    }
    // 2. Words the app's glossary rules out.
    for (const bad of not.filter((x) => ![...own].some((w) => w.split(/\s+/).includes(x.toLowerCase())))) for (const m of text.matchAll(wordRe(bad, false))) hits.push([m, `"${word}" (the app rules out "${bad}")`]);
    for (const [m, want] of hits) {
      const around = text.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50);
      if (isAllowed(lang, m[0], around)) continue;
      errors.push(`${relative(root, page)}: "${m[0]}" where the app says ${want} for ${term}: …${around.trim()}…`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((e) => `ERR: ${e}`).join('\n'));
  console.error(`terms audit failed: ${errors.length} finding(s). Use the app's word (src/i18n/app-terms.json), or add a reasoned exception in scripts/check-terms.mjs.`);
  process.exit(1);
}
console.log(`ok   terms audit passed (${checked} translated pages against the app's glossary, commit ${app.commit || 'unknown'})`);
