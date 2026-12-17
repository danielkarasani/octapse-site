# Design system: the Octapse website

Read this before you change any page. It is written for the next person or AI model who updates the site:
- adds release links;
- swaps in screenshots;
- edits copy;
- adds a page.

The aim is that every change keeps the site calm, honest and fast. When a rule here and a request conflict, follow the rule and say why. What the site may *say* is in [BRIEF.md](BRIEF.md).

## 1. The look in one paragraph

**Direction A, "Paper, Ink & Calm Studio."**
- **Light:** warm paper with ink-dark text. **Dark:** a slate charcoal with soft light text.
- **Type:** serif headings, sans body text, monospace for file names and code.
- **Accent:** one salmon accent, used sparingly.
- **Texture:** quiet notebook touches (ruled lines and a red margin line in the hero, a hand-drawn underline under "finds them.", pen strokes in the drawings).
- **No decoration** that does not come from notes, pens or files.

It should feel like a well-kept notebook, not a software landing page.

## 2. Files

| File | Holds | Rule |
|---|---|---|
| `src/styles/tokens.css` | Every colour, font, size, space, radius, border and motion value | The **only** place a hex code or a raw size may appear |
| `src/styles/base.css` | Elements, header, footer, buttons, sections | Uses tokens only |
| `src/styles/components.css` | Hero, entries, tabs, cards, downloads, FAQ, prose, media slots | Uses tokens only |
| `src/styles/illustrations.css` | The drawn app pictures | Uses tokens only; may be deleted once every slot has a real capture |
| `src/config/site.ts` | Gates, slots, navigation | See BRIEF.md §3 |
| `src/data/*.ts`, `releases.json` | Text and links that change often | Edit data, not markup |

**Never add:**
- a CSS framework (Tailwind, Bootstrap), a UI kit or a client framework (React, Vue, Svelte runtime);
- a font file or a font service;
- an icon library.

Astro is the only dependency. A new dependency needs a reason in the commit message, its licence (MIT, Apache-2.0, BSD or MPL only), and its size.

## 3. Colour

All colours are in `tokens.css`. Each is written once as `light-dark(light, dark)`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FAF9F6` | `#15171A` | Page |
| `--bg-elev` | `#F4F1EE` | `#1C1F23` | Cards, panels, footer |
| `--fg` | `#1C1917` | `#E8E6E3` | Body text |
| `--muted` | `#69605C` | `#A3A7AD` | Secondary text (≥ 4.5:1) |
| `--faint` | `#8F8681` | `#7D838B` | Decoration only, never text someone must read |
| `--border` | `#E6E1DD` | `#2B3036` | Hairlines |
| `--accent` | `#B24628` | `#FF856D` | The one accent: primary button, active tab, numbers, wikilinks |
| `--on-accent` | `#FFFFFF` | `#1C1917` | Text on an accent fill |
| `--link` | `#0369A1` | `#38BDF8` | Links in running text |

**Do:**
- One primary (accent-filled) button per screen view.
- Accent for small marks: numbers (`i.`, `ii.`), the active tab line, the scribble, ticks.
- Check contrast: text ≥ 4.5:1, large text and control outlines ≥ 3:1, in **both** themes.

