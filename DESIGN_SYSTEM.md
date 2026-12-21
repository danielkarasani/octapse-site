# Design system: the Octapse website

Read this before you change any page. It is written for the next person or AI model who updates the site:
- adds release links;
- swaps in screenshots;
- edits copy;
- adds a page.

The aim is that every change keeps the site calm, honest and fast. When a rule here and a request conflict, follow the rule and say why. What the site may *say* is in [BRIEF.md](BRIEF.md).

## 1. The look in one paragraph

**Native Clarity & Icon Palette (Redesign v2).**
- **Light:** crisp white (`#FFFFFF`) and cool slate subtle bands (`#F5F7FA`) with deep slate ink (`#0F172A`). **Dark:** deep slate charcoal (`#0D1117` / `#141922`) with soft light text (`#F1F5F9`).
- **Type:** native GNOME/macOS system sans-serif everywhere (`--sans`), monospace (`--mono`) only for file paths, shortcuts, and the plain-file diff view. No serif headings, notebook lines, red margin stripes, or hand-drawn scribbles.
- **Accent:** Icon Ocean Blue (`#0B69D4` light / `#38BDF8` dark), drawn from the app vector icon, paired with the full-colour brand vector icon (`#octapse-icon`) and restrained warm coral-amber (`--spark-fg` / `--spark-bg`) only for `Today` task pills and Beta tags.
- **Visual craft:** clean 1 px borders, generous whitespace, native flat window headers and segmented pills (`Notes` | `Tasks` | `Sketch`).

## 2. Files

| File | Holds | Rule |
|---|---|---|
| `src/styles/tokens.css` | Every colour, font, size, space, radius, border, glow, and motion value | The **only** place a hex code or a raw `rgba()` colour may appear |
| `src/styles/base.css` | Elements, `@view-transition`, sticky glass header, footer, buttons, full-bleed bands, `[data-reveal]`, Simple/Expert visibility (`.only-simple`, `.only-expert`), reduced-motion and print blocks | Uses tokens only |
| `src/styles/components.css` | Shared components across pages: `.seg`, info cards, Endframe base (one version on every page that closes with it), tabs, feature panels, roadmap entries, prose, media slots, switches, raw code blocks | Uses tokens only |
| `src/styles/home.css` | Homepage-only layout loaded by `/`: hero, steps, areas of application, gallery, FAQ | Uses tokens only |
| `src/styles/ambient.css` | Moving light (v10), on every page: hero aurora (`.hero-aura`), sub-page aurora (CSS only, behind every `.page-head`), cursor glow (`#glow`), card spotlight (`[data-spot] > *`), scroll-driven hero parallax and screenshot rise | Uses tokens only; off under reduced motion, coarse pointers, no JS and print |
| `src/styles/endframe.css` | Endframe scene (v10, every page with an Endframe): note graph that draws in, drifting note chips, pointer parallax, logo halo | Uses tokens only; graph drawn complete without JS |
| `src/styles/folders.css`, `src/components/FolderIdeas.astro`, `src/data/folders.ts` | Folder ideas section on `/` (v10): radio-chip filter (CSS `:has()`, no JS), card grid with pointer spotlight | Edit folders in `folders.ts`; tool names only for features the app plan backs |
| `samples/<slug>/`, `samples/de/<slug>/`, `samples/it/<slug>/`, `src/data/samples.ts`, `src/data/zip.ts`, `src/pages/[...lang]/samples/` | Example-folder downloads (v11): each Folder ideas card links `/samples/<slug>.zip` (German and Italian pages: `/de/samples/…`, `/it/samples/…`, with translated notes); `/samples/octapse-examples.zip` holds all of them. Built at build time, no JavaScript shipped | Notes use the app's real syntax (`@due`, `@pri`, `@recur`, board notes, `#status/`, `.ink.svg`); a card's `.md` and `.ink.svg` files must match its folder, and every `[[link]]` must lead to a note of the folder, or the build fails; tips and "Start here" text live in `samples.ts`; `check-rules.mjs` §4 applies the wording rules inside every zip |
| `public/og.jpg`, `public/og-<lang>.jpg`, `public/og/<page>[-<lang>].jpg`, `scripts/og/make-og.cjs` | Link preview cards (Open Graph, 1200 × 630, about 100 kB each): the home card per language, plus own cards for Features, Demo, Download and Contribute (kicker as chip, headline, Simple lede), all generated from the built pages; rerun the script after those texts change. Pages with an own card: `ogPages` in `Base.astro` |
| `src/styles/hero-preview.css` | Interactive homepage HeroPreview frame styles (`Desktop / Tablet / Phone`, live line, freehand ink canvas; loaded only on `/`) | Uses tokens only |
| `src/styles/demo.css`, `features.css`, `download.css` | Route/component-scoped CSS for `/demo` explorer/lab, `/features` compare table, and `DownloadCards` grid | Uses tokens only |
| `src/styles/illustrations.css` | Interactive `/demo` workspace, diagrams, and `/features` mini drawings | Uses tokens only; hero window and feature drawings swap out as real captures fill `src/data/shots.ts` |
| `src/layouts/Base.astro` | Head tags (`theme-color`, `og:image`), skip link, `<Header />`, `<Footer />`, script | Uses `<Logo />` backed by cached transparent `/mark.svg?v=2` and loads lean `core.ts` |
| `src/scripts/core.ts`, `features.ts`, `demo.ts` | Split runtime: shared `core.ts` (~1.5 kB gzip) on all pages; `features.ts` on `/features`; `demo.ts` on `/demo` | Keeps each page's JS near the 5 kB gzip reference target (BRIEF.md §4) without duplicating demo code onto `/` or `/features` |
| `src/config/site.ts` | Gates, slots, navigation | See BRIEF.md §3 |
| `src/i18n/index.ts`, `src/i18n/strings/*.ts`, `src/i18n/data/*.{de,it}.ts`, `src/i18n/GLOSSARY.md` | Languages (v12): `langs`, `translated` (the pages that exist in German and Italian), `langOf(url)`, `localize(href, lang)`, `switchTo(url, lang)`. Text per page as `Dict<T>` = one object per language; `*Html` fields render with `set:html`. German and Italian card data sits beside the English data, keyed by slug or id | English in `src/data/` stays the source. Scripts never hold words: they read `data-*` attributes (`data-one`/`data-other` with `{n}`, `data-on`/`data-off`, `data-tpl`). Follow the glossary for every term |
| `src/data/*.ts`, `releases.json` | Use cases (`usecases.ts`), features, switching apps, release links, shots | Edit data, not markup |
| `scripts/check-budget.mjs`, `check-rules.mjs`, `check-terms.mjs` | Gzip page-weight report (over a reference target = `WARN`, build goes on), build gates for zero foreign hosts, token-only colours and copy rules, and the terms audit against the app's glossaries (`src/i18n/app-terms.json`, refreshed by `scripts/terms/sync-app-terms.mjs`) | Run automatically by `npm run build` |
| `scripts/make-md.mjs` | Markdown twin of every page (`<page>.md` next to `<page>.html`), Expert voice, front matter, no interactive previews (`data-md-skip`); announced in the head and by the console greeting (`core.ts` §8) | Run by `npm run build` right after `astro build`; zero dependencies |

