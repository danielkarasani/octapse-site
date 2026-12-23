# octapse-site

The Octapse website: static pages built with [Astro](https://astro.build), with no client framework and no tracking.

**Live:** https://octapse-site.octapse.workers.dev. Search engines may list it since 19 December 2026, and every push to `main` redeploys it.

## Documentation

| File | Read it when you… |
|---|---|
| [EDITING.md](EDITING.md) | want to change a link, a text, a picture or a file yourself, step by step |
| [DEPLOY.md](DEPLOY.md) | publish, check or roll back the live site; set up Cloudflare or a domain; want to know the costs |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | change how anything looks, swap in screenshots, add a page, or edit copy |
| [BRIEF.md](BRIEF.md) | need to know what the site may say, its pages, the gates (switches) and the hard limits |
| [AGENTS.md](AGENTS.md) | are an AI model working on this repository (short rules, pointing to the files above) |

## Work on the site on your computer

You need [Node.js 22](https://nodejs.org/en/download) and [Git](https://git-scm.com/downloads). On Fedora, install them with:

```bash
sudo dnf install nodejs git
```

1. Get the code:

   ```bash
   git clone https://github.com/danielkarasani/octapse-site.git
   ```

   ```bash
   cd octapse-site
   ```

2. Install the one dependency, Astro:

   ```bash
   npm install
   ```

3. Open a live preview at http://localhost:4321. It reloads when you save a file.

   ```bash
   npm run dev
   ```

4. Before you push, build the real site. It checks the wording rules and outside requests, and reports each page's size against its reference target:

   ```bash
   npm run build
   ```

   To look at the built pages:

   ```bash
   npm run preview
   ```

5. Publish:

   ```bash
   git add -A
   ```

   ```bash
   git commit -m "Describe the change"
   ```

   ```bash
   git push
   ```

   Cloudflare builds and deploys within about two minutes ([DEPLOY.md](DEPLOY.md) §4).

## Where things live

| Change | File |
|---|---|
| Switches (Windows, other apps' names, Beta sync, trailer, legal draft, indexing) | `src/config/site.ts` |
| Publisher, contact e-mail, VAT number (the town on `/legal`: `src/i18n/strings/legal.ts`) | `src/config/site.ts` |
| Download links, sizes and checksums | `src/data/releases.json` |
| Screenshots and the trailer | `src/data/shots.ts` and `public/shots/` |
| Feature texts (home tabs and /features) | `src/data/features.ts` |
| Switching guides (/migrate) | `src/data/apps.ts` |
| Colours, fonts, spacing, motion | `src/styles/tokens.css` |
| Page text | `src/i18n/strings/` and `src/i18n/data/` ([EDITING.md](EDITING.md) §4) |
| Cloudflare settings and security headers | `wrangler.jsonc`, `public/_headers` |
