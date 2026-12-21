// Strings of /features (/de/features, /it/features, /sq/features, /zh/features) in every language (src/i18n/index.ts): the page, the
// comparison tables, and the four tabs of <FeatureTabs /> with their interactive previews. The English tab texts
// come from src/data/features.ts; German, Italian, Albanian and Chinese repeat them in src/i18n/data/features.de.ts,
// .it.ts, .sq.ts and .zh.ts, keyed by tab id, with every list in the order of the English one (gates and Beta marks stay English's).
// The texts src/scripts/features.ts writes after a click sit in data-* attributes ({x} a name, {n} a count,
// {col} a column). Placeholders the page fills: {excalidraw}, {sync} (gated parts), {tag}. Fields ending in Html
// may hold <code> and <strong>; they are rendered with set:html. Terms: src/i18n/GLOSSARY.md and the app's lists.
import type { Dict } from '../index';
import type { Feature } from '../../data/features';
import { tabs as tabsDe, previews as previewsDe } from '../data/features.de';
import { tabs as tabsIt, previews as previewsIt } from '../data/features.it';
import { tabs as tabsSq, previews as previewsSq } from '../data/features.sq';
import { tabs as tabsZh, previews as previewsZh } from '../data/features.zh';
import { featuresPage as featuresPage_fr } from '../data/features.fr';
import { featuresPage as featuresPage_es } from '../data/features.es';
import { featuresPage as featuresPage_pt } from '../data/features.pt';
import { featuresPage as featuresPage_pl } from '../data/features.pl';
import { featuresPage as featuresPage_cs } from '../data/features.cs';
import { featuresPage as featuresPage_tr } from '../data/features.tr';
import { featuresPage as featuresPage_ja } from '../data/features.ja';
import { featuresPage as featuresPage_ru } from '../data/features.ru';
import { featuresPage as featuresPage_uk } from '../data/features.uk';
import { featuresPage as featuresPage_sr } from '../data/features.sr';
import { featuresPage as featuresPage_hr } from '../data/features.hr';
import { featuresPage as featuresPage_bs } from '../data/features.bs';
import { featuresPage as featuresPage_gsw } from '../data/features.gsw';
import { featuresPage as featuresPage_barit } from '../data/features.bar-it';

/** One translated line; gate and beta stay those of the English line at the same place. */
export type LineText = { html: string; named?: string; tag?: string };
/** The visible text of one tab; id, order and gates stay those of src/data/features.ts. */
export type FeatureText = {
  label: string;
  simple: { headline: string; intro: string; bullets: LineText[] };
  headline: string;
  intro: string;
  bullets: LineText[];
  more: LineText[];
};

export type Say = { label: string; say: string };
/** The texts of the four previews in FeatureTabs.astro (drawn app labels, example notes, script messages). */
export type Previews = {
  cap: string;
  notes: {
    treeSimple: string; treeExpert: string; modes: string; edit: Say; read: Say; callout: string;
    calloutSimple: string; tableSimple: string[][]; calloutExpert: string; tableExpert: string[][];
    hints: string; keys: Say[]; statusSimple: string; statusExpert: string;
  };
  tasks: {
    views: string; boardSimple: string; prioSimple: string; add: string; addCards: string[];
    cols: { next: string; doing: string; done: string };
    cards: { next: string[]; doing: string[]; done: string[] };
    eisen: { q: string; x: string }[];
    statusSimple: string; statusExpert: string; added: string; moved: string; done: string; open: string;
  };
  graph: {
    treeSimple: string; treeExpert: string; depth: string; one: Say; two: Say; aria: string;
    nodes: Record<'weekly' | 'energy' | 'beam' | 'econ' | 'ind' | 'daily', Say>;
    statusSimple: string; statusExpert: string;
  };
  modules: {
    settings: string; extras: string; modules: string; simulate: string; steps: string[];
    names: Record<'planner' | 'ink' | 'whiteboard' | 'graph' | 'typst' | 'sync', string>;
    statusSimple: string; statusExpert: string; active: string; none: string; atomic: string;
  };
};

