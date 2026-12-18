# Brief: the Octapse website

What this site is for, what it may say, and the limits it must stay inside. The visual rules are in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

Sources (in the app repository `danielkarasani/octapse`, which is private):
- `docs/marketing/WEBSITE_COPY_UNIFIED.md`: the text of every page.
- `docs/marketing/WEBSITE.md`: the plan (hosting, budgets, legal duties, launch).
- Redesign v8 (2026-12-18): preserves Ocean Blue Native Clarity (`#0B69D4` / `#38BDF8`) and restrained amber sparks, restores a compact interactive `<HeroPreview />` and 12-folder `<ProjectShowcase />` (Everyday, Study, Work & Writing, Software & Engineering) onto `/`, adds cursor surface+edge lighting, gentle 3D tilt, magnetic CTAs, and a kinetic 3-ring orbital `<Endframe />`, while rebalancing `/demo` across all disciplines.

When this brief and those files disagree, follow the current live site rules and sync the docs in `danielkarasani/octapse` afterwards.

## 1. Purpose

- **The one job:** a visitor understands in five seconds what Octapse is and gets to a download.
- **Who it is for:**
  - everyday planning, personal projects, recipes, trips, and reading notes;
  - students, writers, and researchers: lecture equations, tablet `.ink.svg` sketches, thesis outlines, and calm focus;
  - software developers, engineers, and economists: architecture docs, maths, tables, microgrids, structural checks, and open vector diagrams;
  - calm-software users: a native Rust core, plain files, crash-safe saves, no account, no streaks, no tracking.
- **Headline:** "Your notes, tasks, and ideas, in plain files you own." (plain-English universal homepage headline; O-13 covers final launch wording).

## 2. Pages

| Route | Content | Source file |
|---|---|---|
| `/` | 8-section homepage: interactive `<HeroPreview />`, 4 philosophy pillar cards, 12-folder `<ProjectShowcase />`, plain-file diff proof card, modular preset preview, 2x2 Explore cards, 8 FAQs, and kinetic orbital `<Endframe />` | `src/pages/index.astro` |
| `/demo` | Dedicated interactive playground: 8-note `<Workspace />`, rebalanced 6-tab `<FieldExplorer />`, `<ModulesSandbox />`, and 6-tab `<AppToolsLab />` + compact Endframe | `src/pages/demo.astro` |
| `/features` | The four feature deep-dive tabs plus the comparison table ("How Octapse compares") and link to `/demo` | `src/pages/features.astro`, `src/data/features.ts`, `src/scripts/features.ts` |
| `/download` | Cards: Linux and Android first, Windows "Later", macOS/iPhone/iPad "After launch" + pre-release notice when downloads aren't live | `src/pages/download.astro`, `src/data/releases.json` |
| `/migrate` | Two neutral ways in; app cards only behind the `appNames` gate | `src/pages/migrate.astro`, `src/data/apps.ts` |
| `/guides/coming-from/<app>` | One guide per app; built only behind the `appNames` gate | `src/pages/guides/coming-from/[app].astro` |
| `/roadmap` | v0.1.0, After v0.1.0, Never + link to `/demo` | `src/pages/roadmap.astro` |
| `/guides`, `/support`, `/privacy`, `/legal`, `404` | Short pages; privacy and legal are drafts with slots | `src/pages/*.astro` |

## 3. Gates: nothing goes live before its condition is met

All switches are in `src/config/site.ts`. Download links are in `src/data/releases.json`.

