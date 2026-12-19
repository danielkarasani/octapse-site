// Strings of the home page (/, /de, /it, /sq) in every language (src/i18n/index.ts), including the texts its script
// writes after a click (rendered into data-* attributes; {n} is a count, {c} a checkbox mark, {d} a date).
// {where} is the platform list, {sync}, {app}, {tools}, {win} are optional parts the gates add. Fields ending in
// Html may hold <code> and <a href="{...}">; the page fills the links and renders them with set:html.
// The two hero previews: src/i18n/strings/hero.ts.
import type { Dict } from '../index';

type Step = { num: string; h: string; p: string };
type Card = { h: string; pHtml: string; tags: string[] };
type Faq = { q: string; a: string };

type Home = {
  title: string;
  description: string; // {where}
  h1Simple: string;
  subSimple: string;
  h1Expert: string;
  subExpertHtml: string;
  workbench: string; // Expert secondary button
  howH: string;
  howSub: string;
  steps: Step[];
  s1Svg: { folder: string; device1: string; device2: string; files: string[] };
  s2Tasks: string[];
  s2Bar: string;
  s2None: string;
  s2One: string; // {n}
  s2Other: string; // {n}
  s3Group: string;
  s3Tools: string[];
  s3Preview: string;
  s3Label: string;
  s3Core: string[];
  expertH: string;
  expertSub: string;
  cards: Card[];
  checkH: string;
  checkSub: string;
  check1: string; // {sync}
  check1Sync: string;
  check2: string; // {app}
  check2App: string;
  check3: string;
  sizes: string; // {list}
  sizeOn: string; // {size}, {name}
  featuresLink: string;
  disk: {
    file: string;
    tabs: string;
    tab1: string;
    tab2: string;
    noteH: string;
    note: string; // {link}: the linked note, a chip in the preview and [[…]] in the file
    brief: string; // the linked note's name
    tasks: string[];
    done: string;
    dueTitle: string;
    today: string;
    fri: string;
    hint: string;
    status: string;
    statusTpl: string; // {c}, {d}
  };
  trailerH: string;
  captions: string;
  transcript: string;
  foldersKicker: string;
  foldersH: string;
  foldersSub: string;
  appsH: string;
  appsSub: string;
  shotsH: string;
  shotsSub: string;
  faqH: string;
  faqStore: Faq;
  faqMarkdown: Faq;
  faqOpenHtml: Faq; // {migrate}
  faqTools: Faq;
  faqSync: Faq; // {tools}{sync}
  syncApps: string;
  syncAny: string;
  syncBeta: string;
  syncPlanned: string;
  faqPlatformsHtml: Faq; // {win}, {download}
  win: string;
  faqRust: Faq;
  faqTiersHtml: Faq; // {roadmap}
  endSub: string; // {where}
};

