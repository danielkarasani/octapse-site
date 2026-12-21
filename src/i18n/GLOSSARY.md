# Glossary and rules for the site's translated languages

The site's German (`/de`), Italian (`/it`), Albanian (`/sq`) and Chinese (`/zh`) texts (the last two with their own section below) follow this page, so every page uses the same words.
They are drafted by Claude and reviewed by the owner (BRIEF.md §6). Change a term here first, then on the pages.

## The app's term lists come first

The app's own translations live in the public repository
[octapse-translations](https://github.com/danielkarasani/octapse-translations): `STYLE.md`, `glossary/terms.md`,
`glossary/de.md`, `glossary/it.md`. The site uses the same word for the same thing as the app. Where this page and
those lists differ, the app's lists win; this page only adds the site's own words (Simple, Expert, example folders,
download) and the site's rules. Never write to that repository from here: ask the app's planner.

The build checks this (`scripts/check-terms.mjs`, run by `npm run build`): on German, Italian, Albanian and Chinese
pages, an English term the app translated ("Snapshot" where the app says „Sicherungspunkt“) or a word the app's
glossary rules out ("Tresor", 收件箱) stops the build. It reads `src/i18n/app-terms.json`, a copy of the app's
glossaries; after the app's glossary changes, refresh it with
`node scripts/terms/sync-app-terms.mjs <octapse-translations checkout>`, commit it and fix what the build reports.
Deliberate exceptions (a training log called „Diario“, the GitHub 翻译仓库) are listed with their reason in that script.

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
| Planner (view) | Planer | Pianificatore |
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

Drafted by Claude; not checked by a native speaker yet (owner, 2026-12-21). The app's `glossary/sq.md` comes first, as above.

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

## French (`/fr`)

Drafted by Claude (owner's choice of language, 2026-12-19); not yet read by a native speaker. The app's `glossary/fr.md`
comes first, as above.

- **Address:** infinitives and impersonal sentences where they read naturally ("Télécharger", "Proposer un mot"),
  *vous* otherwise; never *tu*.
- **Typography:** quotes « … »; a no-break space before ":" and a narrow no-break space before ";", "?", "%";
  thousands with a no-break space (100 000), decimal comma. The colon that components add is `colon.fr` (`\u00a0:`).
- **Banned:** "IA", "Pro", "gratuit", "logiciel libre", "meilleur" (also as "better": write "plus juste"),
  "révolution…"; no exclamation marks.
- **Site words:** Simple, Expert → Simple, Expert; Features → Fonctions; Demo → Démo; Download → Téléchargement;
  Migrate → Migrer; Roadmap → Feuille de route; Support → Support; Privacy → Confidentialité; Legal notice → Mentions
  légales; Donate → Faire un don; example folders → dossiers d'exemple; vault → coffre, as the app. "focus" for keyboard
  focus is allowed (a reasoned exception in `scripts/check-terms.mjs`); the app's Focus mode is "concentration".

## Spanish (`/es`)

Drafted by Claude (2026-12-19); not yet read by a native speaker. The app's `glossary/es.md` comes first.

- **Address:** informal *tú* ("Descarga", "Propón"), as the app's Spanish.
- **Typography:** quotes « … », opening ¿ before questions; decimal comma and a space for thousands (40 000 €);
  vocabulary neutral between Spain and Latin America where possible ("computadora u ordenador" once).
- **Banned:** "IA", "Pro", "gratis", "código abierto", "mejor" (also as "better"), "revolucion…"; no "!" and no "¡".
- **Site words:** Simple, Expert → Sencillo, Experto; Features → Funciones; Download → Descargar; Migrate → Migrar;
  Roadmap → Hoja de ruta; Donate → Donar; example folders → carpetas de ejemplo; vault → as the app (never "bóveda").

## Portuguese, Brazil (`/pt`, `lang="pt-BR"`)

Drafted by Claude (2026-12-19); not yet read by a native speaker. The app's `glossary/pt-BR.md` comes first.

- **Address:** implied *você* with imperatives ("Baixe", "Abra"), Brazilian vocabulary (arquivo, celular, baixar).
- **Typography:** quotes “ … ”; decimal comma.
- **Banned:** "IA", "Pro", "grátis", "código aberto", "melhor" (also as "better"); no exclamation marks.
- **Site words:** Simple, Expert → Simples, Especialista; Features → Recursos; Download → Download (page), Baixar
  (button); Roadmap → Roadmap; Donate → Doar; example folders → pastas de exemplo; vault → as the app (never "cofre").
  `# Inbox.md` keeps its name, as the pt-BR glossary says.

## Polish (`/pl`)

Drafted by Claude (2026-12-19); not yet read by a native speaker. The app's `glossary/pl.md` comes first.

- **Address:** informal *ty*; no gendered past tense or "sam" aimed at the reader. Link texts take the case of
  their sentence ("jednego z {przykładowych folderów}"); counts use a form that fits every number ("Zostało na dziś: {n}").
- **Typography:** quotes „…”; decimal comma.
- **Banned:** "AI" / "SI", "Pro", "za darmo", "darmowy", "bezpłatny", "otwartoźródłowy", "najlepszy", "rewolucyjny".
- **Site words:** Simple, Expert → Prosto, Ekspert; Features → Funkcje; Download → Pobierz; Migrate → Przenosiny;
  Roadmap → Plan rozwoju; Support → Pomoc; Privacy → Prywatność; Legal notice → Nota prawna; Donate → Wesprzyj.

## Czech (`/cs`)

Drafted by Claude (2026-12-19); not yet read by a native speaker. The app's `glossary/cs.md` comes first.

- **Address:** informal *ty*, no gendered past tense aimed at the reader.
- **Typography:** quotes „…“; "30,9 %", "40 000 €".
- **Banned:** "AI", "Octapse Pro" / "verze Pro" ("pro" is the Czech word for "for"), "zdarma", "bezplatný",
  "otevřený zdrojový kód", "nejlepší", "revoluční". "nástěnka" is the Kanban board (Kanban nástěnka), never the
  whiteboard (Tabule); the terms check lets a ruled-out word pass when another term uses it.
- **Site words:** Simple, Expert → Jednoduše, Odborně; Features → Funkce; Download → Stáhnout; Migrate → Přechod;
  Roadmap → Plán vývoje; Support → Podpora; Privacy → Soukromí; Legal notice → Právní informace; Donate → Podpořit.

## Turkish (`/tr`)

Drafted by Claude (2026-12-19); not yet read by a native speaker. The app's `glossary/tr.md` comes first.

- **Address:** informal *sen*, bare imperatives. No suffix on a `{placeholder}` or on "Octapse" ("Octapse
  uygulamasını"); placeholders follow a colon or come before a separate word.
- **Typography:** quotes “…”; "%30,9", thousands with a dot (40.000).
- **Banned:** "AI" / "yapay zeka", "Pro", "ücretsiz", "bedava", "açık kaynak", "en iyi", "devrim…".
- **Site words:** Simple, Expert → Basit, Uzman; Features → Özellikler; Download → İndir; Migrate → Geçiş;
  Roadmap → Yol haritası; Support → Destek; Privacy → Gizlilik; Legal notice → Yasal bilgiler; Donate → Bağış yap.

## Japanese (`/ja`)

Drafted by Claude and checked by a second, independent pass (2026-12-19). The app's `glossary/ja.md` comes first.

- **Address:** です/ます, no pronoun for the reader (never あなた).
- **Typography:** full-width 、。：（）「」; no space between Japanese and Latin letters or digits (LinuxとAndroid,
  上限62 kW keeps the space before the unit); no ？ in running text. Lines break at phrase boundaries
  (`word-break: auto-phrase` for `:lang(ja)` in base.css). `colon`, `inParens`, list separators and
  `platformList` follow Chinese rules or the no-space rule.
- **Banned:** "AI" / 人工知能, "Pro", 無料, オープンソース, 最高 / 最良 / 最強, 革命的, シームレス; no "！".
- **Site words:** Simple, Expert → シンプル, エキスパート; Features → 機能; Download → ダウンロード; Migrate → 移行;
  Roadmap → ロードマップ; Support → サポート; Privacy → プライバシー; Legal notice → 運営者情報; Donate → 寄付;
  What's new → 更新情報; Kanban → かんばん (かんばんボード); optional modules → オプションモジュール. App button names are
  given in Japanese inside 「」.

## Russian (`/ru`), Ukrainian (`/uk`)

Drafted by Claude (2026-12-20) from the app's `glossary/ru.md` and `glossary/uk.md`; not yet read by native speakers.

- **Address:** Russian informal-neutral imperatives (Пишите, Скачайте) with «вы» where a pronoun is needed; Ukrainian
  formal «ви», as the app's glossary asks.
- **Typography:** «…» quotes, decimal comma, a space before % and units, non-breaking space for thousands.
- **Tabs:** Russian Заметки / Планировщик / Визуальное; Ukrainian Нотатки / Планувальник / Візуалізації.
- **Banned** (check-rules.mjs): ИИ / ШІ, "AI", "Pro", бесплатно / безкоштовно, открытый / відкритий код, лучший / найкращий; no "!".

## Serbian (`/sr`, Cyrillic, `lang="sr-Cyrl"`), Croatian (`/hr`), Bosnian (`/bs`)

Drafted by Claude (2026-12-20) from the app's `glossary/sr.md`, `hr.md` and `bs.md`; not yet read by native speakers.

- **Address:** informal «ti». Gendered forms aimed at the reader are rephrased; counts and placeholders stand after a
  colon or in brackets, so no case ending depends on a value.
- **Script and words:** Serbian is written in Cyrillic (Белешке / Планер / Визуелно). Croatian uses its own words
  (Bilješke / Planer / Vizualno, sustav, tjedan), Bosnian its own (Bilješke / Planer / Vizuelno, sistem, sedmica, šta).
- **Site words:** Simple, Expert → Једноставно / Jednostavno, Стручно / Stručno.
- **Terms check:** "module" is the accusative plural of the app's word "Modul" in Croatian and Bosnian, so it is a reasoned
  exception in `scripts/check-terms.mjs`.
- **Banned:** "AI", UI / УИ for intelligence, "Pro" (fenced with `\p{L}` so "Proširi" passes), besplatno / бесплатно,
  otvoreni kod, najbolji; no "!".

## Swiss German (`/gsw`)

Drafted by Claude (2026-12-20) from the app's `glossary/gsw.md`; dialect writing has no fixed spelling, so it needs a
native reader most of all.

- **Address:** du. No "ß" (Swiss writing uses "ss"); «…» quotes; decimal comma and ’ for thousands (40’000).
- **One spelling per word:** Lischte, Biispiel, Notize, Wärchzüg, Iigang (Inbox), Sicherigspunkt; tabs Notize / Planer / Grafik.
  Shortcuts read Strg, as on Swiss keyboards.
- **Site words:** Simple, Expert → Eifach, Expert; Donate → Spände; Download → Abelade.
- **Banned:** as German (KI, Pro, gratis, Open Source, beschti); no "!".

## South Tyrolean (`/bar-it`, `lang="bar-IT"`)

Drafted by Claude (2026-12-20) from the app's `glossary/bar-IT.md`; the owner is a native speaker and the first reviewer.

- **Address:** du. „…“ quotes; decimal comma, dot for thousands, as in South Tyrol.
- **Dialect depth:** the glossary's own forms (o for a in its list, Notizn, Aufgobn, Vorlagn, Wochn, "fir", "va", "koa");
  other words stay close to Standard German to keep the text readable. Chosen forms outside the glossary, one spelling
  each: geat, werd, kimmp / kemmen, kennen, ins / insere, eppes, Kastl. Backlinks and Notizordner as the glossary says.
- **Tabs:** Notizn / Planer / Grafik. Site words: Einfach, Experte; Donate → Spendn. The header badge reads BAR.
- **Banned:** as German; no "!".