**Never add:**
- a CSS framework (Tailwind, Bootstrap), a UI kit or a client framework (React, Vue, Svelte runtime);
- a font file or a font service;
- an icon library.

Astro is the only dependency. A new dependency needs a reason in the commit message, its licence (MIT, Apache-2.0, BSD or MPL only), and its size.

## 3. Colour

All colours are in `tokens.css`. Each is written once as `light-dark(light, dark)`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#0D1117` | Page background |
| `--bg-subtle` | `#F5F7FA` | `#141922` | Alternating bands, window headers, subtle cards |
| `--bg-elev` | `#FFFFFF` | `#161C26` | Elevated cards and window panels |
| `--fg` | `#0F172A` | `#F1F5F9` | Headings and primary text |
| `--fg-secondary` | `#334155` | `#CBD5E1` | Body copy inside cards/prose |
| `--muted` | `#475569` | `#94A3B8` | Secondary text (≥ 4.5:1) |
| `--border` | `#E2E8F0` | `#252E3D` | Hairlines |
| `--border-strong` | `#CBD5E1` | `#334155` | Window frames and quiet control outlines |
| `--accent` | `#0B69D4` | `#38BDF8` | Primary buttons, active switches/tabs, links, focus outlines |
| `--on-accent` | `#FFFFFF` | `#0B1220` | Text on an `--accent` fill |
| `--spark-bg` / `--spark-fg` | `#FFF3ED` / `#C2410C` | `#2D1B14` / `#FB923C` | `Today` due pills and Beta pills only |