export const home: Dict<Home> = {
  en: {
    title: 'Octapse | Calm notes, checklists, and ideas in plain files',
    description: 'A quiet notes and checklists app kept in a normal folder on {where}. Switch to Expert mode for PKM, Kanban, Eisenhower, maths, and engineering tools.',
    h1Simple: 'Your tasks live inside your notes, and Octapse finds them.',
    subSimple: 'Write notes, tick off checklists and plan your week. Everything is saved as ordinary files on your phone or computer, and works offline.',
    h1Expert: 'Local-first PKM, tasks, and visual thinking in plain files.',
    subExpertHtml: 'Markdown notes, inline tasks, Kanban, Eisenhower, Day Queue, KaTeX, Typst (Beta), stylus <code>.ink.svg</code>, and <code>.canvas</code> boards on a native Rust core with SQLite FTS5 full-text search.',
    workbench: 'Open full workbench',
    howH: 'How it works, in three plain steps.',
    howSub: 'No confusing setup, no cloud account, and no hidden format. Everything stays calm until you ask for more.',
    steps: [
      { num: 'Step 01', h: 'Your notes stay in a normal folder.', p: 'Pick any folder on your computer or phone. Every note saves as a readable text file and every sketch saves as a standard image file that opens in any browser.' },
      { num: 'Step 02', h: 'Tasks gather themselves onto one quiet list.', p: 'Add a simple checkbox inside any meeting note, recipe, or reading list. Octapse collects open tasks in Today so you never have to copy them twice.' },
      { num: 'Step 03', h: 'Starts clean. Extra tools stay off until you want them.', p: 'First launch gives you calm writing and checklists. Toggle on a daily planner, tablet sketchbook, pinboard, or maths view whenever a project calls for it.' },
    ],
    s1Svg: { folder: 'My Notes', device1: 'Laptop', device2: '& Phone', files: ['Trip-Plan.md', 'Reading-Notes.md', 'Room-Sketch.svg'] },
    s2Tasks: ['Call dentist before Friday', 'Send draft essay to Anna'],
    s2Bar: 'Today list',
    s2None: 'All done',
    s2One: '{n} open task',
    s2Other: '{n} open tasks',
    s3Group: 'Try optional everyday tools',
    s3Tools: ['Daily Planner', 'Tablet Sketchbook', 'Visual Pinboard', 'Maths & Diagrams'],
    s3Preview: 'Active tools preview',
    s3Label: 'Shown in app:',
    s3Core: ['Notes', 'Checklists'],
    expertH: 'Productivity suite, PKM core, and byte-safe storage.',
    expertSub: 'Every optional module stays off until enabled, loading zero code and creating zero index tables while disabled. Specifications span Tier 1, Tier 2, and Tier 3 modules.',
    cards: [
      {
        h: 'PKM & Fast Editor',
        pHtml: 'Live preview or raw Markdown with CodeMirror 6, bidirectional <code>[[wikilinks]]</code>, embeds, backlinks, unlinked-mention promotion, rename with minimal link updates, GFM tables, footnotes, and <code>Ctrl+J</code> keyboard hint mode.',
        tags: ['SQLite FTS5 (100k notes)', 'Reading View', 'Pop-out panes'],
      },
      {
        h: 'Tasks, Calendar, Kanban & Eisenhower',
        pHtml: 'Parses <code>[ ]</code>, <code>[/]</code>, <code>[x]</code>, <code>[-]</code> with <code>@due(...)</code>, <code>@pri(...)</code>, and recurrence directly from plain notes into Today, manual-order Day Queue, Focus timer (Stopwatch / Pomodoro), <code>#status/</code> Kanban columns, and 2&times;2 Eisenhower views.',
        tags: ['## Time log', 'Quests & heatmap', 'Weekly review'],
      },
      {
        h: 'Visual Thinking & Scientific Specs',
        pHtml: 'Endless pressure-sensitive <code>.ink.svg</code> stylus canvas, <code>.canvas</code> 1.0 boards, offline whiteboard island, tidy-tree mind maps (OPML / <code>.mm</code>), background Rust link graph, lazy KaTeX, and native Rust Typst preview / PDF export (Beta).',
        tags: ['Tier 2–3 modules', 'Zero idle CPU', 'Open formats'],
      },
      {
        h: 'Crash-Safe Architecture & Local Privacy',
        pHtml: 'Native Rust core + system webview (Tauri v2). Atomic temp-and-rename writes, <code>.trash/</code> recovery, pre-operation undo snapshots, EXIF stripping, scheduled local <code>.zip</code> backups, and opt-in WebDAV sync with preconditions (planned Beta).',
        tags: ['Byte-preserving', 'Zero telemetry', 'Works offline'],
      },
    ],
    checkH: 'Check it on your own files.',
    checkSub: 'Toggle a checkbox or due date on the right, then inspect the exact bytes saved to disk.',
    check1: 'No account, no analytics, no crash reports{sync}.',
    check1Sync: ' (sync sends notes only to your server)',
    check2: 'Opens an existing Markdown folder{app} without changing a file.',
    check2App: ', such as an Obsidian vault,',
    check3: 'Never reformats untouched lines, endings, or spacing.',
    sizes: 'Download size: {list}.',
    sizeOn: '{size} on {name}',
    featuresLink: 'Inspect full feature breakdown & comparison →',
    disk: {
      file: 'Weekly-Plan.md',
      tabs: 'Compare note view and disk file',
      tab1: 'How you write it',
      tab2: 'What saves to disk',
      noteH: 'Weekly priorities',
      note: 'Cross-check notes in {link} before Friday review.',
      brief: 'Project-Brief',
      tasks: ['Outline Q1 milestones', 'Review weekly budget and groceries'],
      done: 'Done',
      dueTitle: 'Click to toggle due date',
      today: 'Today',
      fri: 'Fri',
      hint: 'Tick the checkbox or click “Today”, then switch to “What saves to disk”.',
      status: 'Plain text file on disk. Only changed characters update.',
      statusTpl: 'Line 5: [{c}] @due({d}). Rest untouched.',
    },
    trailerH: 'See it in two minutes',
    captions: 'Captions are on.',
    transcript: 'Read the text version',
    foldersKicker: 'Folder ideas',
    foldersH: 'One folder for each part of your life.',
    foldersSub: 'A few of the things people keep in Octapse. Pick a group to see example folders and the files inside them, then download one to start from.',
    appsH: 'Made for whatever you work on.',
    appsSub: 'Pick a field below to see how one plain folder adapts — from literature, design, and music to business and full engineering notebooks.',
    shotsH: 'Real app screenshots, arriving with the final design.',
    shotsSub: 'These slots are reserved for genuine captures from Linux and Android once the interface design is locked.',
    faqH: 'Common questions',
    faqStore: { q: 'Where are my notes stored?', a: 'In a folder you choose on your computer or phone, called a vault, as plain text files. Octapse keeps a search cache separately, so deleting the cache never loses a note.' },
    faqMarkdown: { q: 'Do I need to be technical or know Markdown?', a: 'No. You can type normally, tick checkboxes, insert tables, and pick dates with buttons and menus. Plain-text shortcuts are optional.' },
    faqOpenHtml: { q: 'Can I open my existing notes folder without converting it?', a: 'Yes. Choose the folder on the Welcome screen; Octapse leaves your existing files untouched until you edit one. <a href="{migrate}">How to switch</a>.' },
    faqTools: { q: 'Do extra tools clutter the app or slow it down?', a: 'No. Optional tools such as the planner, sketchbook, pinboard, and diagrams start switched off and load nothing until you turn them on.' },
    faqSync: { q: 'Does it work offline and sync without an account?', a: 'Everything works offline with no account. Because your notes are ordinary files, {tools} works today.{sync}' },
    syncApps: 'Syncthing, Git or any folder sync',
    syncAny: 'any folder sync',
    syncBeta: ' Built-in WebDAV sync is also available as Beta.',
    syncPlanned: ' An optional built-in WebDAV sync is planned too.',
    faqPlatformsHtml: { q: 'Which platforms does it run on?', a: 'Linux and Android, phones and tablets.{win} macOS, iPhone and iPad are planned, with no date yet. <a href="{download}">Download</a>.' },
    win: ' Windows 10 and 11.',
    faqRust: { q: 'Why Rust and Tauri instead of a bundled browser?', a: 'Markdown parsing, SQLite FTS5 indexing across 100,000 notes, graph layout, and atomic writes run in native Rust outside the system webview, avoiding bundled Chromium and Node overhead.' },
    faqTiersHtml: { q: 'How are Tier 1, Tier 2, and Tier 3 features organized?', a: 'Tier 1 covers core local-first files, editor, and search; Tier 2 adds planner, Kanban, Eisenhower, Typst, PDF, and sync; Tier 3 houses visual thinking like ink, whiteboard, and mind maps behind optional modules. See <a href="{roadmap}">Roadmap</a>.' },
    endSub: 'Pick any folder on {where}, write calmly, and switch on extra tools only when a project needs them.',
  },
  de: {
    title: 'Octapse | Notizen, Checklisten, Ideen in einfachen Dateien',
    description: 'Eine ruhige App für Notizen und Checklisten in einem normalen Ordner unter {where}. Im Expertenmodus: PKM, Kanban, Eisenhower, Mathe und Technik.',
    h1Simple: 'Deine Aufgaben stehen in deinen Notizen, und Octapse findet sie.',
    subSimple: 'Schreib Notizen, hak Checklisten ab und plane deine Woche. Alles wird als gewöhnliche Dateien auf deinem Handy oder Computer gespeichert und funktioniert offline.',
    h1Expert: 'Local-first-PKM, Aufgaben und visuelles Denken in einfachen Dateien.',
    subExpertHtml: 'Markdown-Notizen, Aufgaben im Text, Kanban, Eisenhower, Day Queue, KaTeX, Typst (Beta), Stiftskizzen als <code>.ink.svg</code> und <code>.canvas</code>-Boards auf einem nativen Rust-Kern mit Volltextsuche über SQLite FTS5.',
    workbench: 'Ganze Werkbank öffnen',
    howH: 'So funktioniert es, in drei einfachen Schritten.',
    howSub: 'Keine verwirrende Einrichtung, kein Cloud-Konto und kein verstecktes Format. Alles bleibt ruhig, bis du mehr willst.',
    steps: [
      { num: 'Schritt 01', h: 'Deine Notizen bleiben in einem normalen Ordner.', p: 'Wähl einen beliebigen Ordner auf deinem Computer oder Handy. Jede Notiz wird als lesbare Textdatei gespeichert, jede Skizze als gewöhnliche Bilddatei, die jeder Browser öffnet.' },
      { num: 'Schritt 02', h: 'Aufgaben sammeln sich von selbst auf einer ruhigen Liste.', p: 'Setz ein einfaches Kästchen in eine Besprechungsnotiz, ein Rezept oder eine Leseliste. Octapse sammelt offene Aufgaben in Heute, du musst sie also nie doppelt abschreiben.' },
      { num: 'Schritt 03', h: 'Startet aufgeräumt. Zusatzwerkzeuge bleiben aus, bis du sie willst.', p: 'Beim ersten Start gibt es ruhiges Schreiben und Checklisten. Schalte einen Tagesplaner, ein Skizzenbuch fürs Tablet, eine Pinnwand oder eine Matheansicht ein, sobald ein Projekt es braucht.' },
    ],
    s1Svg: { folder: 'Meine Notizen', device1: 'Laptop', device2: '& Handy', files: ['Reiseplan.md', 'Lesenotizen.md', 'Raumskizze.svg'] },
    s2Tasks: ['Vor Freitag beim Zahnarzt anrufen', 'Aufsatzentwurf an Anna schicken'],
    s2Bar: 'Heute-Liste',
    s2None: 'Alles erledigt',
    s2One: '{n} offene Aufgabe',
    s2Other: '{n} offene Aufgaben',
    s3Group: 'Optionale Alltagswerkzeuge ausprobieren',
    s3Tools: ['Tagesplaner', 'Skizzenbuch fürs Tablet', 'Pinnwand', 'Mathe & Diagramme'],
    s3Preview: 'Vorschau der eingeschalteten Werkzeuge',
    s3Label: 'In der App zu sehen:',
    s3Core: ['Notizen', 'Checklisten'],
    expertH: 'Produktivitätspaket, PKM-Kern und bytegenaue Speicherung.',
    expertSub: 'Jedes optionale Modul bleibt aus, bis du es einschaltest; solange es aus ist, lädt es keinen Code und legt keine Indextabellen an. Die Spezifikationen umfassen Module aus Tier 1, Tier 2 und Tier 3.',
    cards: [
      {
        h: 'PKM & schneller Editor',
        pHtml: 'Live-Vorschau oder reines Markdown mit CodeMirror 6, bidirektionale <code>[[wikilinks]]</code>, Einbettungen, Rückverweise, unverlinkte Erwähnungen als Links übernehmen, Umbenennen mit minimalen Link-Änderungen, GFM-Tabellen, Fußnoten und Tastatur-Hinweismodus mit <code>Strg+J</code>.',
        tags: ['SQLite FTS5 (100k Notizen)', 'Leseansicht', 'Abtrennbare Bereiche'],
      },
      {
        h: 'Aufgaben, Kalender, Kanban & Eisenhower',
        pHtml: 'Liest <code>[ ]</code>, <code>[/]</code>, <code>[x]</code>, <code>[-]</code> mit <code>@due(...)</code>, <code>@pri(...)</code> und Wiederholungen direkt aus einfachen Notizen in Heute, die manuell sortierte Day Queue, den Fokus-Timer (Stoppuhr / Pomodoro), Kanban-Spalten nach <code>#status/</code> und 2&times;2-Eisenhower-Ansichten.',
        tags: ['## Time log', 'Quests & Heatmap', 'Wochenrückblick'],
      },
      {
        h: 'Visuelles Denken & Wissenschaft',
        pHtml: 'Endlose druckempfindliche Stiftfläche als <code>.ink.svg</code>, <code>.canvas</code>-1.0-Boards, Offline-Whiteboard als eigene Insel, Mindmaps als aufgeräumter Baum (OPML / <code>.mm</code>), Link-Graph in Rust im Hintergrund, KaTeX erst bei Bedarf geladen und native Typst-Vorschau / PDF-Export in Rust (Beta).',
        tags: ['Module aus Tier 2–3', 'Keine CPU im Leerlauf', 'Offene Formate'],
      },
      {
        h: 'Absturzsichere Architektur & lokaler Datenschutz',
        pHtml: 'Nativer Rust-Kern + System-Webview (Tauri v2). Atomares Schreiben über Temp-Datei und Umbenennen, Wiederherstellung aus <code>.trash/</code>, Undo-Snapshots vor jeder Operation, Entfernen von EXIF-Daten, geplante lokale <code>.zip</code>-Backups und WebDAV-Synchronisierung zum Einschalten, mit Vorbedingungen (Beta geplant).',
        tags: ['Bytegenau', 'Keine Telemetrie', 'Funktioniert offline'],
      },
    ],
    checkH: 'Prüf es an deinen eigenen Dateien.',
    checkSub: 'Schalte rechts ein Kästchen oder ein Fälligkeitsdatum um und sieh dir dann genau die Bytes an, die gespeichert werden.',
    check1: 'Kein Konto, keine Analyse, keine Absturzberichte{sync}.',
    check1Sync: ' (die Synchronisierung schickt Notizen nur an deinen Server)',
    check2: 'Öffnet einen vorhandenen Markdown-Ordner{app}, ohne eine Datei zu ändern.',
    check2App: ', etwa einen Obsidian-Vault',
    check3: 'Formatiert nie unberührte Zeilen, Zeilenenden oder Abstände um.',
    sizes: 'Downloadgröße: {list}.',
    sizeOn: '{size} für {name}',
    featuresLink: 'Alle Funktionen im Detail und im Vergleich →',
    disk: {
      file: 'Wochenplan.md',
      tabs: 'Notizansicht und gespeicherte Datei vergleichen',
      tab1: 'Wie du schreibst',
      tab2: 'Was gespeichert wird',
      noteH: 'Prioritäten der Woche',
      note: 'Notizen in {link} vor dem Rückblick am Freitag abgleichen.',
      brief: 'Projektbriefing',
      tasks: ['Meilensteine für Q1 skizzieren', 'Wochenbudget und Einkäufe prüfen'],
      done: 'Erledigt',
      dueTitle: 'Klicken, um das Fälligkeitsdatum zu wechseln',
      today: 'Heute',
      fri: 'Fr',
      hint: 'Hak das Kästchen ab oder klick auf „Heute“ und wechsle dann zu „Was gespeichert wird“.',
      status: 'Einfache Textdatei auf der Festplatte. Nur geänderte Zeichen werden neu geschrieben.',
      statusTpl: 'Zeile 5: [{c}] @due({d}). Der Rest bleibt unverändert.',
    },
    trailerH: 'Octapse in zwei Minuten',
    captions: 'Untertitel sind eingeschaltet.',
    transcript: 'Textfassung lesen',
    foldersKicker: 'Ordner-Ideen',
    foldersH: 'Ein Ordner für jeden Bereich deines Lebens.',
    foldersSub: 'Ein paar Dinge, die Leute in Octapse aufbewahren. Wähl eine Gruppe, um Beispielordner und die Dateien darin zu sehen, und lade einen als Startpunkt herunter.',
    appsH: 'Gemacht für alles, woran du arbeitest.',
    appsSub: 'Wähl unten ein Gebiet und sieh, wie sich ein einfacher Ordner anpasst – von Literatur, Design und Musik bis zu Business und kompletten Technik-Notizbüchern.',
    shotsH: 'Echte Screenshots der App kommen mit dem fertigen Design.',
    shotsSub: 'Diese Plätze sind für echte Aufnahmen unter Linux und Android reserviert, sobald das Design der Oberfläche feststeht.',
    faqH: 'Häufige Fragen',
    faqStore: { q: 'Wo werden meine Notizen gespeichert?', a: 'In einem Ordner deiner Wahl auf deinem Computer oder Handy, dem sogenannten Vault, als einfache Textdateien. Octapse hält einen Suchcache getrennt davon, deshalb geht beim Löschen des Caches nie eine Notiz verloren.' },
    faqMarkdown: { q: 'Muss ich mich mit Technik oder Markdown auskennen?', a: 'Nein. Du kannst ganz normal tippen, Kästchen abhaken, Tabellen einfügen und Daten über Knöpfe und Menüs wählen. Kürzel im Klartext sind freiwillig.' },
    faqOpenHtml: { q: 'Kann ich meinen bisherigen Notizordner öffnen, ohne ihn umzuwandeln?', a: 'Ja. Wähl den Ordner im Startbildschirm (Welcome); Octapse lässt deine vorhandenen Dateien unberührt, bis du eine bearbeitest. <a href="{migrate}">So steigst du um</a>.' },
    faqTools: { q: 'Machen Zusatzwerkzeuge die App unübersichtlich oder langsam?', a: 'Nein. Optionale Werkzeuge wie Planer, Skizzenbuch, Pinnwand und Diagramme sind anfangs ausgeschaltet und laden nichts, bis du sie einschaltest.' },
    faqSync: { q: 'Funktioniert es offline und synchronisiert es ohne Konto?', a: 'Alles funktioniert offline und ohne Konto. Weil deine Notizen gewöhnliche Dateien sind, funktioniert {tools} schon heute.{sync}' },
    syncApps: 'Syncthing, Git oder jede Ordner-Synchronisierung',
    syncAny: 'jede Ordner-Synchronisierung',
    syncBeta: ' Die eingebaute WebDAV-Synchronisierung gibt es außerdem als Beta.',
    syncPlanned: ' Eine optionale eingebaute WebDAV-Synchronisierung ist ebenfalls geplant.',
    faqPlatformsHtml: { q: 'Auf welchen Plattformen läuft es?', a: 'Linux und Android, auf Handys und Tablets.{win} macOS, iPhone und iPad sind geplant, noch ohne Termin. <a href="{download}">Download</a>.' },
    win: ' Windows 10 und 11.',
    faqRust: { q: 'Warum Rust und Tauri statt eines mitgelieferten Browsers?', a: 'Markdown-Parsing, die Indexierung mit SQLite FTS5 über 100.000 Notizen, das Graph-Layout und atomares Schreiben laufen in nativem Rust außerhalb der System-Webview, ohne den Ballast eines mitgelieferten Chromium und Node.' },
    faqTiersHtml: { q: 'Wie sind die Funktionen in Tier 1, Tier 2 und Tier 3 aufgeteilt?', a: 'Tier 1 umfasst den Kern: Local-first-Dateien, Editor und Suche; Tier 2 bringt Planer, Kanban, Eisenhower, Typst, PDF und Synchronisierung; Tier 3 enthält visuelles Denken wie Stiftskizzen, Whiteboard und Mindmaps in optionalen Modulen. Siehe <a href="{roadmap}">Roadmap</a>.' },
    endSub: 'Wähl einen beliebigen Ordner unter {where}, schreib in Ruhe und schalte Zusatzwerkzeuge erst ein, wenn ein Projekt sie braucht.',
  },
  it: {
    title: 'Octapse | Note, checklist e idee in file semplici',
    description: 'Un’app tranquilla per note e checklist, in una normale cartella su {where}. In modalità Esperto: PKM, Kanban, Eisenhower, matematica e ingegneria.',
    h1Simple: 'Le tue attività stanno nelle tue note, e Octapse le trova.',
    subSimple: 'Scrivi note, spunta le checklist e pianifica la settimana. Tutto si salva come file normali sul telefono o sul computer, e funziona offline.',
    h1Expert: 'PKM local-first, attività e pensiero visivo in file semplici.',
    subExpertHtml: 'Note Markdown, attività nel testo, Kanban, Eisenhower, Day Queue, KaTeX, Typst (Beta), schizzi a penna <code>.ink.svg</code> e bacheche <code>.canvas</code> su un nucleo nativo in Rust con ricerca a testo completo SQLite FTS5.',
    workbench: 'Apri l’area di lavoro completa',
    howH: 'Come funziona, in tre semplici passi.',
    howSub: 'Nessuna configurazione complicata, nessun account cloud, nessun formato nascosto. Tutto resta tranquillo finché non chiedi di più.',
    steps: [
      { num: 'Passo 01', h: 'Le tue note restano in una cartella normale.', p: 'Scegli una cartella qualsiasi sul computer o sul telefono. Ogni nota si salva come file di testo leggibile e ogni schizzo come normale file immagine, che si apre in qualsiasi browser.' },
      { num: 'Passo 02', h: 'Le attività si raccolgono da sole in un’unica lista tranquilla.', p: 'Aggiungi una semplice casella in una nota di riunione, in una ricetta o in una lista di letture. Octapse raccoglie le attività aperte in Oggi, così non devi mai copiarle due volte.' },
      { num: 'Passo 03', h: 'Parte in ordine. Gli strumenti extra restano spenti finché non li vuoi.', p: 'Al primo avvio hai solo scrittura tranquilla e checklist. Attiva un planner giornaliero, un album da disegno per tablet, una bacheca o una vista per la matematica quando un progetto lo richiede.' },
    ],
    s1Svg: { folder: 'Le mie note', device1: 'Portatile', device2: 'e telefono', files: ['Viaggio.md', 'Note-lettura.md', 'Schizzo-stanza.svg'] },
    s2Tasks: ['Chiamare il dentista prima di venerdì', 'Mandare la bozza del saggio ad Anna'],
    s2Bar: 'Lista Oggi',
    s2None: 'Tutto fatto',
    s2One: '{n} attività aperta',
    s2Other: '{n} attività aperte',
    s3Group: 'Prova gli strumenti facoltativi di tutti i giorni',
    s3Tools: ['Planner giornaliero', 'Album per tablet', 'Bacheca visiva', 'Matematica e diagrammi'],
    s3Preview: 'Anteprima degli strumenti attivi',
    s3Label: 'Visibili nell’app:',
    s3Core: ['Note', 'Checklist'],
    expertH: 'Suite di produttività, nucleo PKM e salvataggio fedele al byte.',
    expertSub: 'Ogni modulo facoltativo resta spento finché non lo attivi; da spento non carica codice e non crea tabelle di indice. Le specifiche coprono i moduli Tier 1, Tier 2 e Tier 3.',
    cards: [
      {
        h: 'PKM ed editor veloce',
        pHtml: 'Anteprima dal vivo o Markdown grezzo con CodeMirror 6, <code>[[wikilinks]]</code> bidirezionali, incorporamenti, backlink, menzioni non collegate trasformate in link, rinomina con aggiornamento minimo dei link, tabelle GFM, note a piè di pagina e modalità suggerimenti da tastiera con <code>Ctrl+J</code>.',
        tags: ['SQLite FTS5 (100k note)', 'Vista di lettura', 'Riquadri separabili'],
      },
      {
        h: 'Attività, calendario, Kanban ed Eisenhower',
        pHtml: 'Legge <code>[ ]</code>, <code>[/]</code>, <code>[x]</code>, <code>[-]</code> con <code>@due(...)</code>, <code>@pri(...)</code> e ricorrenze direttamente dalle note semplici e li porta in Oggi, nella Day Queue in ordine manuale, nel timer Focus (cronometro / Pomodoro), nelle colonne Kanban per <code>#status/</code> e nelle viste di Eisenhower 2&times;2.',
        tags: ['## Time log', 'Quest e heatmap', 'Revisione settimanale'],
      },
      {
        h: 'Pensiero visivo e strumenti scientifici',
        pHtml: 'Tela infinita sensibile alla pressione per la penna in <code>.ink.svg</code>, bacheche <code>.canvas</code> 1.0, lavagna offline come isola a sé, mappe mentali ad albero ordinato (OPML / <code>.mm</code>), grafo dei collegamenti in Rust in background, KaTeX caricato su richiesta e anteprima Typst / esportazione PDF nativa in Rust (Beta).',
        tags: ['Moduli Tier 2–3', 'Zero CPU a riposo', 'Formati aperti'],
      },
      {
        h: 'Architettura a prova di crash e privacy locale',
        pHtml: 'Nucleo nativo in Rust + webview di sistema (Tauri v2). Scritture atomiche con file temporaneo e rinomina, recupero da <code>.trash/</code>, snapshot di annullamento prima di ogni operazione, rimozione dei dati EXIF, backup locali <code>.zip</code> programmati e sincronizzazione WebDAV da attivare, con precondizioni (Beta prevista).',
        tags: ['Fedele al byte', 'Zero telemetria', 'Funziona offline'],
      },
    ],
    checkH: 'Verificalo sui tuoi file.',
    checkSub: 'Cambia una casella o una scadenza qui a destra, poi guarda i byte esatti salvati su disco.',
    check1: 'Nessun account, nessuna analisi, nessun report di crash{sync}.',
    check1Sync: ' (la sincronizzazione invia le note solo al tuo server)',
    check2: 'Apre una cartella Markdown esistente{app} senza modificare alcun file.',
    check2App: ', come un vault di Obsidian,',
    check3: 'Non riformatta mai righe, fine riga o spazi che non hai toccato.',
    sizes: 'Dimensione del download: {list}.',
    sizeOn: '{size} su {name}',
    featuresLink: 'Tutte le funzioni nel dettaglio e a confronto →',
    disk: {
      file: 'Piano-settimanale.md',
      tabs: 'Confronta la vista della nota e il file su disco',
      tab1: 'Come la scrivi',
      tab2: 'Cosa si salva su disco',
      noteH: 'Priorità della settimana',
      note: 'Confronta le note in {link} prima della revisione di venerdì.',
      brief: 'Brief-progetto',
      tasks: ['Abbozzare le milestone del Q1', 'Rivedere budget settimanale e spesa'],
      done: 'Fatto',
      dueTitle: 'Clicca per cambiare la scadenza',
      today: 'Oggi',
      fri: 'Ven',
      hint: 'Spunta la casella o clicca su «Oggi», poi passa a «Cosa si salva su disco».',
      status: 'File di testo semplice su disco. Si aggiornano solo i caratteri cambiati.',
      statusTpl: 'Riga 5: [{c}] @due({d}). Il resto non cambia.',
    },
    trailerH: 'Octapse in due minuti',
    captions: 'I sottotitoli sono attivi.',
    transcript: 'Leggi la versione testuale',
    foldersKicker: 'Idee per cartelle',
    foldersH: 'Una cartella per ogni parte della tua vita.',
    foldersSub: 'Alcune delle cose che le persone tengono in Octapse. Scegli un gruppo per vedere le cartelle di esempio e i file che contengono, poi scaricane una da cui partire.',
    appsH: 'Pensato per qualunque cosa tu faccia.',
    appsSub: 'Scegli un ambito qui sotto e guarda come si adatta una semplice cartella: dalla letteratura, dal design e dalla musica fino al business e ai quaderni di ingegneria completi.',
    shotsH: 'Gli screenshot reali dell’app arrivano con il design definitivo.',
    shotsSub: 'Questi spazi sono riservati a catture reali da Linux e Android, appena il design dell’interfaccia sarà definitivo.',
    faqH: 'Domande frequenti',
    faqStore: { q: 'Dove vengono salvate le mie note?', a: 'In una cartella che scegli tu sul computer o sul telefono, chiamata vault, come file di testo semplice. Octapse tiene a parte una cache per la ricerca, quindi cancellarla non fa mai perdere una nota.' },
    faqMarkdown: { q: 'Devo essere esperto di tecnologia o conoscere Markdown?', a: 'No. Puoi scrivere normalmente, spuntare caselle, inserire tabelle e scegliere date con pulsanti e menu. Le scorciatoie in testo semplice sono facoltative.' },
    faqOpenHtml: { q: 'Posso aprire la mia cartella di note senza convertirla?', a: 'Sì. Scegli la cartella nella schermata iniziale (Welcome); Octapse lascia intatti i file esistenti finché non ne modifichi uno. <a href="{migrate}">Come passare a Octapse</a>.' },
    faqTools: { q: 'Gli strumenti extra appesantiscono o rallentano l’app?', a: 'No. Gli strumenti facoltativi come planner, album da disegno, bacheca e diagrammi partono spenti e non caricano nulla finché non li attivi.' },
    faqSync: { q: 'Funziona offline e si sincronizza senza account?', a: 'Tutto funziona offline e senza account. Dato che le note sono file normali, {tools} funziona già oggi.{sync}' },
    syncApps: 'Syncthing, Git o qualsiasi sincronizzazione di cartelle',
    syncAny: 'qualsiasi sincronizzazione di cartelle',
    syncBeta: ' È disponibile anche la sincronizzazione WebDAV integrata, in Beta.',
    syncPlanned: ' È prevista anche una sincronizzazione WebDAV integrata e facoltativa.',
    faqPlatformsHtml: { q: 'Su quali piattaforme funziona?', a: 'Linux e Android, su telefoni e tablet.{win} macOS, iPhone e iPad sono previsti, ancora senza data. <a href="{download}">Download</a>.' },
    win: ' Windows 10 e 11.',
    faqRust: { q: 'Perché Rust e Tauri invece di un browser incluso?', a: 'Parsing del Markdown, indicizzazione SQLite FTS5 su 100.000 note, layout del grafo e scritture atomiche girano in Rust nativo fuori dalla webview di sistema, senza il peso di Chromium e Node inclusi.' },
    faqTiersHtml: { q: 'Come sono organizzate le funzioni Tier 1, Tier 2 e Tier 3?', a: 'Tier 1 copre il nucleo: file local-first, editor e ricerca; Tier 2 aggiunge planner, Kanban, Eisenhower, Typst, PDF e sincronizzazione; Tier 3 raccoglie il pensiero visivo, come schizzi a penna, lavagna e mappe mentali, in moduli facoltativi. Vedi la <a href="{roadmap}">Roadmap</a>.' },
    endSub: 'Scegli una cartella qualsiasi su {where}, scrivi con calma e attiva gli strumenti extra solo quando un progetto li richiede.',
  },
  sq: {
    title: 'Octapse | Shënime të qeta, lista kontrolli dhe ide në skedarë të thjeshtë',
    description: 'Një aplikacion i qetë për shënime dhe lista kontrolli, në një dosje të zakonshme në {where}. Në modalitetin Ekspert: PKM, Kanban, Eisenhower, matematikë dhe mjete inxhinierike.',
    h1Simple: 'Detyrat tuaja janë brenda shënimeve tuaja, dhe Octapse i gjen.',
    subSimple: 'Shkruani shënime, plotësoni listat e kontrollit dhe planifikoni javën. Gjithçka ruhet si skedarë të zakonshëm në telefon ose në kompjuter dhe funksionon pa internet.',
    h1Expert: 'PKM local-first, detyra dhe të menduarit vizual në skedarë të thjeshtë.',
    subExpertHtml: 'Shënime Markdown, detyra brenda tekstit, Kanban, Eisenhower, Day Queue, KaTeX, Typst (Beta), skica me laps <code>.ink.svg</code> dhe tabela <code>.canvas</code> mbi një bërthamë native në Rust, me kërkim në tekst të plotë me SQLite FTS5.',
    workbench: 'Hap hapësirën e plotë të punës',
    howH: 'Si funksionon, në tri hapa të thjeshtë.',
    howSub: 'Pa konfigurim të ndërlikuar, pa llogari në re dhe pa format të fshehur. Gjithçka mbetet e qetë derisa të kërkoni më shumë.',
    steps: [
      { num: 'Hapi 01', h: 'Shënimet tuaja mbeten në një dosje të zakonshme.', p: 'Zgjidhni një dosje çfarëdo në kompjuter ose në telefon. Çdo shënim ruhet si skedar teksti i lexueshëm dhe çdo skicë si skedar i zakonshëm imazhi, që hapet në çdo shfletues.' },
      { num: 'Hapi 02', h: 'Detyrat mblidhen vetë në një listë të qetë.', p: 'Shtoni një kutizë të thjeshtë në një shënim mbledhjeje, në një recetë ose në një listë leximi. Octapse i mbledh detyrat e hapura te Sot, që të mos i kopjoni kurrë dy herë.' },
      { num: 'Hapi 03', h: 'Fillon pa rrëmujë. Mjetet shtesë mbeten të fikura derisa t’i doni.', p: 'Në nisjen e parë keni vetëm shkrim të qetë dhe lista kontrolli. Aktivizoni një planifikues ditor, një bllok skicash për tablet, një tabelë me kapëse ose një pamje për matematikë sa herë që një projekt e kërkon.' },
    ],
    s1Svg: { folder: 'Shënimet e mia', device1: 'Laptop', device2: '& telefon', files: ['Udhëtimi.md', 'Shënime-leximi.md', 'Skica-e-dhomës.svg'] },
    s2Tasks: ['Telefono dentistin para së premtes', 'Dërgo draftin e esesë te Ana'],
    s2Bar: 'Lista Sot',
    s2None: 'Gjithçka u krye',
    s2One: '{n} detyrë e hapur',
    s2Other: '{n} detyra të hapura',
    s3Group: 'Provoni mjetet opsionale të përditshme',
    s3Tools: ['Planifikues ditor', 'Bllok skicash për tablet', 'Tabelë me kapëse', 'Matematikë & diagrame'],
    s3Preview: 'Parapamje e mjeteve aktive',
    s3Label: 'Në aplikacion shfaqen:',
    s3Core: ['Shënime', 'Lista kontrolli'],
    expertH: 'Paketë produktiviteti, bërthamë PKM dhe ruajtje e saktë bajt për bajt.',
    expertSub: 'Çdo modul opsional mbetet i fikur derisa ta aktivizoni; kur është i fikur, nuk ngarkon asnjë kod dhe nuk krijon asnjë tabelë indeksi. Specifikimet përfshijnë modulet Tier 1, Tier 2 dhe Tier 3.',
    cards: [
      {
        h: 'PKM & redaktues i shpejtë',
        pHtml: 'Parapamje e drejtpërdrejtë ose Markdown i papërpunuar me CodeMirror 6, <code>[[wikilinks]]</code> në të dy drejtimet, përfshirje, lidhje kthyese, përmendje pa lidhje që kthehen në lidhje, riemërtim me përditësim minimal të lidhjeve, tabela GFM, poshtëshënime dhe modaliteti i këshillave të tastierës me <code>Ctrl+J</code>.',
        tags: ['SQLite FTS5 (100k shënime)', 'Pamja e leximit', 'Panele të shkëputshme'],
      },
      {
        h: 'Detyra, kalendar, Kanban & Eisenhower',
        pHtml: 'Lexon <code>[ ]</code>, <code>[/]</code>, <code>[x]</code>, <code>[-]</code> me <code>@due(...)</code>, <code>@pri(...)</code> dhe përsëritjet drejtpërdrejt nga shënimet e thjeshta dhe i sjell te Sot, te Day Queue me radhitje me dorë, te kohëmatësi i përqendrimit (kronometër / Pomodoro), te kolonat Kanban sipas <code>#status/</code> dhe te pamjet Eisenhower 2&times;2.',
        tags: ['## Time log', 'Misione & hartë nxehtësie', 'Rishikimi javor'],
      },
      {
        h: 'Të menduarit vizual & mjete shkencore',
        pHtml: 'Kanavacë e pafund për laps, e ndjeshme ndaj presionit, në <code>.ink.svg</code>, tabela <code>.canvas</code> 1.0, tabelë e bardhë offline si ishull më vete, harta mendore në formë peme të rregullt (OPML / <code>.mm</code>), grafi i lidhjeve në Rust në sfond, KaTeX që ngarkohet kur duhet dhe parapamje Typst / eksportim PDF nativ në Rust (Beta).',
        tags: ['Module Tier 2–3', 'Zero CPU në pushim', 'Formate të hapura'],
      },
      {
        h: 'Arkitekturë e sigurt ndaj rrëzimeve & privatësi lokale',
        pHtml: 'Bërthamë native në Rust + webview i sistemit (Tauri v2). Shkrime atomike me skedar të përkohshëm dhe riemërtim, rikthim nga <code>.trash/</code>, pamje të çastit për zhbërje para çdo veprimi, heqje e të dhënave EXIF, kopje rezervë lokale <code>.zip</code> të planifikuara dhe sinkronizim WebDAV sipas zgjedhjes, me parakushte (Beta e planifikuar).',
        tags: ['Ruan çdo bajt', 'Zero telemetri', 'Funksionon pa internet'],
      },
    ],
    checkH: 'Provojeni në skedarët tuaj.',
    checkSub: 'Ndryshoni një kutizë ose një afat këtu djathtas, pastaj shihni bajtet e sakta të ruajtura në disk.',
    check1: 'Pa llogari, pa analitikë, pa raporte rrëzimesh{sync}.',
    check1Sync: ' (sinkronizimi i dërgon shënimet vetëm te serveri juaj)',
    check2: 'Hap një dosje Markdown ekzistuese{app} pa ndryshuar asnjë skedar.',
    check2App: ', si p.sh. një depo Obsidian,',
    check3: 'Nuk riformaton kurrë rreshtat, fundet e rreshtave ose hapësirat që nuk i keni prekur.',
    sizes: 'Madhësia e shkarkimit: {list}.',
    sizeOn: '{size} në {name}',
    featuresLink: 'Të gjitha veçoritë në detaje dhe në krahasim →',
    disk: {
      file: 'Plani-javor.md',
      tabs: 'Krahasoni pamjen e shënimit me skedarin në disk',
      tab1: 'Si e shkruani',
      tab2: 'Çfarë ruhet në disk',
      noteH: 'Përparësitë e javës',
      note: 'Kontrolloni shënimet në {link} para rishikimit të së premtes.',
      brief: 'Përmbledhja-e-projektit',
      tasks: ['Skico objektivat e tremujorit të parë', 'Rishiko buxhetin javor dhe ushqimet'],
      done: 'Kryer',
      dueTitle: 'Klikoni për të ndryshuar afatin',
      today: 'Sot',
      fri: 'Pre',
      hint: 'Vini shenjë në kutizë ose klikoni „Sot“, pastaj kaloni te „Çfarë ruhet në disk“.',
      status: 'Skedar teksti i thjeshtë në disk. Përditësohen vetëm karakteret që ndryshojnë.',
      statusTpl: 'Rreshti 5: [{c}] @due({d}). Pjesa tjetër mbetet e paprekur.',
    },
    trailerH: 'Octapse në dy minuta',
    captions: 'Titrat janë aktive.',
    transcript: 'Lexoni versionin me tekst',
    foldersKicker: 'Ide për dosje',
    foldersH: 'Një dosje për çdo pjesë të jetës suaj.',
    foldersSub: 'Disa nga gjërat që njerëzit mbajnë në Octapse. Zgjidhni një grup për të parë dosjet shembull dhe skedarët brenda tyre, pastaj shkarkoni njërën për të nisur prej saj.',
    appsH: 'Bërë për çdo gjë me të cilën merreni.',
    appsSub: 'Zgjidhni një fushë më poshtë për të parë si përshtatet një dosje e thjeshtë — nga letërsia, dizajni dhe muzika deri te biznesi dhe fletoret e plota inxhinierike.',
    shotsH: 'Pamjet e vërteta të aplikacionit vijnë bashkë me dizajnin përfundimtar.',
    shotsSub: 'Këto vende janë rezervuar për pamje të vërteta nga Linux dhe Android, sapo dizajni i ndërfaqes të jetë përfundimtar.',
    faqH: 'Pyetje të shpeshta',
    faqStore: { q: 'Ku ruhen shënimet e mia?', a: 'Në një dosje që zgjidhni vetë në kompjuter ose në telefon, e quajtur depo, si skedarë teksti të thjeshtë. Octapse e mban veçmas një memorie të përkohshme për kërkimin, ndaj po ta fshini, nuk humbet kurrë asnjë shënim.' },
    faqMarkdown: { q: 'A duhen njohuri teknike apo njohja e Markdown?', a: 'Jo. Mund të shkruani normalisht, të vini shenjë në kutiza, të futni tabela dhe të zgjidhni data me butona dhe menu. Shkurtoret me tekst të thjeshtë janë opsionale.' },
    faqOpenHtml: { q: 'A mund ta hap dosjen time të shënimeve pa e konvertuar?', a: 'Po. Zgjidhni dosjen në ekranin e mirëseardhjes (Welcome); Octapse i lë të paprekur skedarët ekzistues derisa të ndryshoni njërin prej tyre. <a href="{migrate}">Si të kaloni në Octapse</a>.' },
    faqTools: { q: 'A e rëndojnë apo e ngadalësojnë aplikacionin mjetet shtesë?', a: 'Jo. Mjetet opsionale si planifikuesi, blloku i skicave, tabela me kapëse dhe diagramet nisin të fikura dhe nuk ngarkojnë asgjë derisa t’i aktivizoni.' },
    faqSync: { q: 'A funksionon pa internet dhe a sinkronizohet pa llogari?', a: 'Gjithçka funksionon pa internet dhe pa llogari. Meqë shënimet tuaja janë skedarë të zakonshëm, {tools} funksionon që sot.{sync}' },
    syncApps: 'Syncthing, Git ose çdo sinkronizim dosjesh',
    syncAny: 'çdo sinkronizim dosjesh',
    syncBeta: ' Është i disponueshëm edhe sinkronizimi i integruar WebDAV, në Beta.',
    syncPlanned: ' Është planifikuar edhe një sinkronizim opsional i integruar WebDAV.',
    faqPlatformsHtml: { q: 'Në cilat platforma funksionon?', a: 'Linux dhe Android, në telefona dhe tabletë.{win} macOS, iPhone dhe iPad janë të planifikuara, ende pa datë. <a href="{download}">Shkarko</a>.' },
    win: ' Windows 10 dhe 11.',
    faqRust: { q: 'Pse Rust dhe Tauri në vend të një shfletuesi të përfshirë?', a: 'Analiza e Markdown, indeksimi SQLite FTS5 në 100 000 shënime, vendosja e grafit dhe shkrimet atomike ekzekutohen në Rust nativ jashtë webview-t të sistemit, pa peshën e Chromium-it dhe Node-it të përfshirë.' },
    faqTiersHtml: { q: 'Si janë organizuar veçoritë Tier 1, Tier 2 dhe Tier 3?', a: 'Tier 1 mbulon bërthamën: skedarët local-first, redaktuesin dhe kërkimin; Tier 2 shton planifikuesin, Kanban, Eisenhower, Typst, PDF dhe sinkronizimin; Tier 3 mbledh të menduarit vizual, si shkrimin me dorë, tabelën e bardhë dhe hartat mendore, në module opsionale. Shihni <a href="{roadmap}">planin e zhvillimit (Roadmap)</a>.' },
    endSub: 'Zgjidhni një dosje çfarëdo në {where}, shkruani me qetësi dhe aktivizoni mjetet shtesë vetëm kur një projekt i kërkon.',
  },
};