export type Page = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  jump: string; // aria-label
  jumpAreas: string;
  jumpCompare: string;
  jumpDemo: string;
  areasH: string;
  noticeSimpleHtml: string;
  tablist: string;
  offByDefault: string; // Expert tag, {tag}
  cmpSimpleH: string;
  cmpExpertH: string;
  subSimple: string;
  subExpert: string;
  subExpertNamed: string; // gates.appNames
  simpleTable: string; // aria-label
  simpleHead: string[];
  simpleRows: string[][]; // first cell is the row heading
  expertTable: string;
  expertHead: string[]; // the first three columns
  appsCol: string;
  appsColNamed: string; // gates.appNames
  expertRowsHtml: string[][]; // {excalidraw} and {sync} filled by the page
  syncHtml: string; // gates.syncBeta
  exploreH: string;
  exploreSimple: string;
  exploreExpert: string;
  exploreBtn: string;
  endHeadline: string;
  endSecondary: string;
  tabs: Partial<Record<Feature['id'], FeatureText>>; // English: src/data/features.ts
  previews: Previews;
};

const previewsEn: Previews = {
  cap: 'Interactive preview. Real captures replace this before launch.',
  notes: {
    treeSimple: 'Weekend in Lisbon',
    treeExpert: 'Project & site summary',
    modes: 'Editor or reading mode',
    edit: { label: 'Edit', say: 'Edit view active: live Markdown in plain files.' },
    read: { label: 'Read-only', say: 'Reading View active: links stay clickable.' },
    callout: 'Note',
    calloutSimple: 'Train tickets booked; the hotel still needs confirming.',
    tableSimple: [['Item', 'Cost', 'Status'], ['Train', '64 €', 'Booked'], ['Hotel', '2 nights', 'To confirm']],
    calloutExpert: 'Energy and quarterly break-even figures verified offline.',
    tableExpert: [['Metric', 'Value', 'Field'], ['PV Peak', '108 kW', 'Energy'], ['Break-even', '800 u', 'Economics']],
    hints: 'Keyboard hints demo',
    keys: [
      { label: 'Open', say: 'Opened a note from the list.' },
      { label: 'Split', say: 'Opened a second note side by side.' },
      { label: 'Link', say: 'Inserted a link to another note.' },
      { label: 'Search', say: 'Search every note as you type' },
    ],
    statusSimple: 'Click a letter to jump straight to an action, or switch to Read-only.',
    statusExpert: 'Click a key hint for Ctrl+J navigation, or switch to Read-only mode.',
  },
  tasks: {
    views: 'Task view switcher',
    boardSimple: 'Board',
    prioSimple: 'Priorities',
    add: '+ Add card',
    addCards: ['Verify OEE targets', 'Send invoice draft', 'Check rotor balance'],
    cols: { next: 'To do', doing: 'Doing', done: 'Done' },
    cards: { next: ['Review budget', 'Microgrid curve'], doing: ['Beam calc check'], done: ['Q1 milestones'] },
    eisen: [
      { q: 'Do first', x: 'Review weekly budget' },
      { q: 'Schedule', x: 'BESS peak simulation' },
      { q: 'Delegate', x: 'Station S3 stopwatch log' },
      { q: 'Later', x: 'Archive old quotes' },
    ],
    statusSimple: 'Click a card to move it along, or switch to Priorities.',
    statusExpert: 'Click any card to advance its column, or switch to Eisenhower.',
    added: 'Added "{x}".',
    moved: 'Moved "{x}" to {col}.',
    done: 'done',
    open: 'open',
  },
  graph: {
    treeSimple: 'Linked notes',
    treeExpert: 'Local link graph',
    depth: 'Graph depth toggle',
    one: { label: '1 link', say: 'Depth 1: direct links only.' },
    two: { label: '2 links', say: 'Depth 2: includes neighbour notes.' },
    aria: 'Interactive cross-domain link graph',
    nodes: {
      weekly: { label: 'Weekly-Plan', say: 'Weekly-Plan.md · central hub linking 4 domains' },
      energy: { label: 'Microgrid-PV', say: 'Microgrid-PV.md · 2 links · 120 kWp dispatch' },
      beam: { label: 'Beam-Calc', say: 'Beam-Calc.md · 2 links · SFD & BMD load case' },
      econ: { label: 'Unit-Econ', say: 'Unit-Economics.md · 2 links · break-even model' },
      ind: { label: 'Line-Balance', say: 'Assembly-VSM.md · 1 link · 45 s takt line' },
      daily: { label: 'Daily', say: '2026-12-17.md · 1 link · depth 2 daily log' },
    },
    statusSimple: 'Click a note to see what it links to.',
    statusExpert: 'Weekly-Plan.md · click a node or toggle 1-link / 2-link depth.',
  },
  modules: {
    settings: 'Settings',
    extras: 'Extras',
    modules: 'Modules',
    simulate: 'Simulate save',
    steps: ['1/4: Write .tmp (original untouched)', '2/4: Flush & fsync() buffer', '3/4: Atomic rename .tmp -> .md', '4/4: File intact (0 partial writes).'],
    names: { planner: 'Planner', ink: 'Ink', whiteboard: 'Whiteboard', graph: 'Graph', typst: 'Typst PDF', sync: 'Sync' },
    statusSimple: 'On: Planner and Ink. Tap a switch to turn an extra on or off.',
    statusExpert: 'Active: Planner, Ink · off modules create zero index tables.',
    active: 'Active: {x} ({n} off).',
    none: 'Active: Notes & tasks only (optional modules off).',
    atomic: 'Atomic write ready: temp file → fsync → rename.',
  },
};