**Do:**
- One primary (accent-filled) button per screen view.
- Keep green (`--ok`) for checkmarks/`Done` pills and warm yellow (`--mark`) for text highlights/ink highlights.
- Check contrast: text ≥ 4.5:1, large text and control outlines ≥ 3:1, in **both** themes.

**Don't:**
- Beige/cream paper backgrounds, terracotta accents, serif headings, notebook rule overlays, or Roman numerals.
- Gradients on buttons/headings, loud neon/purple blur blobs, or glass cards (only the sticky header uses subtle backdrop blur).
- Hard-code `#fff` or `#000` in a component: use `--on-accent`, `--fg`, `--bg`.

**Theme:**
- The page follows the system theme.
- The header theme button switches it for the current page view only.
- Nothing is stored (BRIEF.md §4), so the next page follows the system again. This is intended.

## 4. Type

| Role | Font | Size token | Notes |
|---|---|---|---|
| Hero h1 | `--sans`, 700 | `--text-h1` (2.05–3.05rem) | Balanced wrapping (`max-width: 22ch`); `-0.03em` tracking |
| Page h1 | `--sans`, 700 | clamp 2rem–3rem (`.page-head`) | One per page |
| h2 | `--sans`, 700 | `--text-h2` (1.65–2.25rem) | Section titles, `-0.025em` tracking |
| h3 | `--sans`, 600 | `--text-h3` (1.125rem) | Card and column titles |
| Body | `--sans`, 400 | `--text-base` (16px) | Line height 1.6, measure ≤ 58ch |
| Lede | `--sans`, 400 | `--text-lg` (18px), `--muted` | Under page h1 |
| Kicker / card labels | `--sans`, 600 | 0.8125–0.84375rem, `--accent` | Sentence case, no all-caps |
| File names, code, keys | `--mono` | 0.8125–0.875em | `.md` names, file lines, shortcuts |

- **Fonts are system fonts.** Never add a webfont or font CDN.

## 5. Space, radii, borders, motion

