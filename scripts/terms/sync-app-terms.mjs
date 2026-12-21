// Copies the app's term lists into the site: reads glossary/terms.md and the glossaries of the site's languages
// from a checkout of github.com/danielkarasani/octapse-translations (MIT) and writes src/i18n/app-terms.json.
// The build never fetches anything (AGENTS.md: no requests to other hosts), so the copy lives in this repository
// and scripts/check-terms.mjs checks the built pages against it.
//
// Run by hand after the app's glossary changes, then commit the JSON and fix what the build reports:
//   node scripts/terms/sync-app-terms.mjs ../octapse-translations
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = resolve(process.argv[2] || '');
if (!process.argv[2]) throw new Error('usage: node scripts/terms/sync-app-terms.mjs <octapse-translations checkout>');
const out = join(dirname(fileURLToPath(import.meta.url)), '../../src/i18n/app-terms.json');
// Site language → the app's glossary file.
const files = { de: 'de', it: 'it', sq: 'sq', zh: 'zh-Hans', fr: 'fr', es: 'es', pt: 'pt-BR', pl: 'pl', cs: 'cs', tr: 'tr', ja: 'ja', ru: 'ru', uk: 'uk', sr: 'sr', hr: 'hr', bs: 'bs', gsw: 'gsw', 'bar-it': 'bar-IT' };
const rows = (f) => readFileSync(join(src, 'glossary', f), 'utf8').split('\n')
  .filter((r) => r.startsWith('| ') && !/^\| (Term|English)\b/.test(r) && !/^\|\s*-/.test(r))
  .map((r) => r.split('|').slice(1, -1).map((c) => c.trim()));

// The core terms: the words the app uses for its own things (glossary/terms.md).
const terms = rows('terms.md').map(([t]) => t);
const langs = {};
for (const [lang, file] of Object.entries(files)) {
  langs[lang] = {};
  for (const [en, word, note = ''] of rows(`${file}.md`)) {
    if (!terms.includes(en)) continue;
    // Other forms of the chosen word that the note names: Plural "Notizen", pl. module.
    const forms = [...note.matchAll(/(?:[Pp]lural|\bpl\.)\s+(?:"([^"]+)"|([^;,()"]+))/g)].map((m) => (m[1] || m[2]).trim());
    // Words the note rules out: Not "Tresor", not "compito", Not 保险库.
    const not = [...note.matchAll(/\b[Nn]ot\s+(?:"([^"]+)"|([\u3400-\u9fff]+))(?:\s+or\s+"([^"]+)")?/g)]
      .flatMap((m) => [m[1] || m[2], m[3]]).filter(Boolean);
    langs[lang][en] = { word, forms, not };
  }
}
let commit = '';
try { commit = execFileSync('git', ['-C', src, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch {}
writeFileSync(out, JSON.stringify({
  source: 'https://github.com/danielkarasani/octapse-translations (MIT), glossary/',
  commit, terms, langs,
}, null, 1) + '\n');
console.log(`wrote ${out} (${terms.length} terms, commit ${commit || 'unknown'})`);