export const featuresPage: Dict<Page> = {
  en: {
    title: 'Features | Octapse',
    description: 'Explore offline notes, tasks, planner, canvas, whiteboard and stylus notes in Octapse.',
    kicker: 'Features',
    h1: 'Everything lives in your notes folder.',
    ledeSimple: 'Notes, to-do lists, planning and drawing in one calm app. Everything is saved as ordinary files in a folder you choose, and extras stay off until you want them.',
    ledeExpert: 'Four areas, one rule: your notes stay plain files. Optional modules start switched off and load nothing until you turn them on.',
    jump: 'Jump to feature section',
    jumpAreas: 'Core areas',
    jumpCompare: 'Comparison',
    jumpDemo: 'Interactive demo',
    areasH: 'Feature areas',
    noticeSimpleHtml: 'This is the plain-English view. For file formats, shortcuts and specifications, switch to <strong>Expert</strong> at the top of the page.',
    tablist: 'Features',
    offByDefault: '{tag}, off by default',
    cmpSimpleH: 'How Octapse is different',
    cmpExpertH: 'How Octapse compares',
    subSimple: 'Compared with note apps that keep your notes on their own servers.',
    subExpert: 'Next to cloud-only note suites and bundled-browser desktop apps.',
    subExpertNamed: 'Next to cloud-only note suites and Electron desktop apps.',
    simpleTable: 'Plain comparison table, scrolls sideways on small screens',
    simpleHead: ['Question', 'Octapse', 'Apps that keep notes on their servers'],
    simpleRows: [
      ['Where are my notes?', 'In a folder on your device, as ordinary files', 'In a database on the company’s servers'],
      ['Do I need internet?', 'No, everything works offline', 'Often; only part of it works offline'],
      ['Do I need an account?', 'No', 'Yes'],
      ['What if I stop using it?', 'Your files stay readable in any text editor', 'You export them first, and some detail is often lost'],
    ],
    expertTable: 'Comparison table, scrolls sideways on small screens',
    expertHead: ['Dimension', 'Octapse', 'Cloud-only note suites'],
    appsCol: 'Bundled-browser note apps',
    appsColNamed: 'Electron note apps',
    expertRowsHtml: [
      ['Files and ownership', 'Plain <code>.md</code>, <code>.ink.svg</code>, <code>.canvas</code>{excalidraw} in your folder', 'A cloud database; exports lose detail', 'Plain <code>.md</code>, often with plugin state beside it'],
      ['Runtime', 'Native Rust core and the system webview (Tauri)', 'A browser app or a bundled web shell, plus cloud sync', 'A bundled Chromium and Node runtime per app'],
      ['Start-up and modules', 'Modules that are off load nothing at start', 'Large web application bundles', 'Several bundles plus installed plugins'],
      ['Tasks and visuals', 'Tasks built in; optional planner, Kanban, canvas, mind map, ink, graph', 'Cloud databases; little offline drawing', 'Assembled from many plugins'],
      ['Edit safety', 'Atomic saves, byte-preserving edits, snapshots before bulk changes', 'Server and cache reconciliation', 'Varies by plugin; whole-file rewrites are common'],
      ['Offline and privacy', 'Offline core, no telemetry{sync}', 'Account required; a limited offline cache', 'Local core; vendor sync and add-ons vary'],
    ],
    syncHtml: '; opt-in WebDAV sync (Beta)',
    exploreH: 'Try every interactive tool in your browser',
    exploreSimple: 'Click through a sample notes folder and switch the extras on and off, without installing anything.',
    exploreExpert: 'Test the live workspace, domain diagrams, module switches, and 6 workflow tools without installing anything.',
    exploreBtn: 'Open interactive demo →',
    endHeadline: 'Ready to try it on your own folder?',
    endSecondary: 'Try live demo',
    tabs: {},
    previews: previewsEn,
  },
  de: {
    title: 'Funktionen | Octapse',
    description: 'Entdecke Offline-Notizen, Aufgaben, Planer, Canvas, Whiteboard und Notizen mit dem Stift in Octapse.',
    kicker: 'Funktionen',
    h1: 'Alles liegt in deinem Notizordner.',
    ledeSimple: 'Notizen, To-do-Listen, Planung und Zeichnen in einer ruhigen App. Alles wird als gewöhnliche Dateien in einem Ordner deiner Wahl gespeichert, und Extras bleiben aus, bis du sie willst.',
    ledeExpert: 'Vier Bereiche, eine Regel: Deine Notizen bleiben einfache Dateien. Optionale Module starten ausgeschaltet und laden nichts, bis du sie einschaltest.',
    jump: 'Zu einem Abschnitt springen',
    jumpAreas: 'Kernbereiche',
    jumpCompare: 'Vergleich',
    jumpDemo: 'Interaktive Demo',
    areasH: 'Funktionsbereiche',
    noticeSimpleHtml: 'Das ist die einfache Ansicht. Für Dateiformate, Tastenkürzel und Spezifikationen wechsle oben auf der Seite zu <strong>Experte</strong>.',
    tablist: 'Funktionen',
    offByDefault: '{tag}, standardmäßig aus',
    cmpSimpleH: 'Was Octapse anders macht',
    cmpExpertH: 'Octapse im Vergleich',
    subSimple: 'Verglichen mit Notiz-Apps, die deine Notizen auf ihren eigenen Servern speichern.',
    subExpert: 'Neben reinen Cloud-Notizsuiten und Desktop-Apps mit eingebautem Browser.',
    subExpertNamed: 'Neben reinen Cloud-Notizsuiten und Electron-Desktop-Apps.',
    simpleTable: 'Einfache Vergleichstabelle, auf kleinen Bildschirmen seitlich scrollbar',
    simpleHead: ['Frage', 'Octapse', 'Apps, die Notizen auf ihren Servern speichern'],
    simpleRows: [
      ['Wo sind meine Notizen?', 'In einem Ordner auf deinem Gerät, als gewöhnliche Dateien', 'In einer Datenbank auf den Servern des Anbieters'],
      ['Brauche ich Internet?', 'Nein, alles funktioniert offline', 'Oft; offline funktioniert nur ein Teil'],
      ['Brauche ich ein Konto?', 'Nein', 'Ja'],
      ['Was, wenn ich aufhöre?', 'Deine Dateien bleiben in jedem Texteditor lesbar', 'Du musst sie erst exportieren, und oft gehen Details verloren'],
    ],
    expertTable: 'Vergleichstabelle, auf kleinen Bildschirmen seitlich scrollbar',
    expertHead: ['Kriterium', 'Octapse', 'Reine Cloud-Notizsuiten'],
    appsCol: 'Notiz-Apps mit eingebautem Browser',
    appsColNamed: 'Electron-Notiz-Apps',
    expertRowsHtml: [
      ['Dateien und Eigentum', 'Einfache <code>.md</code>, <code>.ink.svg</code>, <code>.canvas</code>{excalidraw} in deinem Ordner', 'Eine Cloud-Datenbank; Exporte verlieren Details', 'Einfache <code>.md</code>, oft mit Plugin-Daten daneben'],
      ['Laufzeit', 'Nativer Rust-Kern und die Webview des Systems (Tauri)', 'Eine Browser-App oder eine mitgelieferte Web-Hülle, dazu Cloud-Synchronisierung', 'Ein mitgeliefertes Chromium und eine Node-Laufzeit je App'],
      ['Start und Module', 'Ausgeschaltete Module laden beim Start nichts', 'Große Pakete aus Webanwendungen', 'Mehrere Pakete plus installierte Plugins'],
      ['Aufgaben und Visuelles', 'Aufgaben eingebaut; optional Planer, Kanban, Canvas, Mindmap, Handschrift, Graph', 'Cloud-Datenbanken; kaum Zeichnen offline', 'Aus vielen Plugins zusammengesetzt'],
      ['Sicheres Bearbeiten', 'Atomares Speichern, bytegenaue Änderungen, Sicherungspunkte vor Massenänderungen', 'Abgleich zwischen Server und Cache', 'Je nach Plugin; ganze Dateien werden oft neu geschrieben'],
      ['Offline und Datenschutz', 'Offline-Kern, keine Telemetrie{sync}', 'Konto nötig; begrenzter Offline-Cache', 'Lokaler Kern; Synchronisierung des Anbieters und Add-ons unterschiedlich'],
    ],
    syncHtml: '; WebDAV-Synchronisierung zum Einschalten (Beta)',
    exploreH: 'Probier jedes interaktive Werkzeug im Browser aus',
    exploreSimple: 'Klick dich durch einen Beispiel-Notizordner und schalte die Extras ein und aus, ohne etwas zu installieren.',
    exploreExpert: 'Teste den Live-Arbeitsbereich, Fachdiagramme, Modulschalter und 6 Workflow-Werkzeuge, ohne etwas zu installieren.',
    exploreBtn: 'Interaktive Demo öffnen →',
    endHeadline: 'Bereit, es mit deinem eigenen Ordner zu probieren?',
    endSecondary: 'Live-Demo ausprobieren',
    tabs: tabsDe,
    previews: previewsDe,
  },
  it: {
    title: 'Funzioni | Octapse',
    description: 'Scopri note offline, attività, pianificatore, canvas, lavagna e note a penna in Octapse.',
    kicker: 'Funzioni',
    h1: 'Tutto vive nella tua cartella delle note.',
    ledeSimple: 'Note, liste di cose da fare, pianificazione e disegno in un’unica app tranquilla. Tutto è salvato come file normali in una cartella che scegli tu, e gli extra restano spenti finché non li vuoi.',
    ledeExpert: 'Quattro aree, una regola: le tue note restano file semplici. I moduli facoltativi partono spenti e non caricano nulla finché non li attivi.',
    jump: 'Vai a una sezione delle funzioni',
    jumpAreas: 'Aree principali',
    jumpCompare: 'Confronto',
    jumpDemo: 'Demo interattiva',
    areasH: 'Aree delle funzioni',
    noticeSimpleHtml: 'Questa è la vista semplice. Per formati di file, scorciatoie e specifiche, passa a <strong>Esperto</strong> in cima alla pagina.',
    tablist: 'Funzioni',
    offByDefault: '{tag}, da attivare',
    cmpSimpleH: 'In cosa Octapse è diverso',
    cmpExpertH: 'Octapse a confronto',
    subSimple: 'Rispetto alle app di note che tengono le tue note sui propri server.',
    subExpert: 'Accanto alle suite di note solo cloud e alle app desktop con un browser incluso.',
    subExpertNamed: 'Accanto alle suite di note solo cloud e alle app desktop Electron.',
    simpleTable: 'Tabella di confronto semplice, scorre di lato sugli schermi piccoli',
    simpleHead: ['Domanda', 'Octapse', 'App che tengono le note sui loro server'],
    simpleRows: [
      ['Dove sono le mie note?', 'In una cartella sul tuo dispositivo, come file normali', 'In un database sui server dell’azienda'],
      ['Mi serve internet?', 'No, tutto funziona offline', 'Spesso; offline funziona solo una parte'],
      ['Mi serve un account?', 'No', 'Sì'],
      ['E se smetto di usarlo?', 'I tuoi file restano leggibili con qualsiasi editor di testo', 'Prima devi esportarle, e spesso si perde qualche dettaglio'],
    ],
    expertTable: 'Tabella di confronto, scorre di lato sugli schermi piccoli',
    expertHead: ['Aspetto', 'Octapse', 'Suite di note solo cloud'],
    appsCol: 'App di note con un browser incluso',
    appsColNamed: 'App di note Electron',
    expertRowsHtml: [
      ['File e proprietà', 'File semplici <code>.md</code>, <code>.ink.svg</code>, <code>.canvas</code>{excalidraw} nella tua cartella', 'Un database nel cloud; le esportazioni perdono dettagli', 'File <code>.md</code> semplici, spesso con lo stato dei plugin accanto'],
      ['Runtime', 'Core nativo in Rust e la webview di sistema (Tauri)', 'Un’app nel browser o una shell web inclusa, più la sincronizzazione nel cloud', 'Un Chromium e un runtime Node inclusi in ogni app'],
      ['Avvio e moduli', 'I moduli spenti non caricano nulla all’avvio', 'Grandi bundle di applicazioni web', 'Diversi bundle più i plugin installati'],
      ['Attività e visuale', 'Attività integrate; pianificatore, Kanban, canvas, mappa mentale, inchiostro e grafo facoltativi', 'Database nel cloud; poco disegno offline', 'Messi insieme da molti plugin'],
      ['Modifiche sicure', 'Salvataggi atomici, modifiche fedeli al byte, istantanee prima delle modifiche in blocco', 'Riconciliazione tra server e cache', 'Dipende dal plugin; riscrivere file interi è comune'],
      ['Offline e privacy', 'Core offline, nessuna telemetria{sync}', 'Account obbligatorio; cache offline limitata', 'Core locale; sincronizzazione del fornitore e componenti aggiuntivi variano'],
    ],
    syncHtml: '; sincronizzazione WebDAV da attivare (Beta)',
    exploreH: 'Prova ogni strumento interattivo nel browser',
    exploreSimple: 'Esplora una cartella di note di esempio e attiva o disattiva gli extra, senza installare nulla.',
    exploreExpert: 'Prova lo spazio di lavoro dal vivo, i diagrammi per settore, gli interruttori dei moduli e 6 strumenti di lavoro senza installare nulla.',
    exploreBtn: 'Apri la demo interattiva →',
    endHeadline: 'Vuoi provarlo con la tua cartella?',
    endSecondary: 'Prova la demo dal vivo',
    tabs: tabsIt,
    previews: previewsIt,
  },
  sq: {
    title: 'Veçoritë | Octapse',
    description: 'Zbuloni në Octapse shënime offline, detyra, planifikues, kanavacë, tabelë të bardhë dhe shënime me laps.',
    kicker: 'Veçoritë',
    h1: 'Gjithçka jeton në dosjen tuaj të shënimeve.',
    ledeSimple: 'Shënime, lista detyrash, planifikim dhe vizatim në një aplikacion të qetë. Gjithçka ruhet si skedarë të zakonshëm në një dosje që zgjidhni ju, dhe shtesat mbeten të fikura derisa t’i doni.',
    ledeExpert: 'Katër fusha, një rregull: shënimet tuaja mbeten skedarë të thjeshtë. Modulet opsionale nisin të çaktivizuara dhe nuk ngarkojnë asgjë derisa t’i aktivizoni.',
    jump: 'Kaloni te një seksion i veçorive',
    jumpAreas: 'Fushat kryesore',
    jumpCompare: 'Krahasimi',
    jumpDemo: 'Demo interaktive',
    areasH: 'Fushat e veçorive',
    noticeSimpleHtml: 'Kjo është pamja e thjeshtë. Për formatet e skedarëve, shkurtoret dhe specifikimet, kaloni te <strong>Ekspert</strong> në krye të faqes.',
    tablist: 'Veçoritë',
    offByDefault: '{tag}, çaktivizuar si parazgjedhje',
    cmpSimpleH: 'Si ndryshon Octapse',
    cmpExpertH: 'Octapse në krahasim',
    subSimple: 'Krahasuar me aplikacionet e shënimeve që i mbajnë shënimet tuaja në serverët e tyre.',
    subExpert: 'Pranë paketave të shënimeve vetëm në cloud dhe aplikacioneve desktop me shfletues të përfshirë.',
    subExpertNamed: 'Pranë paketave të shënimeve vetëm në cloud dhe aplikacioneve desktop Electron.',
    simpleTable: 'Tabelë e thjeshtë krahasimi, rrëshqet anash në ekrane të vogla',
    simpleHead: ['Pyetja', 'Octapse', 'Aplikacione që i mbajnë shënimet në serverët e tyre'],
    simpleRows: [
      ['Ku janë shënimet e mia?', 'Në një dosje në pajisjen tuaj, si skedarë të zakonshëm', 'Në një bazë të dhënash në serverët e kompanisë'],
      ['A më duhet internet?', 'Jo, gjithçka punon pa internet', 'Shpesh; pa internet punon vetëm një pjesë'],
      ['A më duhet një llogari?', 'Jo', 'Po'],
      ['Po nëse nuk e përdor më?', 'Skedarët tuaj mbeten të lexueshëm në çdo redaktues teksti', 'Duhet t’i eksportoni më parë, dhe shpesh humbet ndonjë detaj'],
    ],
    expertTable: 'Tabelë krahasimi, rrëshqet anash në ekrane të vogla',
    expertHead: ['Aspekti', 'Octapse', 'Paketa shënimesh vetëm në cloud'],
    appsCol: 'Aplikacione shënimesh me shfletues të përfshirë',
    appsColNamed: 'Aplikacione shënimesh Electron',
    expertRowsHtml: [
      ['Skedarët dhe pronësia', '<code>.md</code>, <code>.ink.svg</code>, <code>.canvas</code>{excalidraw} të thjeshtë në dosjen tuaj', 'Një bazë të dhënash në cloud; eksportet humbasin detaje', '<code>.md</code> të thjeshtë, shpesh me gjendjen e shtojcave pranë tyre'],
      ['Mjedisi i ekzekutimit', 'Bërthamë native në Rust dhe webview-i i sistemit (Tauri)', 'Një aplikacion në shfletues ose një guaskë uebi e përfshirë, plus sinkronizim në cloud', 'Një Chromium dhe një mjedis Node të përfshirë në çdo aplikacion'],
      ['Nisja dhe modulet', 'Modulet e çaktivizuara nuk ngarkojnë asgjë në nisje', 'Paketa të mëdha aplikacionesh uebi', 'Disa paketa plus shtojcat e instaluara'],
      ['Detyrat dhe pamjet', 'Detyra të integruara; planifikues, Kanban, kanavacë, hartë mendore, shkrim me dorë dhe graf opsionalë', 'Baza të dhënash në cloud; pak vizatim offline', 'Të ndërtuara nga shumë shtojca'],
      ['Redaktim i sigurt', 'Ruajtje atomike, ndryshime që ruajnë çdo bajt, pamje të çastit para ndryshimeve masive', 'Pajtim mes serverit dhe cache-it', 'Varet nga shtojca; rishkrimi i skedarëve të tërë është i zakonshëm'],
      ['Offline dhe privatësia', 'Bërthamë offline, pa telemetri{sync}', 'Llogari e detyrueshme; cache offline e kufizuar', 'Bërthamë lokale; sinkronizimi i ofruesit dhe shtesat ndryshojnë'],
    ],
    syncHtml: '; sinkronizim WebDAV që e aktivizoni vetë (Beta)',
    exploreH: 'Provoni në shfletues çdo vegël interaktive',
    exploreSimple: 'Shfletoni një dosje shembull me shënime dhe ndizni ose fikni shtesat, pa instaluar asgjë.',
    exploreExpert: 'Provoni hapësirën e punës në veprim, diagramet sipas fushës, çelësat e moduleve dhe 6 vegla pune, pa instaluar asgjë.',
    exploreBtn: 'Hapni demon interaktive →',
    endHeadline: 'Gati ta provoni me dosjen tuaj?',
    endSecondary: 'Provoni demon e drejtpërdrejtë',
    tabs: tabsSq,
    previews: previewsSq,
  },
  zh: {
    title: '功能 | Octapse',
    description: '了解 Octapse 中的离线笔记、任务、日程、画布、白板和手写笔记。',
    kicker: '功能',
    h1: '一切都在你的笔记文件夹里。',
    ledeSimple: '笔记、待办清单、规划和绘图，都在一个安静的应用里。所有内容都存为普通文件，放在你选择的文件夹中；附加功能在你需要之前一直关着。',
    ledeExpert: '四个领域，一条规则：你的笔记始终是纯文件。可选模块默认关闭，打开之前不加载任何内容。',
    jump: '跳到功能分区',
    jumpAreas: '核心领域',
    jumpCompare: '对比',
    jumpDemo: '交互式演示',
    areasH: '功能领域',
    noticeSimpleHtml: '这是通俗版视图。想了解文件格式、快捷键和规格，请在页面顶部切换到<strong>专家</strong>。',
    tablist: '功能',
    offByDefault: '{tag}，默认关闭',
    cmpSimpleH: 'Octapse 有什么不同',
    cmpExpertH: 'Octapse 对比',
    subSimple: '与把你的笔记存在自家服务器上的笔记应用相比。',
    subExpert: '与纯云端笔记套件和自带浏览器内核的桌面应用对照。',
    subExpertNamed: '与纯云端笔记套件和 Electron 桌面应用对照。',
    simpleTable: '简明对比表，在小屏幕上可左右滑动',
    simpleHead: ['问题', 'Octapse', '把笔记存在自家服务器上的应用'],
    simpleRows: [
      ['我的笔记在哪里？', '在你设备上的一个文件夹里，是普通文件', '在公司服务器上的数据库里'],
      ['需要联网吗？', '不需要，一切都能离线使用', '经常需要；只有一部分能离线使用'],
      ['需要账号吗？', '不需要', '需要'],
      ['如果我不再用了呢？', '你的文件在任何文本编辑器里都能读', '要先导出，而且常常会丢失一些细节'],
    ],
    expertTable: '对比表，在小屏幕上可左右滑动',
    expertHead: ['维度', 'Octapse', '纯云端笔记套件'],
    appsCol: '自带浏览器内核的笔记应用',
    appsColNamed: 'Electron 笔记应用',
    expertRowsHtml: [
      ['文件与所有权', '你文件夹中的纯 <code>.md</code>、<code>.ink.svg</code>、<code>.canvas</code>{excalidraw} 文件', '云端数据库；导出会丢失细节', '纯 <code>.md</code>，旁边常附有插件状态'],
      ['运行时', '原生 Rust 核心加系统 webview（Tauri）', '浏览器应用或自带的 Web 外壳，外加云同步', '每个应用自带一套 Chromium 和 Node 运行时'],
      ['启动与模块', '关闭的模块启动时不加载任何内容', '体积庞大的 Web 应用包', '多个包，外加已安装的插件'],
      ['任务与可视化', '内置任务；可选日程、看板、画布、思维导图、手写、关系图谱', '云端数据库；离线绘图很少', '由许多插件拼装而成'],
      ['编辑安全', '原子保存、保留字节的编辑、批量改动前创建快照', '服务器与缓存之间的协调', '因插件而异；整文件重写很常见'],
      ['离线与隐私', '离线核心，无遥测{sync}', '必须有账号；离线缓存有限', '本地核心；厂商同步和附加组件各不相同'],
    ],
    syncHtml: '；可自行开启的 WebDAV 同步（Beta）',
    exploreH: '在浏览器中试用每个交互工具',
    exploreSimple: '浏览一个示例笔记文件夹，打开或关闭附加功能，什么都不用安装。',
    exploreExpert: '试用实时工作区、领域图示、模块开关和 6 个工作流工具，什么都不用安装。',
    exploreBtn: '打开交互式演示 →',
    endHeadline: '准备好用你自己的文件夹试试了吗？',
    endSecondary: '试用在线演示',
    tabs: tabsZh,
    previews: previewsZh,
  },
  fr: featuresPage_fr,
  es: featuresPage_es,
  pt: featuresPage_pt,
  pl: featuresPage_pl,
  cs: featuresPage_cs,
  tr: featuresPage_tr,
  ja: featuresPage_ja,
  ru: featuresPage_ru,
  uk: featuresPage_uk,
  sr: featuresPage_sr,
  hr: featuresPage_hr,
  bs: featuresPage_bs,
  gsw: featuresPage_gsw,
  'bar-it': featuresPage_barit,
};
