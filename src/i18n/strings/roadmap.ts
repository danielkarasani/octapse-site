// Strings of /roadmap in every language (src/i18n/index.ts). Fields ending in Html may hold <b> and <code> and are
// rendered with set:html. {win} is filled with thenWin when gates.windows is on; {apps} with appsSimpleHtml or
// appsExpertHtml when gates.appNames is on. Terms: the app's glossary, then src/i18n/GLOSSARY.md.
import type { Dict } from '../index';

type Item = { v?: 'simple' | 'expert'; html: string }; // v: shown in that voice only; none: both voices

type Roadmap = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  sectionLabel: string; // aria-label of the section
  after: string; // status pill "After v0.1.0"
  never: string; // status pill
  firstSimpleH: string;
  firstExpertH: string;
  firstSimpleHtml: string[]; // Simple paragraphs
  firstExpertHtml: string;
  pdfSimple: string; // followed by a Beta tag
  syncSimple: string; // gates.syncBeta; followed by a Beta tag
  pdfExpert: string;
  syncExpert: string;
  platforms: string; // {win}
  thenWin: string;
  nextSimpleH: string;
  nextExpertH: string;
  next: Item[]; // the last two hold {apps}
  appsSimpleHtml: string;
  appsExpertHtml: string;
  neverH: string;
  neverSimple: string;
  neverExpert: string;
  endHeadline: string;
  endSecondary: string;
};