- **Spacing:** `--space-section` vertically and `--gutter` horizontally; content max width `--max-width` (`1120px`).
- **Radii:** `--radius-sm` (`6px`), `--radius-md` (`10px`), `--radius-lg` (`14px`), `--radius-xl` (`16px`), `--radius-pill` (`999px`).
- **Borders:** `--hairline` between sections and cards; `--border-strong` for window frames and interactive buttons/controls.
- **Shadow:** `--shadow-hero` and `--shadow-window` on interactive app frames; `--shadow-card` and `--shadow-lift` on cards and screenshots (`light-dark()` wraps only `<color>` inside each shadow).
- **Motion (v10, owner request 2026-12-18):** reading-progress hairline, entrance reveals (`opacity` + short `translateY`), theme transitions, and, since v10, a slow hero aurora (and a lighter one behind every sub-page's `.page-head`), a soft cursor glow, a pointer-following spotlight inside cards marked `[data-spot]`, gentle pointer parallax and a line-drawing note graph in the Endframe, plus scroll-driven parallax where `animation-timeline` exists. All of it is decoration: nothing depends on it, it only runs for fine pointers with JS, and `prefers-reduced-motion` stops every bit. Still never: 3D tilt, magnetic buttons, spinning orbital rings, or motion that moves text the reader is reading.

## 6. Components and their patterns

- **Audience Mode toggle (`.mode-switch`):** in-memory switch (`html[data-mode="simple" | "expert"]`, defaulting to `simple`) synced across the sticky header and hero. Since 2026-12-19 (owner decision) it and the theme button are remembered from page to page in the same tab through `window.name` (`octapse:t=<theme>;m=<mode>`, written by `core.ts`, read before first paint by the inline head script in `Base.astro`): tab memory only, gone when the tab closes, cleared by the browser on a move to another site. Zero cookies or storage.
- **Language hint (`.lang-hint`):** a full-width `--bg-subtle` band under the header with one link in the offered language and a 44 px hide button (×). Hidden by default; core.ts §7 shows it only when `navigator.languages` names a site language other than the page's. One line, no motion, never a pop-up or overlay.
- **Legal pages in two voices (`/privacy`, `/legal`):** Simple adds plain words around the legal text (a lede, and on `/privacy` an "In short" list marked as a reading aid); Expert adds technical details. The legal text itself is the same in both voices and is never hidden.
- **Footer language line (`.foot-langs`):** the three languages, then "· Help translate Octapse", linking `site.translateUrl`.
- **Donate list (`.donate-list` on `/donate`):** one row per service, a plain text button (the first one primary; all as wide as the longest label, through a subgrid) and a one-line note beside it; on phones the note sits under its button.
- **Unified CTA (`<ActionPair />`):** two even 48px buttons (`Download` + secondary button) centered with `.cta-sub` (`Other platforms (...) · No account, works offline`) directly underneath. Until `releases.json` `publicDownloads` is on, nothing can be downloaded, so the primary button reads `Planned downloads` (`chrome.downloadPlanned`), `core.ts` does not rewrite it per device, the sub-row names the platforms without a link, the Endframe kicker reads `Coming to …` (`chrome.comingTo`), and the Download cards show the version (`v0.1.0`) in place of `Available`. The first release switches all of that back with the one setting.
- **Homepage (`/`):** calm 5-band overview:
  1. `.hero`: `Simple` ↔ `Technical & Power Users` toggle, clear headline/sub-line, `<ActionPair />`, and `<SimpleHeroDemo />` (`Write & Check Off`, `Sketch & Draw`, `Your Folder`) or `<HeroPreview />` in Expert mode.
  2. `#how-it-works`: 3 airy plain-English visual rows in Simple mode (folder diagram, live Today checkboxes, 4 everyday tool toggles); 4-area PKM/Kanban/Eisenhower/optional-modules suite grid + interactive `Weekly-Plan.md` byte-diff card in Expert mode.
  3. `#applications`: single-panel 9-tab `<AreasShowcase />` (`Everyday`, `Education`, `Literature`, `Design & Art`, `Music`, `Creative & Media`, `Business & Careers`, `Software & CS`, `Engineering`) with bespoke SVG vignettes.
  4. `#screenshots`: 3-slot real screenshot placeholder gallery (`<ScreenshotGallery />`: `Desktop · Linux`, `Tablet · Android & Stylus`, `Phone · Android`) backed by `src/data/shots.ts`, plus an honest integration note.
  5. `#faq` + grounded `<Endframe />`: 6 plain-English FAQs + 1 `.only-expert` technical FAQ, followed by a calm static logo tile, `<ActionPair />`, and 4-item inline checkmark rail.
- **Interactive Demo (`/demo`):** `.page-jump` strip, full 8-note `<Workspace />`, rebalanced 6-tab `<FieldExplorer />`, `<ModulesSandbox />`, and 6-tab `<AppToolsLab />`. Two voices, CSS only: Simple adds the plain-English `.notice`, three numbered `.demo-steps` above the workspace, a `.mod-explain` list of what each extra does, and one `.lab-say` line per tool; headings, tab names, jargon labels and field texts (`FieldExplorer` → `s`) come in `.only-simple`/`.only-expert` pairs, and the Typst tab shows everyday templates (Book Review, Trip Guide) in Simple and the engineering ones (Energy Brief, Beam Sheet) in Expert. Text that `demo.ts` writes after a click stays in one voice.
- **Features (`/features`):** `.page-jump` strip, `<FeatureTabs />` (each tab has a Simple voice from `features.ts` → `simple` and the Expert list; jargon labels in the previews come in `.only-simple`/`.only-expert` pairs), a plain `.compare` table in Simple and the full one in Expert, bridge banner to `/demo`, and `<Endframe />` (since v10 every Endframe carries the note graph; pages differ only in headline, sub-line and links).
- **Download (`/download`):** `<DownloadCards />` from `releases.json` (each file note has a Simple voice, `plain` in the component, beside the Expert note from the JSON). The visitor's own system gets one accent frame and a small "Your device" line (`.here`, set by `core.ts`); never a second outline around a card that already has a border. File rows that cannot be downloaded yet are quiet filled rows, not dashed boxes. Then, in Simple mode only, the `.dl-pick` guide "Not sure which one you need?" (device → file, then what to do after installing), and the checksum section in two voices (Simple: what a checksum is and that most people can skip it; Expert: the `sha256sum` steps). `<Endframe />` takes `simpleHeadline` / `simpleSub` for a Simple voice of its message.
- **Migrate (`/migrate`):** two `.info-card` ways in, each in two voices (Simple: "already files" / "inside another app", with export explained as saving a copy; Expert: Markdown files and exports), then in Simple mode only a `.mig-know` "Good to know" list (the other app is not changed, what `.md` means, unzip first, example folders). App cards stay behind `gates.appNames`.
- **Roadmap (`/roadmap`):** three `.info-card` columns (v0.1.0, after v0.1.0, never), each in two voices with the same gates: Simple splits v0.1.0 into the basics, extras you switch on and also included, and names every later item by what it does ("Read PDFs inside Octapse"); Expert keeps the technical names (Typst figure editor, local API, importers).
- **Guides (`/guides`):** three guide cards, each in two voices (Simple: plain words, "Comes with the version it explains."; Expert: the original text), then in Simple mode only a `.guide-start` "New to Octapse?" list pointing to the demo, the example folders and the download page. Per-app guides stay behind `gates.appNames`.
- **Support (`/support`):** two voices. Simple: a plain lede, four numbered `.steps` for writing to us (address, what happened, device, version info), "Your notes stay with you" and a "Before you write" list (guides, download page, demo). Expert: the original contact paragraph plus "A bug report that helps" (steps, expected versus actual, a new empty folder, crash timing).
- **Language picker (`.lang-pick`, `.foot-langs`):** a `<details>` in the header (summary shows EN, DE or IT; the menu lists English, Deutsch, Italiano, each link with `hreflang` and `lang`, the current one `aria-current`) and the same three links in the footer. It works without JavaScript and saves nothing. On a page not yet translated it leads to that language's home page. Each translated page carries `hreflang` alternates and `x-default`.
- **Tabs:** WAI-ARIA tabs (`role="tablist"`), ≤ 4 main tabs (`≤ 6` in Lab/Field switchers). Without JavaScript every panel shows stacked and JS-only buttons hide via `.no-js`.
- **Download cards:** generated from `releases.json`; never hand-write one.
- **FAQ:** `<details>` with sans `<summary>` question (≤ 12 words) and one answer paragraph (≤ 50 words).
- **Notice** (`.notice`): dashed box for "Draft" legal states or pre-release download status. **Slot** (`.slot`): dashed inline placeholder for unfilled owner values.

## 7. Screenshots and video: how to fill a slot

Every picture place is a **slot** named in `src/data/shots.ts`:
- `hero-notes`, `hero-planner` and `hero-visual` (the hero workspace tabs);
- `feature-notes`, `feature-tasks`, `feature-visual` and `feature-local` (`/features`).

Until a slot has a real capture, it shows the interactive HTML/CSS/SVG preview.

To fill a slot:
1. Capture the real app with the showcase vault (O-40), never a mock-up. Desktop shots come from Fedora KDE; phone and tablet shots come through scrcpy.
2. Export WebP (or AVIF). Keep each image ≤ 150 kB; the hero image may be ≤ 200 kB. Use the window only, with no desktop wallpaper.
3. Put the file in `public/shots/`, for example `public/shots/hero-notes-light.webp`.
4. Set the slot in `src/data/shots.ts` with real pixel `width`, `height`, descriptive `alt`, and optional `srcDark`.
5. Keep all three hero shots at the same aspect ratio (`16:10` recommended) so switching tabs does not move the page.
6. Run `npm run build` and check `/` and `/features` in both themes, on mobile and desktop.

Once all three hero slots are filled, `.cap-under` disappears on its own.

**Video** (`trailer` in `shots.ts`, gate `trailer`):
- an MP4 on the site's own domain, with `preload="none"`, a poster, a captions track and a text-version link;
- never YouTube or Vimeo embeds; never autoplay with sound.

## 8. Copy lengths and voice

| Place | Limit |
|---|---|
| Hero h1 | ≤ 12 words |
| Hero sub-line | ≤ 30 words |
| Trust line | ≤ 8 words |
| Page h1 | ≤ 10 words |
| Lede | ≤ 2 lines on desktop (~35 words) |
| Pillar or card text | ≤ 45 words (pillar), ≤ 25 words (card) |
| Tab headline | ≤ 12 words; tab intro ≤ 40 words |
| Tick item | ≤ 30 words |
| FAQ answer | ≤ 50 words |
| Button | ≤ 4 words |
| `<title>` | ≤ 60 characters; description ≤ 155 characters |

**Voice:**
- Plain, concrete English. Short sentences. Lead with what the visitor can do without memorizing syntax or technical internals.
- Call the app **"Octapse"** or **"it"**; never "we", except on `/support` and `/privacy`.
- Say **"plain folder"** or **"notes folder"** first; mention "vault" only in the FAQ and guides.
- No exclamation marks.
- Never use these words: `"AI"`, `"free"`, `"Pro"`, `"open source"`, `"best"`, `"#1"`, `"revolutionary"`, `"blazing"`, `"seamless"`, `"supercharge"`, `"unlock"`.
- No numbers that are not backed (BRIEF.md §4).
- A feature that is not in the linked release does not appear (use the gates). A Beta feature always carries the Beta tag.
- Never name another app unless `gates.appNames` is on.

## 9. Common tasks

- **Add release links:** fill `url`, `size` and `sha256` per file in `src/data/releases.json`, plus `releaseTag`, `releaseNotes`, `checksumsUrl` and `releasesPage`, then set `publicDownloads: true` (O-19).
- **Turn on Windows:** set `gates.windows = true`.
- **Turn on donations:** `gates.donate` is on (owner, 2026-12-19). Paste the owner's page addresses into `site.donate` (Ko-fi, Stripe Payment Link with "customers choose what to pay", PayPal, GitHub Sponsors, Buy Me a Coffee, Liberapay); each button appears with its address, and `/donate` plus its footer link exist once one is filled. Text: `src/i18n/strings/donate.ts`. Plain text buttons only: never a service's logo, widget or script, never a donation link on `/support` or in the home page's text, and no fee numbers (the services change them). Never an IBAN or bank details on a page.
- **Add or change an example folder:** add the card in `src/data/folders.ts` (with a `slug`), its notes and sketches in `samples/<slug>/` (exactly the `.md` and `.ink.svg` files the card lists), and two tips in `src/data/samples.ts`; then the same in German and Italian: the card's text and file names in `src/i18n/data/folders.de.ts` / `.it.ts`, the translated notes in `samples/de/<slug>/` / `samples/it/<slug>/` (same lines and app syntax, `@…(…)` tokens unchanged, tag and `#status/` words consistent within the folder, numbers in that language's notation outside maths), and the tips in each language. Attachments (`.pdf`, `.m4a`) are listed on the card but never shipped. Dates stay in the future and numbers are marked as examples.
- **Translate a page:** move it with `git mv` into `src/pages/[...lang]/`, add `export const getStaticPaths = langPaths`, take every word into `src/i18n/strings/<page>.ts` (English copied unchanged), route links through `localize()`, add the path to `translated` in `src/i18n/index.ts`, and compare the English page's visible text with `main` before pushing. Scripts hold no words: they read them from data attributes the page fills (`data-tpl` with `{n}`-style placeholders, `data-on`/`data-off`, `data-states`), with English fallbacks.
- **Add a page:** create `src/pages/<name>.astro` with `<Base title description>`, `.page-head` and sections; add to `footerNav` (and `nav` only if primary) and `src/pages/sitemap.xml.ts`.

