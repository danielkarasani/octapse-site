# German, Italian, Albanian and Chinese: glossary and rules

The site's German (`/de`), Italian (`/it`), Albanian (`/sq`) and Chinese (`/zh`) texts (the last two with their own section below) follow this page, so every page uses the same words.
They are drafted by Claude and reviewed by the owner (BRIEF.md §6). Change a term here first, then on the pages.

## The app's term lists come first

The app's own translations live in the public repository
[octapse-translations](https://github.com/danielkarasani/octapse-translations): `STYLE.md`, `glossary/terms.md`,
`glossary/de.md`, `glossary/it.md`. The site uses the same word for the same thing as the app. Where this page and
those lists differ, the app's lists win; this page only adds the site's own words (Simple, Expert, example folders,
download) and the site's rules. Never write to that repository from here: ask the app's planner.

## Rules

- **Address:** informal, *du* in German and *tu* in Italian (owner decision, 2026-12-19). Never *Sie* or *Lei*.
- **Two voices:** Simple is short sentences and everyday words, no jargon; Expert may be precise and technical.
  Translate each voice in its own register; never merge them.
- **Same meaning, natural wording:** translate what a sentence says, not word by word. Keep every fact, number,
  file name syntax and limit exactly; add no claim the English does not make.
- **Banned, as in English (AGENTS.md):** no "KI", "IA" or "AI"; no "kostenlos", "kostenfrei", "gratis", "umsonst",
  "gratuito"; no "Open Source"; no "beste" or "migliore"; no "revolutionär", "rivoluzionario", "nahtlos"; no "Pro"
  as a word (in German write "je" for "per", not "pro"); no exclamation marks; no numbers the English does not have.
- **The app is in English for now.** Names of buttons, menus and settings inside the app stay in English, exactly as
  on screen (Settings › About › Copy version info), with a short note where it helps: "(die App ist vorerst auf
  Englisch)" / "(per ora l'app è in inglese)".
- **Code stays code:** `- [ ]`, `@due(2026-12-20)`, `#status/doing`, `.md`, `.ink.svg`, `.canvas`, `sha256sum`,
  Markdown syntax and file extensions are never translated. Example note names may be translated
  ("Wochenplan.md", "Piano settimanale.md"), as long as they stay plausible file names.
- **Typography:** German quotes „so“, Italian quotes «così» (as the app); German dates "20. Dezember", Italian "20 dicembre";
  decimal comma in both. Keep `·` separators and the `›` menu arrows.
- **Proper names stay:** Octapse, Markdown, PKM, Kanban, Day Queue, KaTeX, Typst, Rust, SQLite FTS5, Linux,
  Android, Windows, Fedora, Ubuntu, Debian, Google Play, Flathub.

## Terms

| English | Deutsch | Italiano |
| --- | --- | --- |
| note | Notiz | nota |
| notes folder, folder | Notizordner, Ordner | cartella delle note, cartella |
| plain files, ordinary files | einfache Dateien, gewöhnliche Dateien | file semplici, file normali |
| checklist | Checkliste | checklist |
| to-do list | To-do-Liste | lista di cose da fare |
| task | Aufgabe | attività |
| due date, due | Fälligkeitsdatum, fällig | scadenza, in scadenza |
| week plan | Wochenplan | piano settimanale |
| Today (view) | Heute | Oggi |
| inbox (quick capture note) | Eingang | Posta in arrivo, in arrivo |
| quick capture | Schnellerfassung, erfassen | Cattura rapida, catturare |
| link, backlink | Link, Rückverweis | link, backlink |
| tag | Tag | tag |
| search, full-text search | Suche, Volltextsuche | ricerca, ricerca a testo completo |
| Ink (the feature) | Handschrift | Inchiostro |
| sketch, drawing (a drawn file) | Skizze, Zeichnung | schizzo, disegno |
| pen, stylus | Stift | penna |
| handwriting (the act) | Handschrift, Zeichnen | scrittura a mano |
| Focus mode | Fokusmodus | Modalità focus |
| command palette, quick switcher | Befehlspalette, Schnellwechsel | Riquadro comandi, Cambio rapido |
| daily note, template, snapshot | Tagesnotiz, Vorlage, Sicherungspunkt | Nota del giorno, Modello, Istantanea |
| keyboard shortcut | `Strg+K` | `Ctrl+K` |
| whiteboard | Whiteboard | lavagna |
| board (Kanban), columns | Kanban-Board, Board | Bacheca Kanban, bacheca; Da fare, In corso, Fatto |
| mind map | Mindmap | mappa mentale |
| maths formula | Matheformel | formula matematica |
| extras you switch on, optional modules | Extras zum Einschalten, optionale Module (Modul) | extra da attivare, moduli facoltativi (Modulo) |
| offline, account, tracking | offline, Konto, Tracking | offline, account, tracciamento |
| example folders | Beispielordner | cartelle di esempio |
| interactive demo | interaktive Demo | demo interattiva |
| Simple, Expert | Einfach, Experte | Semplice, Esperto |
| download (noun), download (verb) | Download, herunterladen | download, scaricare |
| release, version | Release, Version | release, versione |
| checksum | Prüfsumme | checksum |
| export, a copy (of notes) | Export, eine Kopie | esportazione, una copia |
| Eisenhower matrix | Eisenhower-Matrix | matrice di Eisenhower |
| sync | Synchronisierung, synchronisieren | sincronizzazione, sincronizzare |

## Albanian (`/sq`)

Drafted by Claude, checked by the owner (owner, 2026-12-19). The app's `glossary/sq.md` comes first, as above.

- **Address:** polite *ju* with plural verbs ("Shkarkoni", "Hapni"), as the app's Albanian and Albanian software do;
  buttons and short commands use the singular imperative ("Shkarko", "Provo"). This differs from German and Italian
  on purpose: it follows the app.
- **Typography:** quotes „…“; always ë and ç, also in tags of the example notes (`#status/dërguar`); decimal comma,
  thousands with a space (1 200); sentence case.
- **Banned:** "AI" / "IA", "Pro", "falas", "pa pagesë", "burim i hapur" / "kod i hapur", "më i miri" / "më e mira"
  (best), "revolucionar"; no exclamation marks.
- **Site words:** Simple, Expert → „E thjeshtë“, „Ekspert“; example folders → dosjet shembull; interactive demo →
  demo interaktive; Features → Veçoritë; Migrate → Kalimi; Roadmap → Plani (page: Plani i zhvillimit); Support →
  Ndihma; Privacy → Privatësia; Legal notice → Njoftim ligjor; Donate → Dhuroni; offline → pa internet (Simple),
  offline (Expert); stylus → laps elektronik (never "stilolaps", a ballpoint pen); vault → depo, as the app.
- **The app is in English for now:** "(aplikacioni për momentin është në anglisht)".

## Chinese, Simplified (`/zh`, `lang="zh-Hans"`)

Drafted by Claude and checked by a second, independent pass (owner, 2026-12-19). The app's `glossary/zh-Hans.md`
comes first, as above.

- **Address:** informal 你, never 您, as in German and Italian.
- **Typography:** full-width punctuation in prose （，。：；“”（）、）, half-width only inside code, file names and
  aligned note lines; a space between Chinese and Latin letters or numbers ("在 Linux 上", "第 6 条"), none before
  full-width punctuation. Lists that code builds use 、 (demo and features scripts); colons and brackets that
  components add come from `colon` and `inParens` in `src/i18n/index.ts`.
- **Banned:** "AI", "Pro", 人工智能, 免费, 开源, 最好 / 最佳 / 最强, 革命性, 无缝; no exclamation marks, also no "！".
- **Site words:** Simple, Expert → 简单, 专家; Features → 功能; Demo → 演示; Download → 下载; Migrate → 迁移; Roadmap →
  路线图; Guides → 指南; Support → 支持; Privacy → 隐私; Legal notice → 法律声明; Donate → 捐助; example folders →
  示例文件夹; interactive → 交互式; offline → 离线; account → 账号; stylus → 手写笔; canvas (`.canvas`) → 画布 (never 画板); ink → 手写, an `.ink.svg` page → 手写页, the hero drawing pad → 手写板; pinboard → 图钉板; extras →
  附加功能; recipes → 菜谱; Planner → 日程; Inbox → 收集箱; Eisenhower matrix → 四象限; Kanban → 看板; vault → 笔记库,
  as the app.
- **The app is in English for now:** its button names stay English in the text, marked "（英文）" where needed.
