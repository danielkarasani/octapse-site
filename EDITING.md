# Change the website yourself

For small changes without an AI: a link, an address, a text, a picture, a file. Each recipe names the file, the words to search for and the lines to change.

**The live site changes 1 to 2 minutes after a change reaches the branch `main`.** If the check finds a mistake, the live site stays as it is.

## 1. The short way, in the browser

1. Open https://github.com/danielkarasani/octapse-site and go to the file named in the recipe.
   - Quicker: press `t` on the repository page and type the file name.
2. Press the pencil ("Edit this file").
3. Press `Ctrl`+`F` and search for the words from the recipe. Many places are marked with `EDIT:`.
4. Change only the text between the quotes `'…'`. Keep the quotes and the comma at the end.
5. Press **Commit changes…** and choose:
   - **Create a new branch … and start a pull request:** the safe way. The checks run first; when they are green, press **Merge pull request**.
   - **Commit directly to the `main` branch:** goes live at once, if the build passes.
6. After 2 minutes, reload the page with `Ctrl`+`Shift`+`R`.

**Something went wrong?** Undo it as [DEPLOY.md](DEPLOY.md) §4, "Roll back to an earlier version", describes.

## 2. Find the right file

| I want to change… | File | Search for |
|---|---|---|
| Contact e-mail | `src/config/site.ts`, then `public/.well-known/security.txt` | `EDIT: contact e-mail` |
| Add the full address on the Legal page | `src/config/site.ts` | `EDIT: registered address` |
| The town on the Legal page | `src/i18n/strings/legal.ts` and `src/i18n/data/legal.<language>.ts` | `seat: '` |
| The link behind the publisher's name (footer, Legal page) | `src/config/site.ts` | `EDIT: the publisher's own website` |
| VAT number (Partita IVA) | `src/config/site.ts` | `vatNumber` |
| Donation links | `src/config/site.ts` | `EDIT: donation links` |
| GitHub links (translations, bug reports) | `src/config/site.ts` | `EDIT: GitHub links` |
| The site's own address (a new domain) | `src/config/site.ts`, then [DEPLOY.md](DEPLOY.md) §6 | `url: 'https` |
| Download links, sizes, checksums | `src/data/releases.json` | `"files"` |
| Store links (Google Play, Flathub) | `src/data/releases.json` | `"store"` |
| Screenshots on the home page | `src/data/shots.ts` and the folder `public/shots/` | `EDIT: screenshots` |
| A new version on What's new | `src/data/changes.ts`, then §5 | `EDIT: new version` |
| Menu and footer words | `src/i18n/strings/chrome.ts` | `nav: {` |
| The app comparison (`/guides/compare`) | `src/data/compare.ts`, §3 "Change the app comparison" | `EDIT: comparison table` |
| Text on a page | §4 | |
| Switch a part on or off | `src/config/site.ts` | `export const gates` |

## 3. Recipes to copy

### Change a link
In `src/config/site.ts`, replace only the address between the quotes:
```ts
kofi: 'https://ko-fi.com/octapse',
```
For a donation service, an empty `''` hides its button.

### Add the full address
In `src/config/site.ts`, delete the two slashes at the start of this line and write the real address:
```ts
// registeredAddress: 'Street and number, 39012 Merano (BZ), Italy',
```
After:
```ts
registeredAddress: 'Via Esempio 1, 39012 Merano (BZ), Italy',
```
It replaces the town on `/legal` in every language. Put the slashes back to return to the town.

### Add a screenshot
1. Save the picture as WebP, at most 150 kB, for example `gallery-phone-light.webp`.
2. On GitHub, open `public/shots/`, then **Add file** › **Upload files**.
3. In `src/data/shots.ts`, delete the line that ends in `null` and the two slashes of the line below it.
4. Set the real `width` and `height` in pixels, and in `alt` say what the picture shows. No dark picture? Delete `srcDark: '…',`.
```ts
'gallery-phone': { src: '/shots/gallery-phone-light.webp', width: 1080, height: 2340, alt: 'A note with a checklist on a phone' },
```

### Add or replace a file, such as a PDF or a CV
The site has no such file today. Files in the folder `public/` appear on the site under the same name.
1. On GitHub, open `public/`, then **Add file** › **Upload files**. Use a name without spaces, for example `cv.pdf`.
2. It is then at `https://octapse-site.octapse.workers.dev/cv.pdf`. Everyone can open it, so leave out what should stay private.
3. To replace it later, upload the new file **with the same name**. No link has to change.
4. To link to it in a text whose name ends in `Html` (§4):
```html
<a href="/cv.pdf">Curriculum vitae (PDF)</a>
```

### Put the download links in after a release
In `src/data/releases.json`, fill the three empty values of each file:
```json
{ "label": ".apk", "note": "phones and tablets", "url": "https://github.com/…", "size": "12 MB", "sha256": "…" }
```
Then set `"publicDownloads": true` at the top. The texts "Planned downloads" and "Coming to" change by themselves.

### Change the app comparison
The table on `/guides/compare` is `src/data/compare.ts`. Each app is one block, from `{` to `},`, in the order the page shows them. Search for `name: "Joplin"` to find an app.

