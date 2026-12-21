// Part of the site audit (scripts/audit/README.md): a tiny static server for the built site, with the clean URLs
// and 404 page Cloudflare serves (/demo → demo.html, / → index.html). No dependency; local use and CI only.
//   node scripts/audit/serve.cjs dist 4331
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || 'dist'), port = +(process.argv[3] || 4331);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.zip': 'application/zip', '.xml': 'application/xml', '.txt': 'text/plain', '.md': 'text/markdown; charset=utf-8' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index';
  const f = [p, p + '.html', p + '/index.html'].map((x) => path.join(root, x))
    .find((x) => x.startsWith(root + path.sep) && fs.existsSync(x) && fs.statSync(x).isFile());
  if (!f) { res.writeHead(404, { 'Content-Type': types['.html'] }); return res.end(fs.readFileSync(path.join(root, '404.html'))); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f));
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