**Don't:**
- Gradients, glows, neon, purple, blur blobs, or glass panels (the header's light blur is the one exception).
- A second accent colour. Green (`--ok`) is only for ✓ marks, yellow (`--mark`) only for highlights.
- Hard-code `#fff` or `#000` in a component: use `--on-accent`, `--fg`, `--bg`.

**Theme:**
- The page follows the system theme.
- The moon button switches it for the current page view only.
- Nothing is stored (BRIEF.md §4), so the next page follows the system again. This is intended.

## 4. Type

| Role | Font | Size token | Notes |
|---|---|---|---|
| Hero h1 | `--serif`, 600 | `--text-h1` (2.3–4.1rem) | Balanced wrapping; ≤ 12 words |
| Page h1 | `--serif`, 600 | clamp 2.1–3.4rem (`.page-head`) | One per page |
| h2 | `--serif`, 600 | `--text-h2` | Section titles |
| h3 | `--serif`, 600 | `--text-h3` | Card and tab titles |
| Body | `--sans` | `--text-base` (17px; 16px on phones) | Line height 1.6, measure ≤ 40em |
| Lede | `--sans` | `--text-lg`, `--muted` | One per page, under the h1 |
| Kicker | `--mono`, uppercase, accent | 0.8rem | Above an h1: 1–4 words |
| Labels, file names, code | `--mono` | `--text-xs`–`--text-sm` | Status labels, `.md` names, keys |

- **Fonts are system fonts.**
  - Serif headings render in Iowan Old Style or Palatino on Apple devices, in URW Palladio or P052 on Linux, and in Palatino Linotype on Windows.
  - Never add a webfont to "fix" this.
- **Italic serif** only for the closing line, the numbers and the hint under the workspace.
- **No all-caps outside the mono kicker and labels.**

## 5. Space, radii, borders, motion

- **Spacing:** the scale `--space-1`…`--space-7` (4px base).
  - Sections use `--space-section` vertically and `--gutter` horizontally.
  - Content max width: `--max-width` (1240px).
- **Radii:**
  - `--radius-sm` (4px): code, keys;
  - `--radius-md` (10px): buttons, file pills;
  - `--radius-lg` (14px): cards, windows, screenshots;
  - pills for tags.
- **Borders:** `--hairline` between sections and around cards. `--rule-strong` (2px ink) only on top of numbered entries.
- **Shadow:** `--shadow` only on the app window, the leading download cards and screenshots.
- **Motion:**
  - the scribble draws once;
  - pen strokes draw once;
  - tab panels rise 6px when the visitor switches;
  - the focus timer counts down only while its tab shows.
  - All of it stops under `prefers-reduced-motion`. **Never:**
    - auto-rotation;
    - parallax;
    - scroll-triggered animation;
    - motion that loops.

## 6. Components and their patterns

- **Section:** a `<section>` directly in `<main>`, separated by one hairline. Start with `.section-head` (h2 + optional one-line p).
- **Page head:** `.page-head`, which holds:
  - a kicker (the page name);
  - an h1 of at most 10 words;
  - a lede of at most 2 lines.
- **Numbered entries** (`.entries`):
  - four (or three, `.three`) columns, each with a 2px ink rule, an italic accent number (`i.`–`iv.`), an h3 and ≤ 45 words;
  - never more than four.
- **Tabs:**
  - WAI-ARIA tabs, one `role="tablist"`, ≤ 4 tabs, labels ≤ 3 words;
  - without JavaScript every panel shows, stacked;
  - the script (`src/scripts/site.ts`) handles every tablist on the page, so a new tablist needs no new code;
  - `data-key` makes `/page#key` open that tab.
- **Ticks list** (`.ticks`): ≤ 8 items, each ≤ 30 words. An optional module carries a `.module-tag` ("Planner module, off by default"); beta features add `.module-tag.beta`.
- **Cards** (`.cards` > `.card` or `a.card`): an h3, ≤ 25 words of text, and an optional `.more` line ("Read the guide →"). A card that is a link is an `<a class="card">`; a card that is not a link has no arrow.
- **Download cards:** generated from `releases.json`; never hand-write one.
  - Leading platforms get `lead: true`.
  - A file without a `url` shows as a dashed pill without a link.
- **Buttons:**
  - `.btn-primary`: one per view, "Download" or "Download for <platform>";
  - `.btn-quiet`: secondary;
  - plain `.text-link` for everything else.
  - Never more than one primary button side by side.
- **FAQ:** `<details>` with a serif `<summary>` question (≤ 12 words) and one paragraph of answer (≤ 50 words). There are 5–7 questions on the home page.
- **Notice** (`.notice`): dashed box, small muted text. Use it only for "Draft" states.
- **Slot** (`.slot`): a dashed placeholder for a value the owner has not given yet.

## 7. Screenshots and video: how to fill a slot

Every picture place is a **slot** named in `src/data/shots.ts`:
- `hero-notes`, `hero-planner` and `hero-visual` (the workspace tabs);
- `feature-notes`, `feature-tasks`, `feature-visual` and `feature-local`.

Until a slot has a real capture, it shows a drawing of the app made from CSS and SVG.

To fill a slot:
1. Capture the real app with the showcase vault (O-40), never a mock-up. Desktop shots come from Fedora KDE; phone and tablet shots come through scrcpy.
2. Export WebP (or AVIF). Keep each image ≤ 150 kB; the hero image may be ≤ 200 kB. Use the window only, with no desktop wallpaper.
3. Put the file in `public/shots/`, for example `public/shots/hero-notes-light.webp`.
4. Set the slot in `src/data/shots.ts`:
   ```ts
   'hero-notes': { src: '/shots/hero-notes-light.webp', srcDark: '/shots/hero-notes-dark.webp',
                   width: 1600, height: 1000, alt: 'A note with tasks and a formula, its file tree on the left.' },
   ```
   - `width` and `height` are the file's real pixel size: they stop the layout from jumping.
   - `alt` says what the picture shows in one sentence.
   - `srcDark` is optional; with it, the dark theme shows the dark capture.
5. Size and aspect: all three hero shots share **one aspect ratio** (16:10 recommended), so switching tabs does not move the page. Feature shots: 4:3 or 16:10, the same within the set.
6. Run `npm run build` and look at `/` in both themes, on a phone and on a desktop.

Once all three hero slots are filled, the line "A drawing of the app…" disappears on its own. Once every slot is filled, `illustrations.css` and the drawings in `Workspace.astro` and `FeatureTabs.astro` can be deleted. The demo that ticks a task can stay only if it is drawn next to the real shot, never on top of it.

**Video** (`trailer` in `shots.ts`, gate `trailer`):
- an MP4 on the site's own domain, with `preload="none"`, a poster, a captions track and a text-version link;
- never YouTube or Vimeo embeds;
- never autoplay with sound.

**Device frames:** our own plain SVG frames only. No maker shapes or logos.

## 8. Copy lengths and voice

| Place | Limit |
|---|---|
| Hero h1 | ≤ 12 words |
| Hero sub-line | ≤ 30 words, 1 sentence |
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
- Plain, concrete English. Short sentences. Say what it does, not how it feels.
- Call the app **"Octapse"** or **"it"**; never "we", except on `/support` and `/privacy`.
- Say **"notes folder"** first; "vault" only in the FAQ and the guides.
- No exclamation marks.
- Never use these words:
  - "AI";
  - "free";
  - "Pro";
  - "open source";
  - "best";
  - "#1";
  - "revolutionary";
  - "blazing";
  - "seamless";
  - "supercharge";
  - "unlock".
- No numbers that are not backed (BRIEF.md §4).
- A feature that is not in the linked release does not appear (use the gates). A Beta feature always carries the Beta tag.
- Never name another app unless `gates.appNames` is on. Put such text in the `named` field (`src/data/features.ts`), or behind `gates.appNames` in markup.

## 9. Common tasks

- **Add release links:** fill `url`, `size` and `sha256` per file in `src/data/releases.json`. Also fill `releaseTag`, `releaseNotes`, `checksumsUrl` and `releasesPage`. Then set `publicDownloads: true` (only once O-19 says the files are public).
- **Turn on Windows:** set `gates.windows = true`. The sub-line, card, FAQ, JSON-LD and page titles follow. Fill the `.exe` entry.
- **Turn on donations:** only after the tax answer (O-46). Set `site.donateUrl` to the Ko-fi page, then `gates.donate = true`. The `/donate` page, its footer link, the sitemap entry and the privacy paragraph follow. Never add a donation link to `/support` or to the home page's text, and never a Ko-fi widget or script (it loads from another site).
- **Add a store badge:** set `store.url` for the platform. Use the store's official badge image only after reading its usage rules, and keep it in `public/`.
- **Add a page:**
  1. Create `src/pages/<name>.astro` with `<Base title description>`, a `.page-head` and sections.
  2. Add it to `footerNav`, and to `nav` only if it is one of the four main destinations.
  3. Add it to `src/pages/sitemap.xml.ts`.
- **Add a FAQ question:** only if a real visitor question shows up. Keep 5–7; remove one if you add one.

## 10. Never

- A form of any kind, an e-mail sign-up, a "notify me" box, or a newsletter.
- A carousel, an auto-advancing tab, a modal or a pop-up.
- A cookie, `localStorage`, `sessionStorage` or an analytics script, even a "privacy-friendly" one, without the owner's decision and a privacy-page update.
- A third-party request: fonts, CDNs, embeds, gravatars or badges loaded from a store's server.
- A fake screenshot, invented testimonial, user count, rating, star, or "trusted by" logo row.
- A pretend interactive editor bigger than today's one task line.
- A heading (`h1`–`h6`), `article`, `aside` or other landmark inside an app drawing: it would enter the page's outline. Use `p` and `div` with a class.
- Radar charts, 3D devices, gradient blobs, glowing borders, or emoji as decoration.
- More than one accent colour, more than one primary button per view, or more than four tabs.

## 11. Before you push

1. `npm run build`: it must pass. It prints each page's HTML + CSS and JavaScript size and fails over budget or on a request to another host.
2. Run `npm run preview`.
   - Look at every changed page at 390px and 1440px width, in light and in dark.
   - Check that nothing scrolls sideways.
3. Use the keyboard. Tab through the page:
   - focus is visible;
   - tabs move with the arrow keys;
   - nothing is reachable only by hover.
4. Read the changed text against §8 and BRIEF.md §4.