One answer looks like this:
```ts
offline: { value: "Yes", quote: "You can read and write notes without an Internet connection.", url: "https://help.example.com/faq" },
```
| Part | Meaning |
|---|---|
| `value` | The text in the table: short, neutral, no praise and no blame |
| `quote` | The sentence on the maker's page that proves it, copied word for word. It is not shown |
| `url` | The page with that sentence: the "Source" link |
| `also` | Optional second page: `, also: "https://…"` before the closing `}` |

- **Change an answer:** edit `value`, and also `quote` and `url` when the source is another one.
- **No source found:** write `null` in place of `{ … }`, for example `offline: null,`. The page then says "Not stated on the pages read". Never fill in an answer from memory.
- **Hide an app:** put `/*` on a line of its own before the block and `*/` on a line of its own after it. Delete the two marks to show it again.
- **Delete an app:** delete its block, from `{` to `},`.
- **Change the order:** cut the whole block and paste it elsewhere in the list.
- **Add an app:** paste this before the last line `];` and fill it in. All eight answers must be there, each with a source or as `null`:
```ts
  {
    name: "App name",
    facts: {
      storage: { value: "", quote: "", url: "" },
      account: null,
      offline: null,
      sync: null,
      platforms: { value: "", quote: "", url: "" },
      export: null,
      handwriting: null,
      source: null,
    },
  },
```
- **Octapse's own row:** the block `octapse` near the top of the same file.
- **After every check of the sources:** set the day in `checked = '2026-12-24'`. Read all sources again every three months.
- **Headings, columns and the notes on the page:** `src/pages/guides/[compare].astro`.
- **The card on the Guides page:** `compare: {` in `src/i18n/strings/guides.ts` and `src/i18n/data/guides.<language>.ts`. `{n}` is the number of other apps and counts itself.
- **Switch the whole comparison off:** in `src/config/site.ts`, `comparison: false,`. The page, its card and its sitemap entry disappear together.

### Hide something without deleting it
| File ends in | Hide one line | Hide several lines |
|---|---|---|
| `.ts` | `// line` | `/* lines */` |
| `.astro`, in the page part (below the second `---`) | `{/* line */}` | `{/* lines */}` |
| `.css` | `/* line */` | `/* lines */` |
| `.json` | not possible: empty the value, `""` | |

## 4. Change a text on a page

1. Copy a few words of the sentence from the live page.
2. On GitHub, type them into the search box on top, in quotes, and pick this repository. The result is the file.
3. No result? The files are named after the pages:

| Page | English file | Other languages |
|---|---|---|
| Home | `src/i18n/strings/home.ts` | `src/i18n/data/home.<language>.ts` |
| Features | `src/i18n/strings/features.ts`, `src/data/features.ts` | `src/i18n/data/features.<language>.ts` |
| Download | `src/i18n/strings/download.ts` | `src/i18n/data/download.<language>.ts` |
| Roadmap | `src/i18n/strings/roadmap.ts` | `src/i18n/data/roadmap.<language>.ts` |
| Privacy, Legal | `src/i18n/strings/legal.ts` | `src/i18n/data/legal.<language>.ts` |
| Help | `src/i18n/strings/support.ts` | `src/i18n/data/support.<language>.ts` |
| Guides, Migrate, Contribute, Donate, Demo | the file of the same name | the file of the same name |

- **German, Italian, Albanian and Chinese** often stand in the English file, further down, after `de: {`, `it: {`, `sq: {` and `zh: {`. If not, they have their own file like the others.
- **Two versions:** names with `Simple` show on the page, names with `Expert` in its fold-out "Technical details".
- **Leave alone:** words in curly brackets such as `{download}`, and marks such as `<b>…</b>`.
- **An apostrophe** in a text is `’`, not `'`. The straight one ends the text and breaks the build.
- A sentence changed in one language stays as it was in the other 18. Change at least English, German and Italian, and note the rest.

## 5. When several places belong together

| Change | Also change |
|---|---|
| Contact e-mail | `public/.well-known/security.txt` |
| Something the Privacy page describes | the text in every language, and `privacyLastChanged` in `src/config/site.ts` |
| A new version | `src/data/changes.ts`, then its text in `src/i18n/strings/whatsnew.ts` and in every `src/i18n/data/whatsnew.<language>.ts` |
| The big headline on the home page | the link-preview pictures: `node scripts/og/make-og.cjs` on a computer |
| Every year | the date after `Expires:` in `public/.well-known/security.txt` (now 1 December 2027) |

## 6. If the check fails

Open the pull request, press **Details** next to the red cross and read the last lines.

| Message | Meaning |
|---|---|
| `Banned word` | A word the site never uses ([BRIEF.md](BRIEF.md) §4). Choose another. |
| `'!' in visible prose` | An exclamation mark. Use a full stop. |
| `loads from another host` | A picture or script from another website. Upload the file to `public/` instead. Normal links are fine. |
| `Expected "}" but found` or `Unterminated string` | A quote or comma is missing, or a straight `'` stands inside a text. |

On a computer, the same check is `npm run build` ([README.md](README.md)).
