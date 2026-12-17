# octapse-site

The Octapse website: static pages built with [Astro](https://astro.build), no client framework, no tracking.

```bash
npm install
npm run dev       # local preview with reload, http://localhost:4321
npm run build     # builds dist/ and checks the size and no-third-party budgets
npm run preview   # serves dist/
```

- [BRIEF.md](BRIEF.md): what the site is for, its pages, the gates and the hard limits.
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): the visual rules, components, copy lengths and how to swap in screenshots.
- `src/config/site.ts`: gates and owner slots. `src/data/releases.json`: download links. `src/data/shots.ts`: screenshot slots.

Deploy: Cloudflare Workers static assets, settings in `wrangler.jsonc`; step by step in [DEPLOY.md](DEPLOY.md).
