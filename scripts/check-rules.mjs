// Automated content, token-only styling, form-free, and preview-semantics audit run by `npm run build`.
// Zero dependencies: inspects dist/**/*.html, src/**/*.{css,astro} and the example folders in dist/samples/*.zip.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { inflateRawSync } from 'node:zlib';

const root = new URL('../', import.meta.url).pathname;
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const errors = [];

// 1. Token-only colours in src/styles/*.css (excluding tokens.css)
const colorRe = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/g;
for (const file of walk(join(root, 'src/styles')).filter((f) => f.endsWith('.css') && !f.endsWith('tokens.css'))) {
  const clean = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of clean.matchAll(colorRe)) errors.push(`Raw color in ${file.slice(root.length)}: ${m[0]}`);
}

// 2. Token-only colours in src/**/*.astro and preview element check in HeroPreview/Workspace
const astroColorRe = /(?<![&\w])#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/g;
for (const file of walk(join(root, 'src')).filter((f) => f.endsWith('.astro'))) {
  const rel = file.slice(root.length);
  const text = readFileSync(file, 'utf8');
  text.split('\n').forEach((line, idx) => {
    if (rel.endsWith('Base.astro') && line.includes('name="theme-color"')) return;
    if (rel.endsWith('Logo.astro')) return;
    const stripped = line
      .replace(/&#\d+;|&#x[0-9a-fA-F]+;|href="[^"]*"|href='[^']*'/g, '')
      .replace(/#[a-zA-Z][\w/-]*/g, '');
    for (const m of stripped.matchAll(astroColorRe)) {
      if (/^#[123]$/.test(m[0])) continue;
      errors.push(`Raw color in ${rel}:${idx + 1}: ${m[0]}`);
    }
  });
  if (rel.endsWith('HeroPreview.astro') || rel.endsWith('Workspace.astro')) {
    for (const m of text.matchAll(/<(h[1-6]|article|aside)\b/gi)) {
      errors.push(`Forbidden <${m[1]}> inside ${rel}`);
    }
  }
}

// 3. Built dist/**/*.html checks: zero <form>, zero banned words, zero '!', zero stray 'vault'
const banned = /\b(AI|free|Pro|open\s+source|best|revolutionary|blazing|seamless|supercharge|unlock)\b|#1\b/i;
// German and Italian pages (<html lang="de|it">): "pro" (per) and "ai" (to the) are ordinary words there, so
// AI, Pro and their translations KI and IA count only in capitals; the rest of the English list still applies,
// plus the German and Italian words for free of charge, open source, best and the like.
const bannedLang = {
  de: [/\b(AI|KI|Pro)\b/, /\b(free|open[\s-]+source|blazing|seamless|supercharge|unlock|kostenlos\w*|kostenfrei\w*|gratis|umsonst|beste[nmrs]?|revolution\w*|nahtlos\w*)\b|#1\b/i],
  it: [/\b(AI|IA|Pro)\b/, /\b(free|open[\s-]+source|blazing|seamless|supercharge|unlock|gratis|gratuit\w*|migliore|migliori|rivoluzion\w*)\b|#1\b/i],
  // Albanian: falas / pa pagesë (free), burim i hapur (open source), më i miri … (best), revolucionar.
  sq: [/\b(AI|IA|Pro)\b/, /\b(free|open[\s-]+source|blazing|seamless|supercharge|unlock|falas|revolucionar\w*)\b|pa pagesë|(?:burim|kod)\w* (?:i|të) hapur|më (?:i miri|e mira|të mirët|të mirat|të mirin|të mirën)|#1\b/i],
  // Chinese: no word boundaries, so Latin words are fenced by letters; 免费 (free), 开源 (open source), 最好 / 最佳
  // (best), 革命性 (revolutionary), 人工智能 (AI), 无缝 (seamless).
  zh: [/(?<![A-Za-z])(AI|Pro)(?![A-Za-z])/, /\b(free|open[\s-]+source|blazing|seamless|supercharge|unlock)\b|免费|开源|最好|最佳|最强|革命性|人工智能|无缝|#1\b/i],
};
/** Every page language with an address prefix; matches the folders under dist/. */
const prefixRe = Object.keys(bannedLang).join('|');
const tokenRe = /<(\/?)([a-zA-Z0-9-]+)([^>]*)>|([^<]+)/g;
const pages = walk(join(root, 'dist')).filter((f) => f.endsWith('.html'));

for (const page of pages) {
  const rel = page.slice(root.length);
  const html = readFileSync(page, 'utf8');
  const pageLang = (html.match(/<html[^>]*\blang="([a-z]+)/) || [])[1];  // "zh-Hans" reads as zh
  const bannedHere = bannedLang[pageLang] || [banned];
  if (/<form\b/i.test(html)) errors.push(`<form> element found in ${rel}`);

  let skip = 0;
  let secDepth = 0;
  let faqDepth = 0;
  const cleanHtml = html.replace(/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>/gi, '');

  for (const m of cleanHtml.matchAll(tokenRe)) {
    const [, close, rawTag, attrs, txt] = m;
    if (rawTag) {
      const tag = rawTag.toLowerCase();
      if (tag === 'script' || tag === 'style') {
        skip = close ? Math.max(0, skip - 1) : skip + 1;
      } else if (tag === 'section') {
        if (!close) {
          secDepth++;
          if (!faqDepth && /\bid=["']faq["']/.test(attrs || '')) faqDepth = secDepth;
        } else {
          if (faqDepth && secDepth === faqDepth) faqDepth = 0;
          secDepth = Math.max(0, secDepth - 1);
        }
      }
      continue;
    }
    if (skip || !txt) continue;
    const clean = txt.replace(/&[a-zA-Z]+;|&#\d+;|&#x[0-9a-fA-F]+;/g, ' ').trim();
    if (!clean) continue;
    if (/[!！]/.test(clean.replace(/!\[\[[^\]]+\]\]/g, ''))) {
      errors.push(`'!' in visible prose in ${rel}: ${clean.slice(0, 80)}`);
    }
    const bm = bannedHere.map((re) => clean.match(re)).find(Boolean);
    if (bm) errors.push(`Banned word ${JSON.stringify(bm[0])} in ${rel}: ${clean.slice(0, 80)}`);
    if (/\bvault\b/i.test(clean)) {
      const allowed = faqDepth > 0 || new RegExp(`dist/(?:(?:${prefixRe})/)?(?:migrate|guides|404)`).test(rel);
      if (!allowed) errors.push(`'vault' outside FAQ/guides in ${rel}: ${clean.slice(0, 80)}`);
    }
  }
}

// 4. Example folders (dist/samples/*.zip and dist/<lang>/samples/*.zip, from samples/ and src/data/samples.ts): the
// same wording rules as the pages, in every zipped text file; German and Italian zips use their language's list. Reads the local file headers in order; method 8 = deflate, 0 = stored.
const zips = walk(join(root, 'dist')).filter((f) => f.endsWith('.zip'));
let zipped = 0;
for (const file of zips) {
  const buf = readFileSync(file);
  const zipLang = (file.slice(root.length).match(new RegExp(`^/?dist/(${prefixRe})/`)) || [])[1];
  const bannedHere = bannedLang[zipLang] || [banned];
  for (let at = 0; buf.readUInt32LE(at) === 0x04034b50; ) {
    const method = buf.readUInt16LE(at + 8);
    const size = buf.readUInt32LE(at + 18);
    const nameLen = buf.readUInt16LE(at + 26);
    const name = buf.toString('utf8', at + 30, at + 30 + nameLen);
    const start = at + 30 + nameLen + buf.readUInt16LE(at + 28);
    const raw = buf.subarray(start, start + size);
    const text = (method === 8 ? inflateRawSync(raw) : raw).toString('utf8');
    const where = `${file.slice(root.length)} › ${name}`;
    // Sketch files are drawing data, not prose; notes keep `![[embeds]]`, the only allowed '!'.
    if (!name.endsWith('.svg')) {
      if (/[!！]/.test(text.replace(/!\[\[[^\]]+\]\]/g, ''))) errors.push(`'!' in ${where}`);
      for (const re of bannedHere) {
        const bm = text.match(re);
        if (bm) errors.push(`Banned word ${JSON.stringify(bm[0])} in ${where}`);
      }
      if (/\bvault\b/i.test(text)) errors.push(`'vault' in ${where}`);
    }
    zipped++;
    at = start + size;
  }
}

if (errors.length) {
  for (const e of errors) console.error(`ERR: ${e}`);
  process.exit(1);
}
console.log(`ok   rules audit passed (${pages.length} pages, ${zipped} files in ${zips.length} example downloads)`);
