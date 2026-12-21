// Markdown twins (an easter egg, BRIEF.md "Eggs"): after `astro build`, every page gets a plain Markdown copy
// next to it, because Octapse keeps notes as plain Markdown: /index.md, /features.md, /de/features.md, …
// The console greeting (src/scripts/core.ts §8) and a <link rel="alternate" type="text/markdown"> in every page
// head (Base.astro) point to it. Zero dependencies: a small HTML parser reads <main> of each built page and
// writes the Expert voice (elements marked .only-simple are left out; Simple is the page's default).
// Left out as well: scripts, styles, drawings, buttons and form controls, anything hidden or aria-hidden, and
// anything marked data-md-skip (the interactive demo, which only works in a browser).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const dropTags = new Set(['script', 'style', 'svg', 'button', 'select', 'input', 'textarea', 'template', 'noscript', 'canvas', 'video', 'audio', 'iframe', 'dialog', 'label', 'form']);
const blockTags = new Set(['p', 'div', 'section', 'article', 'header', 'footer', 'nav', 'aside', 'main', 'figure', 'figcaption', 'ul', 'ol', 'li', 'table', 'details', 'summary', 'blockquote', 'pre', 'dl', 'dt', 'dd', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1));
  return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsaquo: '›', lsaquo: '‹', middot: '·', mdash: '—', ndash: '–', hellip: '…', times: '×', rarr: '→', larr: '←', laquo: '«', raquo: '»', bdquo: '„', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', copy: '©', deg: '°', minus: '−' }[e.toLowerCase()] ?? m;
});
const attrsOf = (s) => Object.fromEntries([...s.matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)]
  .map((m) => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? m[4] ?? '')]));

/** HTML → a tree of { tag, attrs, kids } and strings. Forgiving: closes open elements up to the matching tag. */
function parse(html) {
  const top = { tag: '#root', attrs: {}, kids: [] };
  const stack = [top];
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g)) {
    const [, close, rawTag, rawAttrs, text] = m;
    if (text !== undefined) { stack.at(-1).kids.push(decode(text)); continue; }
    if (!rawTag) continue;
    const tag = rawTag.toLowerCase();
    if (close) {
      const i = stack.findLastIndex((n) => n.tag === tag);
      if (i > 0) stack.length = i;
      continue;
    }
    const node = { tag, attrs: attrsOf(rawAttrs || ''), kids: [] };
    stack.at(-1).kids.push(node);
    if (!voidTags.has(tag) && !/\/\s*$/.test(rawAttrs || '')) stack.push(node);
  }
  return top;
}

const skip = (n) => dropTags.has(n.tag) || 'hidden' in n.attrs || n.attrs['aria-hidden'] === 'true' || 'data-md-skip' in n.attrs
  || /(^|\s)(only-simple|sr-only|visually-hidden|skip-link)(\s|$)/.test(n.attrs.class || '');
const squash = (s) => s.replace(/[ \t\r\n]+/g, ' ');

// An element whose text the page script swaps (data-simple / data-expert) is written in its Expert text.
const voiced = (k) => (typeof k !== 'string' && 'data-expert' in k.attrs ? { ...k, kids: [k.attrs['data-expert']] } : k);

/** Inline Markdown of a node's children. */
function inline(n, base) {
  // Two elements side by side with no text between them (chips, label + value) get a space, as on screen.
  return n.kids.map(voiced).map((k, i, list) => (typeof k !== 'string' && i && typeof list[i - 1] !== 'string' ? [' ', k] : [k])).flat().map((k) => {
    if (typeof k === 'string') return squash(k);
    if (skip(k)) return '';
    const inner = () => inline(k, base);
    switch (k.tag) {
      case 'br': return '\n';
      case 'strong': case 'b': { const t = inner().trim(); return t ? `**${t}**` : ''; }
      case 'em': case 'i': { const t = inner().trim(); return t ? `*${t}*` : ''; }
      case 'code': case 'kbd': case 'samp': { const t = text(k); return t ? ' `' + t + '` ' : ''; }
      case 'img': return k.attrs.alt ? `![${k.attrs.alt}](${new URL(k.attrs.src || '', base).href})` : '';
      case 'a': {
        const t = inner().trim();
        const href = k.attrs.href;
        if (!t || !href || href.startsWith('#') && !k.attrs.id) return t;
        return `[${t}](${new URL(href, base).href})`;
      }
      default: return blockTags.has(k.tag) ? ` ${inner()} ` : inner();
    }
  }).join('');
}
const raw = (n) => n.kids.map((k) => (typeof k === 'string' ? k : skip(k) ? '' : raw(k))).join('');
const text = (n) => n.kids.map((k) => (typeof k === 'string' ? k : skip(k) ? '' : text(k))).join('').replace(/\s+/g, ' ').trim();