| Gate | Shows | Turn on only when |
|---|---|---|
| `windows` | "and Windows" in the sub-line, the full Windows card, the FAQ line | Windows has passed its first-boot check on real machines |
| `appNames` | Names of other apps (Obsidian, Logseq, Joplin, UpNote, Bear, Apple Notes, Excalidraw, Nextcloud, Syncthing …), the `/migrate` app cards, the guide pages | The owner decides O-38, and each guide has been checked against the release |
| `releaseFeatures` | Planner, optional modules, repeating tasks, Typst | The linked release contains them; turn it off before go-live if it does not |
| `syncBeta` | Sync lines, marked Beta | The sync module is in the linked release |
| `downloadSizes` | Sizes in the proof list (from `releases.json`) | Sizes are taken from the release notes after the device pass |
| `trailer` | The trailer block (`src/data/shots.ts`) | The trailer exists, with captions and a text version |
| `legalDraft` | "Draft, not checked" on `/privacy` and `/legal` | **Turning it off** needs an Italian lawyer to confirm both texts |
| `site.indexable` | Search engines may index the site | Launch day |
| `releases.publicDownloads` | Direct download links | Owner decision O-19: the release files are public |
| `donate` | The `/donate` page ("Support Octapse", a link to Ko-fi) and its footer link on every page except `/support` | The tax answer (O-46) is in and `site.donateUrl` holds the owner's Ko-fi page. Donations live on the website only, never in the app (O-51, amended 2026-12-17) |

The empty slots in `site.ts` are:
- publisher (O-18);
- address (O-33);
- contact e-mail (O-52);
- Partita IVA (O-46);
- the privacy date;
- the Ko-fi page (`donateUrl`, O-51).

While a slot is empty, the page shows its name in a dashed slot. Never invent a value.

## 4. Hard limits (each one is checked or must be)

- **No data collection:** no forms, no e-mail sign-up, no cookies, no `localStorage` or `sessionStorage`, no analytics, no tracking pixel.
- **No outside requests:** no font service, no CDN, no video embed that loads on its own. Every page loads only from its own domain.
  - `npm run build` fails on a page that loads from another host.
- **JavaScript ≤ 5 kB per page** (gzip). **HTML + CSS ≤ 50 kB per page** (gzip). `npm run build` checks both.
- **Interaction:**
  - no carousels, no auto-rotating content, no pop-ups, no cookie banner, no chat widget;
  - interactive playgrounds live on `/demo`, leaving `/` scannable and calm.
- **Banned words:**
  - no pricing, no "Pro", no "free" (owner decision O-17 is open);
  - no donations, except on `/donate` behind `gates.donate`; never on `/support`, which the store listings link to (Google Play forbids leading to another way to pay);
  - never the word "AI";
  - never "open source" (O-1).
- **Numbers:** no millisecond, megabyte or percentage claim unless the release notes or the app's measurements back it. Write "search 100,000 notes as you type", never a time.
- **Tone:** no exclamation marks outside code. No "best", "#1", "revolutionary", "blazing".
- **Pictures:** no invented quotes, user counts or ratings. No stock photos, no AI images of a UI, no radar charts; only subtle low-opacity accent/dot-grid ambient surface lighting is allowed (no loud neon or rainbow glow gradients).
- **Accessibility:**
  - WCAG 2.2 AA;
  - 44 px touch targets;
  - nothing depends on hover;
  - every page works without JavaScript (tabs become stacked sections);
  - `prefers-reduced-motion` stops all motion.

## 5. Hosting and deployment

- **Live:** https://octapse-site.octapse.workers.dev (since 17 December 2026; hidden from search engines until launch).
- **Host:** Cloudflare Workers static assets. The build command is `npm run build`, the deploy command is `npx wrangler deploy`, and the settings are in `wrangler.jsonc`. Step by step: [DEPLOY.md](DEPLOY.md).
- **URLs:** pages are written as `features.html`, and Cloudflare serves them at `/features`. Unknown paths get `404.html`.
- **Headers:** `public/_headers` sets a content security policy that allows only the site's own files, plus `nosniff`, `no-referrer` and no framing.
- **Domain:** not chosen yet. Set it in `src/config/site.ts` → `url`.
- **CI:** none in this repository on purpose. Every build runs the budget check (WEBSITE.md §9).

## 6. Copy

- The text comes from `WEBSITE_COPY_UNIFIED.md`. Change wording there first, or say why here.
- **German and Italian:** they come later (`/de/`, `/it/`), drafted by AI and reviewed by the owner. The legal pages come first in Italian.
- **The 404 page:** it is the site's one live easter egg.
- **Two more eggs are planned:** `.md` twins of every page, and the console greeting. The greeting names `/index.md`, so it waits for the twins.
