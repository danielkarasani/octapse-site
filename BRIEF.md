# Brief: the Octapse website

What this site is for, what it may say, and the limits it must stay inside. The visual rules are in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

Sources (in the app repository `danielkarasani/octapse`, which is private):
- `docs/marketing/WEBSITE_COPY_UNIFIED.md`: the text of every page.
- `docs/marketing/WEBSITE.md`: the plan (hosting, budgets, legal duties, launch).
- Redesign v9 (2026-12-18): removes cursor spotlights, 3D tilt, magnetic buttons, and spinning orbital medallions for a calm editorial layout; adds a stateless **Simple (default) ↔ Technical & Power Users** toggle (header + hero, zero storage); restructures `/` into 5 clear bands featuring `<SimpleHeroDemo />`, 3 plain-English steps (or 4-area PKM/Kanban/Eisenhower suite + byte-diff in Expert mode), **9 Areas of Application** (retaining full engineering depth in the `Engineering` tab), and a **3-slot real screenshot placeholder gallery** (`gallery-desktop`, `gallery-tablet`, `gallery-phone`).
- Redesign v10 (2026-12-18, owner request): brings back moving light, calmly and accessibly (cursor glow, card spotlights, hero aurora, scroll effects, a closing note graph; see DESIGN_SYSTEM.md §5); leads with the selling sentence "Your tasks live inside your notes, and Octapse finds them."; adds a **Folder ideas** section (21 example folders in five groups: home and life, study and teaching, work and business, creative, science and tech) so the page speaks to everyone, not only engineers; removes the unbacked "100,000 notes" claim from the hero. Later the same day (owner request) the v10 look reached every page: a lighter aurora behind each `.page-head`, card spotlights on the download, roadmap, migrate, guides and demo-tool grids, and the full note-graph Endframe on every page that has one.
- Example folders v11 (2026-12-18, owner request): every Folder ideas card offers its example folder as a `.zip` (`/samples/<slug>.zip`, all 21 in `/samples/octapse-examples.zip`): real notes in the app's own syntax plus a generated "Start here" note, so a newcomer starts from something that works, not an empty app. Same-site static files: no request to another host, no script.
- Demo in two voices (2026-12-19, owner request): `/demo` gets the same Simple/Expert split as `/features`; Simple explains each part in plain words and swaps the engineering PDF examples for everyday ones, Expert keeps every technical detail (DESIGN_SYSTEM.md §6).
- Language hint (2026-12-19, owner request): when the visitor's browser prefers a site language other than the page's, one quiet line under the header offers the same page in that language, written in it (`LangHint.astro`, core.ts §7). It reads `navigator.languages` only; nothing is stored or sent. Hiding it, following it or choosing a language in the menu ends it for the tab (`;h=0` in `window.name`). Not shown without JavaScript, on the 404 page, or to Traditional Chinese browsers.
- Link previews per language (2026-12-19, owner request): `public/og.jpg` and `og-<lang>.jpg` (1200 × 630) carry the home page's Simple headline, sub-line and "No account" line in each language; every page's `og:image` names its language's card. Made by `scripts/og/make-og.cjs` from the built pages (run by hand after those texts change, not part of the build). Replaces the old English-only `og.png`.
- Per-page link previews (2026-12-19, owner request): Features, Demo, Download and Contribute have their own card in each language (`public/og/<page>.jpg`, `public/og/<page>-<lang>.jpg`) with the page's kicker, headline and Simple lede; every other page keeps the home card. The pages are listed in `ogPages` (`src/layouts/Base.astro`) and `pages` (`scripts/og/make-og.cjs`); the build stops when a named card is missing.
- What's new (2026-12-19, owner request): `/whats-new` in five languages and two voices, from a curated list (`src/data/changes.ts`) rewritten in plain words from the app's release notes (16 published test versions, v0.1.0-m0.1 to m2.16). Each new release adds one entry in every language. Shown only behind the `whatsNew` gate (owner: "Built now, shown later").
- Contribute (2026-12-19, owner request): `/contribute` in five languages and two voices: report a bug or an idea (GitHub issues in the public `octapse-releases` repository, or the project e-mail for people without a GitHub account), help translate (`octapse-translations`), share a folder idea, try test versions (only once `releases.publicDownloads` is true) and tell someone. Plain links, no share buttons. Linked in the footer. Issue templates in `octapse-releases` only with the owner's OK. Chinese "canvas" is 画布 everywhere, as the app's term list (GLOSSARY.md).
- Checks in CI (2026-12-19, owner request): the accessibility and layout audit (`scripts/audit/`) runs on every pull request as the job `audit` and fails it on any finding. The build stops when `/whats-new` and the releases disagree: the linked release (`releases.json` `releaseTag`) must be in `src/data/changes.ts`, newest first, with Simple and Expert points in every language.
- Findable on Google (owner, 2026-12-19, "Yes, switch on now"): `site.indexable` is on before launch. Pages drop `noindex`; `robots.txt` allows crawling, names the sitemap and keeps the Markdown twins out. Example downloads, the 404 page and gated pages (`/whats-new`) stay out. Next: Google Search Console verification (DEPLOY.md §6a).
- Contact and donations live (owner, 2026-12-19): `site.contactEmail` is octapse@proton.me (Support, Contribute, Legal, Privacy, bank transfer on request); `site.donate` holds Ko-fi, Stripe, PayPal, GitHub Sponsors, Buy Me a Coffee and Liberapay, so /donate and its footer link are on (never on /support). Support says "We usually answer within a few days" (`support.replyTime`, in the page's "we" voice).
- Terms check (2026-12-19, owner request): `npm run build` compares the German, Italian, Albanian and Chinese pages with the app's glossaries (copy in `src/i18n/app-terms.json`, refreshed by `scripts/terms/sync-app-terms.mjs`) and stops on an English term the app translated or a word the app rules out (`scripts/check-terms.mjs`, exceptions with reasons there). First run fixed "Undo-Snapshots" (de → Sicherungspunkte), "snapshot" (it → istantanee) and "planner" (it → pianificatore).
- What's new feed (2026-12-19, owner request): an Atom feed per language (`/feed.xml`, `/de/feed.xml`, …) built from the same strings as `/whats-new`, Simple points then Expert points per version. Built now; the page's feed line and the `<link rel="alternate">` in every page head appear only with `gates.whatsNew`. Entry ids are UUIDs from tag and language, so a move to an own domain does not repeat entries in readers. The rules audit checks the feeds' wording too. Bug reports and ideas: issue forms in octapse-releases (`.github/ISSUE_TEMPLATE/`, owner's OK 2026-12-19).
- Accessibility and speed check (2026-12-19, owner request): `scripts/audit/` (axe-core on every page, language and voice; reflow at 320 px and 200 % text; focus rings; phone speed). Fixed: the language menu's name now contains its visible text, the language hint is a labelled landmark, the demo's field headings follow the page order, and an Albanian download label starts with its visible words. Speed needed no change: LCP under 0.5 s on a slowed phone, no layout shift.
- French, Spanish, Portuguese (2026-12-19, owner request): `/fr`, `/es` and `/pt` (pt-BR), the whole site in both voices, legal pages and example folders, drafted by Claude from the app glossaries in octapse-translations; not yet read by native speakers. Next, by the owner's choice: Polish, Czech, Turkish, Japanese; then Serbian, Bosnian, Croatian, Russian, Ukrainian, Swiss German and South Tyrolean once their app glossaries exist.
- Polish, Czech, Turkish, Japanese (2026-12-20, owner request): `/pl`, `/cs`, `/tr` and `/ja`, the whole site in both voices, legal pages and example folders, drafted by Claude from the app glossaries; Japanese also checked by a second, independent pass. Not yet read by native speakers. Japanese lines break at phrase boundaries (`word-break: auto-phrase`).
- Russian, Ukrainian, Serbian, Croatian, Bosnian, Swiss German, South Tyrolean (2026-12-20, owner request): `/ru`, `/uk`, `/sr` (Cyrillic), `/hr`, `/bs`, `/gsw` and `/bar-it`, the whole site in both voices, legal pages and example folders, drafted by Claude from the app glossaries. Not yet read by native speakers; the two dialects most need it. The site now has 19 languages; Contribute counts them itself.
- Draft note (2026-12-20, owner request): translated pages say in the footer that no native speaker has checked them yet, next to the report link; a language leaves the note once the owner adds it to `nativeChecked` (src/i18n/index.ts). Chinese and Japanese name their own system fonts (tokens.css), so Japanese is not drawn with Chinese glyph forms. German and Italian checked by the owner (2026-12-20).
- Claims matched to the app (2026-12-21, owner request after the site audit): until the first public release (`releases.json` `publicDownloads`) no button promises a download: the primary button reads "Planned downloads", the closing kicker "Coming to …", the Download cards show `v0.1.0` in place of "Available" (DESIGN_SYSTEM.md §6); the first release switches this back by itself. Android: Download and Privacy now say what the app does (private app storage, or a folder you choose with Android's "All files access"), so `site.privacyLastChanged` is 2026-12-21. The commands shortcut is Ctrl+P as in the app (was ⌘K, which inserts a link there); the demo opens its command list on Ctrl+P only while the preview has the focus. Removed, because the app has no such thing: the "Tier 1–3" labels and their Expert FAQ, "Zero idle CPU", "local photo deduplication", the shopping list that "writes itself", and "folds German spellings" (the search treats ß as ss; ä stays ä). All 19 languages; German and Italian need the owner's re-read, the others stay drafts.
- Repository started anew (2026-12-21, owner request): the site's source lives in a new repository that keeps the name `danielkarasani/octapse-site`; the one before it is `danielkarasani/octapse-site-archive` (private) and holds the earlier history and the archived versions (DEPLOY.md §4). The Cloudflare Worker and the live address are unchanged.
- Site audit fixes (2026-12-22, owner request): `/legal` names the town the publisher is based in (`seat` in `strings/legal.ts`, per language) instead of an empty address; `/privacy` says how long Cloudflare keeps data in words, and covers e-mail, GitHub reports and the app's optional network parts. The home page has one "who is it for" band (Folder ideas); empty screenshot frames are hidden. Module names are the app's own. The Roadmap names calendar, reminders, app lock, 19 languages and, among what follows, Windows. `/guides` holds the guide "Your notes on every device". "Support" is called "Help" in every language (the address stays `/support`). The demo's field drawings are plain `.svg` files without a compare overlay. All pages share one left edge. `public/.well-known/security.txt` (renew `Expires` each year) and `/favicon.ico` exist.

When this brief and those files disagree, follow the current live site rules and sync the docs in `danielkarasani/octapse` afterwards.

## 1. Purpose

- **The one job:** a visitor understands in five seconds what Octapse is and gets to a download.
- **Who it is for:**
  - everyday planning, personal projects, recipes, trips, and reading notes;
  - education, literature, design & art, music, creative & social media, and humanities readers;
  - business, careers, economics, software developers, and engineers (full engineering depth lives in the dedicated `Engineering` tab and Expert mode);
  - calm-software users: plain files, no account, no streaks, no tracking.
- **Headline (Simple default):** "A quiet place for your notes, checklists, and ideas." (**Expert mode:** "Local-first PKM, tasks, and visual thinking in plain files." — O-13 covers final launch wording.)

## 2. Pages

| Route | Content | Source file |
|---|---|---|
| `/` | 4-band homepage with `Simple` ↔ `Technical & Power Users` toggle: Hero (`<SimpleHeroDemo />` or `<HeroPreview />`), How It Works (3 plain rows or 4-area suite + byte diff), folder ideas (`<FolderIdeas />`), the screenshot gallery (`<ScreenshotGallery />`, hidden until `shots.ts` holds a gallery capture), FAQs, and grounded `<Endframe />` | `src/pages/[...lang]/index.astro` |
| `/demo` | Dedicated interactive playground: 8-note `<Workspace />`, rebalanced 6-tab `<FieldExplorer />`, `<ModulesSandbox />`, and 6-tab `<AppToolsLab />` + note-graph Endframe, each in two voices: Simple (plain words, a three-step "how to try it" guide, everyday examples) and Expert (file formats and specifications) | `src/pages/[...lang]/demo.astro`; text in `src/i18n/strings/{demo,workspace,diagrams,fields,modules,apptools}.ts` |
| `/features` | The four feature tabs and the comparison table, each in two voices: Simple (plain words, a four-question table "How Octapse is different") and Expert (the full technical list and "How Octapse compares"), plus a link to `/demo` | `src/pages/[...lang]/features.astro`, `src/data/features.ts`, `src/i18n/strings/features.ts`, `src/scripts/features.ts` |
| `/download` | Cards: Linux and Android first, Windows and macOS/iPhone/iPad "Soon", system requirements on each card, and until downloads are live a notice that links the news feed and the download repository; in two voices: Simple (plain file notes, a "which one do I need" guide, an optional checksum note) and Expert (package names and `sha256sum` steps) | `src/pages/[...lang]/download.astro`, `src/data/releases.json`, `src/i18n/strings/download.ts` |
| `/migrate` | Two neutral ways in, in two voices (Simple adds a "Good to know" list); app cards only behind the `appNames` gate | `src/pages/[...lang]/migrate.astro`, `src/data/apps.ts`, `src/i18n/strings/migrate.ts` |
| `/guides/coming-from/<app>` | One guide per app; built only behind the `appNames` gate | `src/pages/guides/coming-from/[app].astro` |
| `/roadmap` | v0.1.0, After v0.1.0, Never + link to `/demo`, in two voices (Simple: plain names for every item; Expert: technical names) | `src/pages/[...lang]/roadmap.astro`, `src/i18n/strings/roadmap.ts` |
| `/whats-new` | Every version newest first as a timeline of cards, each in two voices (Simple: two or three plain points; Expert: the technical changes); "Test version" pill on pre-releases. Built always; linked, listed and indexable only behind the `whatsNew` gate | `src/pages/[...lang]/whats-new.astro`, `src/data/changes.ts`, `src/i18n/strings/whatsnew.ts` |
| `/contribute` | Ways to help while the app's code is private: five cards (report, translate, folder ideas, test versions behind `releases.publicDownloads`, tell someone), each in two voices; links to GitHub issues, the translations repository and the example folders | `src/pages/[...lang]/contribute.astro`, `src/i18n/strings/contribute.ts`, `site.issuesUrl` |
| `/feed.xml` | Atom feed of What's new in each language; linked only with `gates.whatsNew` | `src/pages/[...lang]/feed.xml.ts`, `src/data/changes.ts`, `src/i18n/strings/whatsnew.ts` |
| `/guides` | Three guide cards in two voices; Simple adds a "New to Octapse?" list (demo, example folders, download) | `src/pages/[...lang]/guides.astro`, `src/i18n/strings/guides.ts` |
| `/support` | Contact in two voices: Simple numbered steps, Expert bug-report checklist; "Help translate Octapse" links the translations repository | `src/pages/[...lang]/support.astro`, `src/i18n/strings/support.ts` |
| `/donate` | One plain button per donation service with an address in `site.donate`; built only when `donateOn` (gate `donate`) | `src/pages/[...lang]/donate.astro`, `src/i18n/strings/donate.ts` |
| `/privacy`, `/legal`, `404` | Short pages; privacy and legal are drafts with slots. Each has two voices: Simple adds a plain "In short" (privacy) or a plain lede (legal, 404); the legal text itself shows in both voices and is never hidden. Privacy and legal also in German (*Datenschutz*, *Impressum*) and Italian (*Privacy*, *Note legali*); the Italian text is the one meant to become binding. 404 is English | `src/pages/[...lang]/privacy.astro`, `src/pages/[...lang]/legal.astro`, `src/pages/404.astro`; text `src/i18n/strings/legal.ts` |
| `/de/…`, `/it/…` | German and Italian copies of the translated pages, both voices each (step 1: `/`, `/download`, `/support`; step 2: `/features`, `/demo`, `/migrate`, `/roadmap`, `/guides`; `/donate` with its gate). Privacy, Legal, 404 and the `/guides/coming-from/` pages stay English, and links to them lead to the English page | the same `src/pages/[...lang]/` files; text in `src/i18n/` |

## 3. Gates: nothing goes live before its condition is met

All switches are in `src/config/site.ts`. Download links are in `src/data/releases.json`.

| Gate | Shows | Turn on only when |
|---|---|---|
| `windows` | "and Windows" in the sub-line, the full Windows card, the FAQ line | Windows has passed its first-boot check on real machines |
| `appNames` | Names of other apps (Obsidian, Logseq, Joplin, UpNote, Bear, Apple Notes, Excalidraw, Nextcloud, Syncthing …), the `/migrate` app cards, the guide pages | The owner decides O-38, and each guide has been checked against the release |
| `releaseFeatures` | Planner, optional modules, repeating tasks, Typst | The linked release contains them; turn it off before go-live if it does not |
| `syncBeta` | Sync lines, marked Beta | The sync module is in the linked release |
| `downloadSizes` | Sizes in the proof list (from `releases.json`) | Sizes are taken from the release notes after the device pass |
| `whatsNew` | The footer link to `/whats-new`, its sitemap entries, no `noindex` | The first public download (`releases.publicDownloads`) |
| `trailer` | The trailer block (`src/data/shots.ts`) | The trailer exists, with captions and a text version |
| `legalDraft` | "Draft, not checked" on `/privacy` and `/legal` | **Turning it off** needs an Italian lawyer to confirm both texts |
| `site.indexable` | Search engines may index the site | **On** since 2026-12-19, before launch, by the owner's decision |
| `releases.publicDownloads` | Direct download links | Owner decision O-19: the release files are public |
| `donate` | The `/donate` page (in English, German and Italian) with one button per service: Ko-fi, Stripe (shown as "Card · Apple Pay · Google Pay"), PayPal, GitHub Sponsors, Buy Me a Coffee, Liberapay. No IBAN on the page (owner, 2026-12-19): a bank transfer is offered on request by e-mail, a line shown only once `contactEmail` is set. Its footer link reads "Donate" / "Spenden" / "Donare" on every page except `/support` | **On** (owner, 2026-12-19): live as soon as one address in `site.donate` is filled. A service shows only with its address. Donations live on the website only, never in the app |

Until then the line under the download button and the Download page's title name the platforms that follow as "Windows, macOS and iOS soon" (owner, 2026-12-21; `soonLine` in `src/i18n/strings/chrome.ts`); with the `windows` gate on, Windows moves from that line to the first platforms. Before the first public release the title has no "Download" (`titlePlanned`).

Publisher (O-18): filled with the owner's name, Daniel Karasani (owner, 2026-12-19); it shows on `/legal`, `/privacy` and in the footer.

The empty slots in `site.ts` are:
- VAT number;
- the privacy date (an ISO date; each language writes it its own way);
- the donation pages (`site.donate`: Ko-fi, Stripe Payment Link, PayPal, GitHub Sponsors, Buy Me a Coffee, Liberapay; O-51).

While a slot is empty, the page shows its name in a dashed slot. Never invent a value.

## 4. Limits (each one is checked or must be; page weight is a reference target)

- **No data collection:** no forms, no e-mail sign-up, no cookies, no `localStorage` or `sessionStorage`, no analytics, no tracking pixel.
  - The theme and Simple/Expert choices carry from page to page in the same tab through `window.name` only (owner decision 2026-12-19): tab memory, never written to disk, gone when the tab closes. The privacy page's "stores nothing on your device" stays true.
- **No outside requests:** no font service, no CDN, no video embed that loads on its own. Every page loads only from its own domain.
  - `npm run build` fails on a page that loads from another host.
- **Page weight, reference targets (owner decision 2026-12-19):** JavaScript about 5 kB per page (gzip), HTML + CSS about 50 kB per page (gzip). They come from `docs/marketing/WEBSITE.md` §9, where they are an opinion for fast first loads on phones. A page may go over them when the extra weight buys something visitors use; `npm run build` prints a `WARN` line and goes on. Keep pages as light as the feature allows, and load heavy extras only on the page that needs them.
- **Interaction:**
  - no carousels, no auto-rotating content, no pop-ups, no cookie banner, no chat widget;
  - interactive playgrounds live on `/demo`, leaving `/` scannable and calm.
- **Banned words:**
  - no pricing, no "Pro", no "free";
  - no donations, except on `/donate` (shown only when `donateOn` in `site.ts` is true); never on `/support`;
  - never the word "AI";
  - never "open source".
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
- **Domain:** none yet; `site.url` is the workers.dev address (owner, 2026-12-19). A domain later changes only that line.
- **CI:** `.github/workflows/ci.yml` runs `npm run build` (budget and rules checks, WEBSITE.md §9) on every pull request to `main` and every push to `main`, on GitHub's standard hosted runner `ubuntu-latest` (owner decision, 2026-12-18). The repository is private since 2026-12-21, so these minutes count against the GitHub plan's monthly allowance; a public repository pays nothing for them. Never a self-hosted runner (in a public repository, fork pull requests would run a stranger's code on the owner's servers) and never a larger runner (billed even when public). Run `npm run build` locally before every push as well. Cloudflare Workers Builds runs the same build for every push to `main` and keeps the last good version live if it fails.

## 6. Copy

- The text comes from `WEBSITE_COPY_UNIFIED.md`. Change wording there first, or say why here.
- **German and Italian:** live in steps at `/de/` and `/it/`, with a language picker in the header and footer (owner, 2026-12-19). Drafted by Claude, informal *du* / *tu*, reviewed by the owner. Step 1: Home, Download, Support; step 2 (done): Features, Demo, Migrate, Roadmap, Guides; step 3 (done): Privacy and Legal, which change in meaning only in all three languages at once; step 4 (done): the 21 example folders, translated notes in `samples/de/` and `samples/it/` with "Hier starten.md" / "Inizia da qui.md"; app syntax and board column names stay English, as the app is. Terms and rules: `src/i18n/GLOSSARY.md`; the app's term lists in the public `octapse-translations` repository come first (owner, 2026-12-19), and the site only reads that repository. Note names are translated like the app's sample notes (`Wochenplan.md`, `Piano-settimanale.md`).
- **More languages:** Albanian (`/sq`, done: the whole site in both voices, legal pages and example folders; polite *ju* as the app's Albanian; not checked by a native speaker yet, owner 2026-12-21) and Chinese, Simplified (`/zh`, done: the whole site in both voices, legal pages and example folders; informal 你; checked by a second, independent pass), French (`/fr`), Spanish (`/es`) and Portuguese, Brazil (`/pt`) (done, 2026-12-19), Polish (`/pl`), Czech (`/cs`), Turkish (`/tr`) and Japanese (`/ja`, with an independent check) (done, 2026-12-20), Russian (`/ru`), Ukrainian (`/uk`), Serbian in Cyrillic (`/sr`), Croatian (`/hr`), Bosnian (`/bs`), Swiss German (`/gsw`) and South Tyrolean (`/bar-it`) (done, 2026-12-20); none yet read by native speakers, from the same translations repository (owner, 2026-12-19). English stays one version, written in British spelling (owner, 2026-12-19); the app's US/UK split does not carry over to the site. The app itself is English for now, so its button names stay English in the text.
- **The 404 page:** it is the site's one live easter egg, in its Expert voice (`[[this-page]]`). Simple says in plain words that the page is missing. The page is English, with one line per other language leading to its home page; a script leaves only the languages of the visitor’s browser or of the address (without JavaScript all show).
- **Markdown twins and the console greeting** (owner request, 2026-12-19): every page also exists as plain Markdown next to it (`/index.md`, `/features.md`, `/de/features.md`, …), written after the build by `scripts/make-md.mjs` from the page's `<main>` in its Expert voice, with a short front matter (title, url, lang). The interactive previews (`data-md-skip`) are left out. Every page head announces its twin (`<link rel="alternate" type="text/markdown">`), and the browser console greets in the page's language with the twin's address (`core.ts` §8). Twins are served as `text/markdown` with `X-Robots-Tag: noindex` (`public/_headers`) and disallowed in `robots.txt` once the site is indexable; the build stops when a page names a twin that is missing.

## 7. Next steps and owner matters

Not kept in this repository. Ideas for later, the owner's open to-dos and the reasons behind owner decisions live in the app repository (`docs/marketing/WEBSITE_NOTES.md`). Treat this repository as public, also while it is private (since 2026-12-21): it can be made public at any time. Write here only what building the site needs, never legal, tax, money or personal matters.