/** Block Markdown: a list of paragraphs, joined by blank lines. */
function blocks(n, base, out = [], depth = 0) {
  let line = '';
  const flush = () => { const t = line.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(); if (t) out.push(t); line = ''; };
  for (const k of n.kids.map(voiced)) {
    if (typeof k === 'string') { line += squash(k); continue; }
    if (skip(k)) continue;
    if (!blockTags.has(k.tag)) { line += (line && !/[\s\u3000-\u9fff\uff00-\uffef]$/.test(line) ? ' ' : '') + inline({ kids: [k] }, base); continue; }
    flush();
    const t = k.tag;
    if (/^h[1-6]$/.test(t)) { const h = inline(k, base).trim(); if (h) out.push(`${'#'.repeat(+t[1])} ${h}`); }
    else if (t === 'p' || t === 'figcaption' || t === 'summary' || t === 'dt') {
      const p = inline(k, base).trim();
      if (p) out.push(t === 'summary' || t === 'dt' ? `**${p}**` : p);
    } else if (t === 'ul' || t === 'ol') {
      const items = k.kids.filter((c) => typeof c !== 'string' && c.tag === 'li' && !skip(c));
      const lines = items.map((li, i) => {
        const inner = blocks(li, base, [], depth + 1).join('\n').replace(/\n/g, '\n  ');
        return inner ? `${t === 'ol' ? `${i + 1}.` : '-'} ${inner}` : '';
      }).filter(Boolean);
      if (lines.length) out.push(lines.join('\n'));
    } else if (t === 'pre') out.push('```\n' + raw(k).replace(/^\n+|\s+$/g, '') + '\n```');
    else if (t === 'blockquote') out.push(blocks(k, base, []).map((b) => b.replace(/^/gm, '> ')).join('\n>\n'));
    else if (t === 'hr') out.push('---');
    else if (t === 'table') {
      const rows = [];
      const walkRows = (x) => x.kids.forEach((c) => { if (typeof c === 'string') return; if (c.tag === 'tr') rows.push(c); else walkRows(c); });
      walkRows(k);
      const cells = rows.map((r) => r.kids.filter((c) => typeof c !== 'string' && /^t[hd]$/.test(c.tag)).map((c) => inline(c, base).trim().replace(/\|/g, '\\|')));
      if (cells.length) {
        const w = Math.max(...cells.map((c) => c.length));
        const row = (c) => `| ${Array.from({ length: w }, (_, i) => c[i] ?? '').join(' | ')} |`;
        out.push([row(cells[0]), row(Array(w).fill('---')), ...cells.slice(1).map(row)].join('\n'));
      }
    } else blocks(k, base, out, depth);
  }
  flush();
  return out;
}

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
let made = 0;
for (const file of walk(dist).filter((f) => f.endsWith('.html') && !f.endsWith('/404.html'))) {
  const html = readFileSync(file, 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/);
  if (!main) continue;
  const url = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]
    || new URL(relative(dist, file).replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, ''), 'https://octapse.invalid/').href;
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const lang = (html.match(/<html[^>]*\blang="([^"]+)"/) || [])[1] || 'en';
  // Tidy spacing outside code blocks: one space, none before punctuation or inside brackets around code.
  const tidy = (b) => (b.startsWith('```') ? b : b.replace(/ {2,}/g, ' ').replace(/ ([,.;:)）。，、])/g, '$1').replace(/([(（]) /g, '$1').replace(/^ +| +$/gm, ''));
  const body = blocks(parse(main[1]), url).map(tidy).join('\n\n').replace(/\n{3,}/g, '\n\n');
  const md = `---\ntitle: ${JSON.stringify(title)}\nurl: ${url}\nlang: ${lang}\nview: Expert\n---\n\n${body}\n`;
  writeFileSync(file.replace(/\.html$/, '.md'), md);
  made++;
}
// Every page that announces a twin (Base.astro) must have one, or the console greeting would name a 404.
const missing = walk(dist).filter((f) => f.endsWith('.html')).flatMap((f) => {
  const href = (readFileSync(f, 'utf8').match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/) || [])[1];
  return href && !existsSync(join(dist, href)) ? [`${relative(dist, f)} → ${href}`] : [];
});
if (missing.length) { console.error(`ERR: Markdown twin missing: ${missing.join(', ')}`); process.exit(1); }
console.log(`ok   Markdown twins written (${made} pages, *.md next to each page)`);
