// Automated content, token-only styling, form-free, and preview-semantics audit run by `npm run build`.
// Zero dependencies: inspects dist/**/*.html and src/**/*.{css,astro}.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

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
const tokenRe = /<(\/?)([a-zA-Z0-9-]+)([^>]*)>|([^<]+)/g;
const pages = walk(join(root, 'dist')).filter((f) => f.endsWith('.html'));

for (const page of pages) {
  const rel = page.slice(root.length);
  const html = readFileSync(page, 'utf8');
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
    if (clean.replace(/!\[\[[^\]]+\]\]/g, '').includes('!')) {
      errors.push(`'!' in visible prose in ${rel}: ${clean.slice(0, 80)}`);
    }
    const bm = clean.match(banned);
    if (bm) errors.push(`Banned word ${JSON.stringify(bm[0])} in ${rel}: ${clean.slice(0, 80)}`);
    if (/\bvault\b/i.test(clean)) {
      const allowed = faqDepth > 0 || /dist\/(?:migrate|guides|404)/.test(rel);
      if (!allowed) errors.push(`'vault' outside FAQ/guides in ${rel}: ${clean.slice(0, 80)}`);
    }
  }
}

if (errors.length) {
  for (const e of errors) console.error(`ERR: ${e}`);
  process.exit(1);
}
console.log(`ok   rules audit passed (${pages.length} pages checked)`);