export const roadmap: Dict<Roadmap> = {
  en: {
    title: 'Roadmap | Octapse',
    description: 'What ships in Octapse v0.1.0 and what is coming next.',
    kicker: 'Roadmap',
    h1: 'What ships, what comes next, what never will.',
    ledeSimple: 'No dates promised: each part comes out when it works well on real phones and computers.',
    ledeExpert: 'No dates: each item ships when it works on real devices.',
    sectionLabel: 'Roadmap',
    after: 'After v0.1.0',
    never: 'Never',
    firstSimpleH: 'In the first version',
    firstExpertH: 'Shipping in v0.1.0',
    firstSimpleHtml: [
      '<b>The basics:</b> notes saved as ordinary files, links between notes, search, and to-do lists with due dates and repeats.',
      '<b>Extras you switch on:</b> a day planner, boards, a “what first” view and a Today list, a map of your links, pinboards, mind maps, a whiteboard, handwriting with a pen and maths formulas.',
      '<b>Also included:</b> backups you can restore, extra windows and quick notes.',
    ],
    firstExpertHtml: 'Plain <code>.md</code> folders, the editor, backlinks, search, tasks and repeating tasks, the optional planner, Kanban, Eisenhower and Today, graph, canvas, mind maps, whiteboard, stylus ink, KaTeX, snapshots and backups, pop-out windows and quick capture.',
    pdfSimple: 'Tidy PDFs',
    syncSimple: 'Sync between your devices through a storage service you choose',
    pdfExpert: 'Typst and PDF export',
    syncExpert: 'WebDAV sync',
    platforms: 'Linux and Android first{win}.',
    thenWin: ', then Windows',
    nextSimpleH: 'Coming later, as updates',
    nextExpertH: 'Coming next, as updates',
    next: [
      { html: '<b>macOS, iPhone and iPad</b>, with Apple Pencil support.' },
      { v: 'simple', html: '<b>Change a figure by dragging it</b>: move a point on a chart or diagram in a document, and its numbers change in the text.' },
      { v: 'expert', html: '<b>Typst figure editor</b>: drag handles on a rendered figure change the numbers in its <code>.typ</code> source.' },
      { v: 'simple', html: '<b>Read PDFs inside Octapse</b>: search them, jump to a chapter or page, and keep notes next to each one.' },
      { v: 'expert', html: '<b>Built-in PDF reader</b>: search, outline, links to a page and notes beside each PDF.' },
      { v: 'simple', html: '<b>Flashcards</b> written in your notes, to study offline on your phone.' },
      { v: 'expert', html: '<b>Flashcards</b> written in your notes, reviewed offline on your phone.' },
      { v: 'simple', html: '<b>Save web pages into your notes</b>, and let other programs on your device add notes. Off until you switch it on, with no account.' },
      { v: 'expert', html: '<b>Local API and web clipper</b>, off by default, with no account.' },
      { v: 'simple', html: '<b>Bring notes over from other apps</b>{apps}, with a preview, a backup first and undo.' },
      { v: 'expert', html: '<b>Importers</b>{apps}, with a preview, a snapshot first and undo.' },
    ],
    appsSimpleHtml: ' such as Evernote and Notion',
    appsExpertHtml: ' for Evernote (<code>.enex</code>) and Notion',
    neverH: 'What Octapse will never build',
    neverSimple: 'A format only Octapse can read, a required account, watching what you do, points and streaks to keep you hooked, or changes to your notes behind your back.',
    neverExpert: 'A closed database, a required account, telemetry or tracking, streaks or badges, or silent rewrites of your notes.',
    endHeadline: 'Want to try the tools live?',
    endSecondary: 'Open interactive demo',
  },
  de: {
    title: 'Roadmap | Octapse',
    description: 'Was in Octapse v0.1.0 enthalten ist und was als Nächstes kommt.',
    kicker: 'Roadmap',
    h1: 'Was erscheint, was als Nächstes kommt, was nie kommt.',
    ledeSimple: 'Keine versprochenen Termine: Jeder Teil erscheint, wenn er auf echten Handys und Computern gut funktioniert.',
    ledeExpert: 'Keine Termine: Jeder Punkt erscheint, wenn er auf echten Geräten funktioniert.',
    sectionLabel: 'Roadmap',
    after: 'Nach v0.1.0',
    never: 'Nie',
    firstSimpleH: 'In der ersten Version',
    firstExpertH: 'Enthalten in v0.1.0',
    firstSimpleHtml: [
      '<b>Die Grundlagen:</b> Notizen, gespeichert als gewöhnliche Dateien, Links zwischen Notizen, Suche und To-do-Listen mit Fälligkeitsdatum und Wiederholungen.',
      '<b>Extras zum Einschalten:</b> ein Tagesplaner, Boards, eine „Was zuerst“-Ansicht und eine Heute-Liste, eine Karte deiner Links, Pinnwände, Mindmaps, ein Whiteboard, Handschrift mit dem Stift und Matheformeln.',
      '<b>Außerdem dabei:</b> Backups, die du wiederherstellen kannst, zusätzliche Fenster und schnelle Notizen.',
    ],
    firstExpertHtml: 'Einfache <code>.md</code>-Ordner, der Editor, Rückverweise, Suche, Aufgaben und wiederkehrende Aufgaben, der optionale Planer, Kanban, Eisenhower und Heute, Graph, Canvas, Mindmaps, Whiteboard, Handschrift mit Stift, KaTeX, Sicherungspunkte und Backups, Pop-out-Fenster und Schnellerfassung.',
    pdfSimple: 'Saubere PDFs',
    syncSimple: 'Synchronisierung zwischen deinen Geräten über einen Speicherdienst deiner Wahl',
    pdfExpert: 'Typst- und PDF-Export',
    syncExpert: 'WebDAV-Synchronisierung',
    platforms: 'Zuerst Linux und Android{win}.',
    thenWin: ', danach Windows',
    nextSimpleH: 'Kommt später, als Updates',
    nextExpertH: 'Kommt als Nächstes, als Updates',
    next: [
      { html: '<b>macOS, iPhone und iPad</b>, mit Unterstützung für den Apple Pencil.' },
      { v: 'simple', html: '<b>Eine Abbildung durch Ziehen ändern</b>: Verschieb einen Punkt in einem Diagramm oder einer Grafik in einem Dokument, und seine Zahlen ändern sich im Text.' },
      { v: 'expert', html: '<b>Typst-Abbildungseditor</b>: Ziehpunkte an einer gerenderten Abbildung ändern die Zahlen in ihrer <code>.typ</code>-Quelle.' },
      { v: 'simple', html: '<b>PDFs direkt in Octapse lesen</b>: Durchsuche sie, spring zu einem Kapitel oder einer Seite und halte zu jedem PDF Notizen daneben fest.' },
      { v: 'expert', html: '<b>Eingebauter PDF-Reader</b>: Suche, Gliederung, Links auf eine Seite und Notizen neben jedem PDF.' },
      { v: 'simple', html: '<b>Karteikarten</b>, in deinen Notizen geschrieben, zum Lernen offline auf dem Handy.' },
      { v: 'expert', html: '<b>Karteikarten</b>, in deinen Notizen geschrieben, offline auf dem Handy wiederholt.' },
      { v: 'simple', html: '<b>Webseiten in deinen Notizen speichern</b> und andere Programme auf deinem Gerät Notizen hinzufügen lassen. Aus, bis du es einschaltest, und ohne Konto.' },
      { v: 'expert', html: '<b>Lokale API und Web-Clipper</b>, standardmäßig aus, ohne Konto.' },
      { v: 'simple', html: '<b>Notizen aus anderen Apps mitnehmen</b>{apps}, mit Vorschau, vorher einem Backup und der Möglichkeit, alles rückgängig zu machen.' },
      { v: 'expert', html: '<b>Importer</b>{apps}, mit Vorschau, vorab einem Sicherungspunkt und Rückgängig.' },
    ],
    appsSimpleHtml: ' wie Evernote und Notion',
    appsExpertHtml: ' für Evernote (<code>.enex</code>) und Notion',
    neverH: 'Was Octapse nie bauen wird',
    neverSimple: 'Ein Format, das nur Octapse lesen kann, ein Pflichtkonto, das Beobachten deines Verhaltens, Punkte und Serien, die dich bei der Stange halten sollen, oder Änderungen an deinen Notizen hinter deinem Rücken.',
    neverExpert: 'Eine geschlossene Datenbank, ein Pflichtkonto, Telemetrie oder Tracking, Streaks oder Abzeichen oder stilles Umschreiben deiner Notizen.',
    endHeadline: 'Willst du die Werkzeuge live ausprobieren?',
    endSecondary: 'Interaktive Demo öffnen',
  },
  it: {
    title: 'Roadmap | Octapse',
    description: 'Cosa c’è in Octapse v0.1.0 e cosa arriverà dopo.',
    kicker: 'Roadmap',
    h1: 'Cosa esce, cosa arriva dopo, cosa non arriverà mai.',
    ledeSimple: 'Nessuna data promessa: ogni parte esce quando funziona bene su telefoni e computer veri.',
    ledeExpert: 'Nessuna data: ogni elemento esce quando funziona su dispositivi reali.',
    sectionLabel: 'Roadmap',
    after: 'Dopo v0.1.0',
    never: 'Mai',
    firstSimpleH: 'Nella prima versione',
    firstExpertH: 'Incluso in v0.1.0',
    firstSimpleHtml: [
      '<b>Le basi:</b> note salvate come file normali, link tra le note, ricerca e liste di cose da fare con scadenze e ripetizioni.',
      '<b>Extra da attivare:</b> un pianificatore della giornata, bacheche, una vista «cosa prima» e una lista Oggi, una mappa dei tuoi link, pannelli liberi per appunti, mappe mentali, una lavagna, la scrittura a mano con la penna e le formule matematiche.',
      '<b>Incluso anche:</b> backup che puoi ripristinare, finestre aggiuntive e note veloci.',
    ],
    firstExpertHtml: 'Cartelle di file <code>.md</code> semplici, l’editor, backlink, ricerca, attività e attività ricorrenti, il pianificatore facoltativo, Kanban, Eisenhower e Oggi, grafo, canvas, mappe mentali, lavagna, inchiostro con la penna, KaTeX, istantanee e backup, finestre separate e cattura rapida.',
    pdfSimple: 'PDF ordinati',
    syncSimple: 'Sincronizzazione tra i tuoi dispositivi tramite un servizio di archiviazione che scegli tu',
    pdfExpert: 'Esportazione Typst e PDF',
    syncExpert: 'Sincronizzazione WebDAV',
    platforms: 'Prima Linux e Android{win}.',
    thenWin: ', poi Windows',
    nextSimpleH: 'In arrivo più avanti, come aggiornamenti',
    nextExpertH: 'In arrivo, come aggiornamenti',
    next: [
      { html: '<b>macOS, iPhone e iPad</b>, con supporto per Apple Pencil.' },
      { v: 'simple', html: '<b>Cambiare una figura trascinandola</b>: sposta un punto su un grafico o un diagramma in un documento, e i suoi numeri cambiano nel testo.' },
      { v: 'expert', html: '<b>Editor di figure Typst</b>: le maniglie di trascinamento su una figura renderizzata cambiano i numeri nel suo sorgente <code>.typ</code>.' },
      { v: 'simple', html: '<b>Leggere i PDF dentro Octapse</b>: cercarci dentro, saltare a un capitolo o a una pagina e tenere note accanto a ciascuno.' },
      { v: 'expert', html: '<b>Lettore PDF integrato</b>: ricerca, indice, link a una pagina e note accanto a ogni PDF.' },
      { v: 'simple', html: '<b>Flashcard</b> scritte nelle tue note, per studiare offline sul telefono.' },
      { v: 'expert', html: '<b>Flashcard</b> scritte nelle tue note, ripassate offline sul telefono.' },
      { v: 'simple', html: '<b>Salvare pagine web nelle tue note</b>, e lasciare che altri programmi sul tuo dispositivo aggiungano note. Spento finché non lo attivi, e senza account.' },
      { v: 'expert', html: '<b>API locale e web clipper</b>, disattivati di default, senza account.' },
      { v: 'simple', html: '<b>Portare le note da altre app</b>{apps}, con un’anteprima, prima un backup e la possibilità di annullare.' },
      { v: 'expert', html: '<b>Importatori</b>{apps}, con anteprima, prima un’istantanea e annullamento.' },
    ],
    appsSimpleHtml: ' come Evernote e Notion',
    appsExpertHtml: ' per Evernote (<code>.enex</code>) e Notion',
    neverH: 'Cosa Octapse non costruirà mai',
    neverSimple: 'Un formato che solo Octapse sa leggere, un account obbligatorio, l’osservazione di ciò che fai, punti e serie fatti per crearti dipendenza, o modifiche alle tue note alle tue spalle.',
    neverExpert: 'Un database chiuso, un account obbligatorio, telemetria o tracciamento, streak o badge, o riscritture silenziose delle tue note.',
    endHeadline: 'Vuoi provare gli strumenti dal vivo?',
    endSecondary: 'Apri la demo interattiva',
  },
};