## 10. Never

- Forms, e-mail sign-ups, cookies, `localStorage`, `sessionStorage`, analytics, or third-party requests.
- Carousels (arrows, dots, auto-advance), auto-advancing tabs, modals, pop-ups, fake quotes, user counts, or ratings. Allowed since v10: on phones only, a card grid may become one row you swipe sideways (native scroll and snap, the next card peeking in, nothing auto-moving); desktop keeps the grid (`.fi-grid`, `.shot-grid`).
- Headings (`h1`–`h6`), `article`, `aside`, or landmarks inside app drawings.
- Notebook lines, scribbles, Roman numerals, purple accents, or emoji decoration. Glow gradients only in `ambient.css` and `endframe.css`, built from tokens.

## 11. Before you push

1. `npm run build` must pass locally (fails on any foreign host request; prints `WARN` for a page over the HTML+CSS 50 kB or JS 5 kB gzip reference targets, which is allowed, BRIEF.md §4). CI (`ci.yml`, GitHub's standard hosted runner, see BRIEF.md, CI) runs the same build on every pull request; merge only when it is green.
   - Minifier traps (both shipped broken once): it keeps only the last of `-webkit-backdrop-filter`/`backdrop-filter`, so write the standard one last; and it folds `animation-timeline` into the `animation` shorthand, which browsers reject, so write scroll-driven animations as longhands (`animation-name`, `animation-timing-function`, `animation-fill-mode`, `animation-timeline`).
2. Run `npm run preview` and inspect desktop (`1440px`) and phone (`390px`) in light and dark themes with zero horizontal scroll; for a translated page, also `/de/…` and `/it/…`.
3. Verify keyboard navigation (`Tab`, arrow keys on tabs, visible focus rings).
4. Verify copy against §8 and BRIEF.md §4.
