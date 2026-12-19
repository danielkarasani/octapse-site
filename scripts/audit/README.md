# Site audit: accessibility and speed

Three scripts that check the built site in a real browser. They are not part of `npm run build` and
add nothing to `package.json`: they use the Playwright that Claude Code cloud sessions already have
(elsewhere: `npx playwright install chromium`), and axe-core fetched for the run only.

`a11y.cjs` and `layout.cjs` also run on every pull request and push to `main`, as the CI job `audit`
(`.github/workflows/ci.yml`); they exit with an error on any finding, so the pull request shows red.
`perf.cjs` stays a manual check: timings on shared CI machines vary too much to fail a build on.

```bash
npm run build
node scripts/audit/serve.cjs dist 4331   # or any static server with clean URLs
```

| Script | Checks | Pass |
|---|---|---|
| `a11y.cjs` | axe-core (WCAG 2.2 A/AA and best practice) on every page in all five languages: Simple, Expert and dark | "no violations" |
| `layout.cjs` | no sideways scrolling at 320 px wide or with text at 200 % (de, sq, zh, en); a visible focus ring at every Tab stop | no "overflow" lines, 0 stops without a ring |
| `perf.cjs` | 360 px phone, CPU four times slower, fast mobile network, three cold loads per page: requests, kB, FCP, LCP, CLS, blocking time | LCP under 2.5 s, CLS under 0.1, blocking time under 200 ms |

Before `a11y.cjs`, fetch axe-core once: `npm i --no-save axe-core@4`.

The local server sends files uncompressed, so `perf.cjs` shows larger sizes than visitors get: Cloudflare
sends pages compressed (brotli), about 35–40 kB for the home page and the demo.

Last run: 19 December 2026, on 56 pages. Results:
- axe: no violations, after fixing the language-menu name, the language hint's landmark, the demo's heading order and an Albanian download label.
- Layout: no overflow; 64, 73, 29 and 31 focus stops on the pages checked, all with a visible ring.
- Speed: LCP 164–468 ms, CLS 0, blocking time at most 24 ms.
