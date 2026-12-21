// Reports each page's weight against the reference targets of BRIEF.md §4: JavaScript 5 kB and HTML + CSS 50 kB
// (gzip, per page). Since 2026-12-19 (owner decision) a page over a target only gets a WARN line; the build goes on.
// The one hard failure: a reference to another host in a page's scripts, styles, images or frames (privacy rule).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url).pathname;
const files = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const all = files(dist);
const gz = (buf) => gzipSync(buf).length;
const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
const scriptBytes = (entry, seen) => {
  const abs = entry.startsWith(dist) ? entry : resolve(dist, entry.slice(1));
  if (seen.has(abs)) return 0;
  seen.add(abs);
  const buf = readFileSync(abs);
  let total = gz(buf);
  for (const m of buf.toString('utf8').matchAll(/import(?:[^"'`]*from)?\s*["'](\.[^"']+)["']/g)) {
    total += scriptBytes(resolve(dirname(abs), m[1]), seen);
  }
  return total;
};
let failed = false;
let over = 0;

for (const page of all.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(page, 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  const inline = [...html.matchAll(/<script(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
  const seen = new Set();
  const js = scripts.reduce((n, s) => n + (s.startsWith('/') ? scriptBytes(s, seen) : 0), gz(Buffer.from(inline)));
  const htmlCss = gz(Buffer.from(html));
  const foreign = [...html.matchAll(/<(?:script|link|img|iframe|video|source|track)[^>]+(?:src|href)="(https?:)?\/\/[^"]+"/g)]
    .filter((m) => !/rel="(canonical|alternate)"/.test(m[0])); // addresses of this page, never loaded
  const name = page.slice(dist.length);
  const notes = [];
  if (js > 5 * 1024) notes.push(`JavaScript ${kb(js)} is over the 5 kB target`);
  if (htmlCss > 50 * 1024) notes.push(`HTML + CSS ${kb(htmlCss)} is over the 50 kB target`);
  const problems = foreign.length ? [`loads from another host: ${foreign.map((m) => m[0]).join(', ')}`] : [];
  const tag = problems.length ? 'FAIL' : notes.length ? 'WARN' : 'ok  ';
  console.log(`${tag} ${name.padEnd(34)} HTML+CSS ${kb(htmlCss).padStart(8)}  JS ${kb(js).padStart(7)}`);
  notes.forEach((n) => console.log(`     ${n} (reference only, the build goes on)`));
  if (notes.length) over++;
  if (problems.length) { failed = true; problems.forEach((p) => console.log(`     ${p}`)); }
}
if (over) console.log(`${over} page(s) over a size target: fine when the extra weight buys something visitors use.`);
if (failed) process.exit(1);
