// Strings of /roadmap in every language (src/i18n/index.ts). Fields ending in Html may hold <b> and <code> and are
// rendered with set:html. {win} is filled with thenWin when gates.windows is on; {apps} with appsSimpleHtml or
// appsExpertHtml when gates.appNames is on. Terms: the app's glossary, then src/i18n/GLOSSARY.md.
import type { Dict } from '../index';
import { roadmap as roadmap_fr } from '../data/roadmap.fr';
import { roadmap as roadmap_es } from '../data/roadmap.es';
import { roadmap as roadmap_pt } from '../data/roadmap.pt';
import { roadmap as roadmap_pl } from '../data/roadmap.pl';
import { roadmap as roadmap_cs } from '../data/roadmap.cs';
import { roadmap as roadmap_tr } from '../data/roadmap.tr';
import { roadmap as roadmap_ja } from '../data/roadmap.ja';
import { roadmap as roadmap_ru } from '../data/roadmap.ru';
import { roadmap as roadmap_uk } from '../data/roadmap.uk';
import { roadmap as roadmap_sr } from '../data/roadmap.sr';
import { roadmap as roadmap_hr } from '../data/roadmap.hr';
import { roadmap as roadmap_bs } from '../data/roadmap.bs';
import { roadmap as roadmap_gsw } from '../data/roadmap.gsw';
import { roadmap as roadmap_barit } from '../data/roadmap.bar-it';

export type Item = { v?: 'simple' | 'expert'; html: string }; // v: shown in that voice only; none: both voices

export type Roadmap = {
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
  moreSimpleHtml: string; // calendar, reminders, app lock, languages (gates.releaseFeatures)
  moreExpertHtml: string;
  newSimpleHtml: string; // plots, shortcuts, themes (gates.releaseFeatures)
  newExpertHtml: string;
  first: Item[]; // larger parts of the first version, one paragraph each; the importer lines hold {apps}
  pdfSimple: string; // followed by a Beta tag
  syncSimple: string; // followed by a Beta tag
  pdfExpert: string;
  syncExpert: string;
  platforms: string; // {win}
  thenWin: string;
  nextSimpleH: string;
  nextExpertH: string;
  next: Item[]; // after the first version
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
    moreSimpleHtml: '<b>For your day:</b> a calendar by day, week, month or year, reminders you set yourself, a lock for the app, and 19 languages.',
    moreExpertHtml: 'A calendar module (day, 3–4 days, week, month, year), reminders with <code>@remind(…)</code>, an app lock and 19 interface languages.',
    newSimpleHtml: '<b>For study and work:</b> charts drawn from formulas, with a collection of ready ones, keyboard shortcuts you choose yourself, and ready-made colour themes.',
    newExpertHtml: 'Plots from formulas and data with a library by subject, custom keyboard shortcuts and built-in colour themes.',
    first: [
      { v: 'simple', html: '<b>Read PDFs inside Octapse</b>: search them, jump to a chapter or page, and keep notes next to each one.' },
      { v: 'expert', html: '<b>Built-in PDF reader</b>: search, outline, links to a page and notes beside each PDF.' },
      { v: 'simple', html: '<b>Bring notes over from other apps</b>{apps}, with a preview, a backup first and undo.' },
      { v: 'expert', html: '<b>Importers</b>{apps}, with a preview, a snapshot first and undo.' },
      { v: 'simple', html: '<b>Change a figure by dragging it</b>: move a point on a chart or diagram in a document, and its numbers change in the text.' },
      { v: 'expert', html: '<b>Typst figure editor</b>: drag handles on a rendered figure change the numbers in its <code>.typ</code> source.' },
    ],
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
      { v: 'simple', html: '<b>Flashcards</b> written in your notes, to study offline on your phone.' },
      { v: 'expert', html: '<b>Flashcards</b> written in your notes, reviewed offline on your phone.' },
      { v: 'simple', html: '<b>Save web pages into your notes</b>, and let other programs on your device add notes. Off until you switch it on, with no account.' },
      { v: 'expert', html: '<b>Local API and web clipper</b>, off by default, with no account.' },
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
    moreSimpleHtml: '<b>Für deinen Tag:</b> ein Kalender nach Tag, Woche, Monat oder Jahr, Erinnerungen, die du selbst setzt, eine Sperre für die App und 19 Sprachen.',
    moreExpertHtml: 'Ein Kalendermodul (Tag, 3–4 Tage, Woche, Monat, Jahr), Erinnerungen mit <code>@remind(…)</code>, eine App-Sperre und 19 Oberflächensprachen.',
    newSimpleHtml: '<b>Für Studium und Arbeit:</b> Diagramme aus Formeln, mit einer Sammlung fertiger Beispiele, Tastenkürzel nach deiner Wahl und fertige Farbdesigns.',
    newExpertHtml: 'Plots aus Formeln und Daten mit einer nach Fächern geordneten Bibliothek, eigene Tastenkürzel und mitgelieferte Farbdesigns.',
    first: [
      { v: 'simple', html: '<b>PDFs direkt in Octapse lesen</b>: Durchsuche sie, spring zu einem Kapitel oder einer Seite und halte zu jedem PDF Notizen daneben fest.' },
      { v: 'expert', html: '<b>Eingebauter PDF-Reader</b>: Suche, Gliederung, Links auf eine Seite und Notizen neben jedem PDF.' },
      { v: 'simple', html: '<b>Notizen aus anderen Apps mitnehmen</b>{apps}, mit Vorschau, vorher einem Backup und der Möglichkeit, alles rückgängig zu machen.' },
      { v: 'expert', html: '<b>Importer</b>{apps}, mit Vorschau, vorab einem Sicherungspunkt und Rückgängig.' },
      { v: 'simple', html: '<b>Eine Abbildung durch Ziehen ändern</b>: Verschieb einen Punkt in einem Diagramm oder einer Grafik in einem Dokument, und seine Zahlen ändern sich im Text.' },
      { v: 'expert', html: '<b>Typst-Abbildungseditor</b>: Ziehpunkte an einer gerenderten Abbildung ändern die Zahlen in ihrer <code>.typ</code>-Quelle.' },
    ],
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
      { v: 'simple', html: '<b>Karteikarten</b>, in deinen Notizen geschrieben, zum Lernen offline auf dem Handy.' },
      { v: 'expert', html: '<b>Karteikarten</b>, in deinen Notizen geschrieben, offline auf dem Handy wiederholt.' },
      { v: 'simple', html: '<b>Webseiten in deinen Notizen speichern</b> und andere Programme auf deinem Gerät Notizen hinzufügen lassen. Aus, bis du es einschaltest, und ohne Konto.' },
      { v: 'expert', html: '<b>Lokale API und Web-Clipper</b>, standardmäßig aus, ohne Konto.' },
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
    moreSimpleHtml: '<b>Per la tua giornata:</b> un calendario per giorno, settimana, mese o anno, promemoria che imposti tu, un blocco per l’app e 19 lingue.',
    moreExpertHtml: 'Un modulo calendario (giorno, 3–4 giorni, settimana, mese, anno), promemoria con <code>@remind(…)</code>, un blocco dell’app e 19 lingue dell’interfaccia.',
    newSimpleHtml: '<b>Per lo studio e il lavoro:</b> grafici disegnati dalle formule, con una raccolta di esempi pronti, scorciatoie da tastiera scelte da te e temi di colore già pronti.',
    newExpertHtml: 'Grafici da formule e dati con una libreria per materia, scorciatoie da tastiera personalizzate e temi di colore inclusi.',
    first: [
      { v: 'simple', html: '<b>Leggere i PDF dentro Octapse</b>: cercarci dentro, saltare a un capitolo o a una pagina e tenere note accanto a ciascuno.' },
      { v: 'expert', html: '<b>Lettore PDF integrato</b>: ricerca, indice, link a una pagina e note accanto a ogni PDF.' },
      { v: 'simple', html: '<b>Portare le note da altre app</b>{apps}, con un’anteprima, prima un backup e la possibilità di annullare.' },
      { v: 'expert', html: '<b>Importatori</b>{apps}, con anteprima, prima un’istantanea e annullamento.' },
      { v: 'simple', html: '<b>Cambiare una figura trascinandola</b>: sposta un punto su un grafico o un diagramma in un documento, e i suoi numeri cambiano nel testo.' },
      { v: 'expert', html: '<b>Editor di figure Typst</b>: le maniglie di trascinamento su una figura renderizzata cambiano i numeri nel suo sorgente <code>.typ</code>.' },
    ],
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
      { v: 'simple', html: '<b>Flashcard</b> scritte nelle tue note, per studiare offline sul telefono.' },
      { v: 'expert', html: '<b>Flashcard</b> scritte nelle tue note, ripassate offline sul telefono.' },
      { v: 'simple', html: '<b>Salvare pagine web nelle tue note</b>, e lasciare che altri programmi sul tuo dispositivo aggiungano note. Spento finché non lo attivi, e senza account.' },
      { v: 'expert', html: '<b>API locale e web clipper</b>, disattivati di default, senza account.' },
    ],
    appsSimpleHtml: ' come Evernote e Notion',
    appsExpertHtml: ' per Evernote (<code>.enex</code>) e Notion',
    neverH: 'Cosa Octapse non costruirà mai',
    neverSimple: 'Un formato che solo Octapse sa leggere, un account obbligatorio, l’osservazione di ciò che fai, punti e serie fatti per crearti dipendenza, o modifiche alle tue note alle tue spalle.',
    neverExpert: 'Un database chiuso, un account obbligatorio, telemetria o tracciamento, streak o badge, o riscritture silenziose delle tue note.',
    endHeadline: 'Vuoi provare gli strumenti dal vivo?',
    endSecondary: 'Apri la demo interattiva',
  },
  sq: {
    title: 'Plani i zhvillimit | Octapse',
    description: 'Çfarë përmban Octapse v0.1.0 dhe çfarë vjen më pas.',
    kicker: 'Plani i zhvillimit',
    h1: 'Çfarë del, çfarë vjen më pas, çfarë nuk do të vijë kurrë.',
    ledeSimple: 'Asnjë datë e premtuar: çdo pjesë del kur punon mirë në telefona dhe kompjuterë të vërtetë.',
    ledeExpert: 'Pa data: çdo element del kur punon në pajisje reale.',
    sectionLabel: 'Plani i zhvillimit',
    after: 'Pas v0.1.0',
    never: 'Kurrë',
    firstSimpleH: 'Në versionin e parë',
    firstExpertH: 'Pjesë e v0.1.0',
    firstSimpleHtml: [
      '<b>Bazat:</b> shënime të ruajtura si skedarë të zakonshëm, lidhje mes shënimeve, kërkim dhe lista detyrash me afate dhe përsëritje.',
      '<b>Shtesa që i aktivizoni vetë:</b> një planifikues i ditës, tabela, një pamje „çfarë më parë“ dhe një listë Sot, një hartë e lidhjeve tuaja, tabela për kartela, harta mendore, një tabelë e bardhë, shkrim me dorë me laps dhe formula matematikore.',
      '<b>Përfshihen edhe:</b> kopje rezervë që mund t’i riktheni, dritare shtesë dhe shënime të shpejta.',
    ],
    firstExpertHtml: 'Dosje me skedarë të thjeshtë <code>.md</code>, redaktuesi, lidhjet kthyese, kërkimi, detyrat dhe detyrat që përsëriten, planifikuesi opsional, Kanban, Eisenhower dhe Sot, grafi, kanavaca, hartat mendore, tabela e bardhë, shkrimi me dorë me stilus, KaTeX, pamjet e çastit dhe kopjet rezervë, dritaret e shkëputura dhe shënimi i shpejtë.',
    moreSimpleHtml: '<b>Për ditën tuaj:</b> një kalendar sipas ditës, javës, muajit ose vitit, kujtesa që i vendosni vetë, një kyçje për aplikacionin dhe 19 gjuhë.',
    moreExpertHtml: 'Një modul kalendari (ditë, 3–4 ditë, javë, muaj, vit), kujtesa me <code>@remind(…)</code>, kyçje e aplikacionit dhe 19 gjuhë të ndërfaqes.',
    newSimpleHtml: '<b>Për studime dhe punë:</b> grafikë të vizatuar nga formula, me një përmbledhje shembujsh të gatshëm, shkurtore tastiere që i zgjidhni vetë dhe tema ngjyrash të gatshme.',
    newExpertHtml: 'Grafikë nga formula dhe të dhëna me një bibliotekë sipas lëndëve, shkurtore tastiere të personalizuara dhe tema ngjyrash të përfshira.',
    first: [
      { v: 'simple', html: '<b>Lexoni PDF brenda Octapse</b>: kërkoni në to, kaloni te një kapitull ose faqe dhe mbani shënime pranë secilit.' },
      { v: 'expert', html: '<b>Lexues PDF i integruar</b>: kërkim, pasqyrë e lëndës, lidhje te një faqe dhe shënime pranë çdo PDF-je.' },
      { v: 'simple', html: '<b>Sillni shënime nga aplikacione të tjera</b>{apps}, me parapamje, me një kopje rezervë më parë dhe me zhbërje.' },
      { v: 'expert', html: '<b>Importues</b>{apps}, me parapamje, me një pamje të çastit më parë dhe me zhbërje.' },
      { v: 'simple', html: '<b>Ndryshoni një figurë duke e tërhequr</b>: lëvizni një pikë në një grafik ose diagram në një dokument, dhe numrat e saj ndryshojnë në tekst.' },
      { v: 'expert', html: '<b>Redaktues figurash Typst</b>: dorezat e tërheqjes në një figurë të vizatuar ndryshojnë numrat në burimin e saj <code>.typ</code>.' },
    ],
    pdfSimple: 'PDF të rregullta',
    syncSimple: 'Sinkronizim mes pajisjeve tuaja përmes një shërbimi ruajtjeje që zgjidhni ju',
    pdfExpert: 'Eksportim në Typst dhe PDF',
    syncExpert: 'Sinkronizim me WebDAV',
    platforms: 'Fillimisht Linux dhe Android{win}.',
    thenWin: ', pastaj Windows',
    nextSimpleH: 'Vijnë më vonë, si përditësime',
    nextExpertH: 'Vijnë më pas, si përditësime',
    next: [
      { html: '<b>macOS, iPhone dhe iPad</b>, me mbështetje për Apple Pencil.' },
      { v: 'simple', html: '<b>Kartela mësimi</b> të shkruara në shënimet tuaja, për të mësuar pa internet në telefon.' },
      { v: 'expert', html: '<b>Kartela mësimi</b> të shkruara në shënimet tuaja, të përsëritura pa internet në telefon.' },
      { v: 'simple', html: '<b>Ruani faqe interneti në shënimet tuaja</b>, dhe lejoni programe të tjera në pajisjen tuaj të shtojnë shënime. Joaktiv derisa ta aktivizoni, pa llogari.' },
      { v: 'expert', html: '<b>API lokale dhe ruajtës faqesh interneti</b>, joaktive si parazgjedhje, pa llogari.' },
    ],
    appsSimpleHtml: ' si Evernote dhe Notion',
    appsExpertHtml: ' për Evernote (<code>.enex</code>) dhe Notion',
    neverH: 'Çfarë Octapse nuk do të ndërtojë kurrë',
    neverSimple: 'Një format që vetëm Octapse e lexon, një llogari të detyrueshme, vëzhgimin e asaj që bëni, pikë dhe seri ditësh për t’ju mbajtur të lidhur, ose ndryshime në shënimet tuaja pa dijeninë tuaj.',
    neverExpert: 'Një bazë të dhënash të mbyllur, një llogari të detyrueshme, telemetri ose gjurmim, seri ditësh ose distinktivë, ose rishkrime të heshtura të shënimeve tuaja.',
    endHeadline: 'Doni t’i provoni veglat drejtpërdrejt?',
    endSecondary: 'Hapni demon interaktive',
  },
  zh: {
    title: '路线图 | Octapse',
    description: 'Octapse v0.1.0 包含哪些内容，接下来会有什么。',
    kicker: '路线图',
    h1: '会推出什么，接下来做什么，永远不做什么。',
    ledeSimple: '不承诺日期：每个部分在真实的手机和电脑上运行良好后才会推出。',
    ledeExpert: '没有日期：每一项在真实设备上可用后才会发布。',
    sectionLabel: '路线图',
    after: 'v0.1.0 之后',
    never: '永不',
    firstSimpleH: '第一个版本包含',
    firstExpertH: 'v0.1.0 包含',
    firstSimpleHtml: [
      '<b>基础功能：</b>笔记以普通文件保存，笔记之间的链接，搜索，以及带截止日期和重复设置的待办清单。',
      '<b>可以开启的附加功能：</b>日程安排、看板、“先做什么”视图和“今天”清单、链接关系图、图钉板、思维导图、白板、用笔手写，以及数学公式。',
      '<b>还包括：</b>可恢复的备份、额外的窗口和快速笔记。',
    ],
    firstExpertHtml: '纯 <code>.md</code> 文件夹、编辑器、反向链接、搜索、任务和重复任务、可选的日程、看板、四象限和“今天”、关系图谱、画布、思维导图、白板、手写笔书写、KaTeX、快照和备份、弹出窗口，以及速记。',
    moreSimpleHtml: '<b>日常使用：</b>可按日、周、月、年查看的日历，由你自己设置的提醒，应用锁，以及 19 种语言。',
    moreExpertHtml: '日历模块（日、3–4 日、周、月、年），使用 <code>@remind(…)</code> 的提醒，应用锁，以及 19 种界面语言。',
    newSimpleHtml: '<b>学习与工作：</b>根据公式绘制的图表，并附带一批现成示例；由你自己选择的键盘快捷键；以及现成的颜色主题。',
    newExpertHtml: '根据公式和数据绘制的图表，附带按学科分类的图表库；自定义键盘快捷键；以及内置颜色主题。',
    first: [
      { v: 'simple', html: '<b>在 Octapse 里阅读 PDF</b>：搜索内容，跳到某一章或某一页，并在每个 PDF 旁边记笔记。' },
      { v: 'expert', html: '<b>内置 PDF 阅读器</b>：搜索、大纲、指向某一页的链接，以及每个 PDF 旁边的笔记。' },
      { v: 'simple', html: '<b>从其他应用迁移笔记</b>{apps}，先预览、先备份，还能撤销。' },
      { v: 'expert', html: '<b>导入工具</b>{apps}，带预览、事先快照和撤销。' },
      { v: 'simple', html: '<b>拖动图形来修改它</b>：在文档里移动图表或示意图上的一个点，文本中对应的数字也会跟着变。' },
      { v: 'expert', html: '<b>Typst 图形编辑器</b>：拖动渲染后图形上的控制点，会修改其 <code>.typ</code> 源码中的数字。' },
    ],
    pdfSimple: '整洁的 PDF',
    syncSimple: '通过你选择的存储服务，在你的设备之间同步',
    pdfExpert: 'Typst 和 PDF 导出',
    syncExpert: 'WebDAV 同步',
    platforms: '先支持 Linux 和 Android{win}。',
    thenWin: '，随后是 Windows',
    nextSimpleH: '之后以更新的形式推出',
    nextExpertH: '接下来以更新的形式推出',
    next: [
      { html: '<b>macOS、iPhone 和 iPad</b>，支持 Apple Pencil。' },
      { v: 'simple', html: '<b>记忆卡片</b>直接写在你的笔记里，可以在手机上离线复习。' },
      { v: 'expert', html: '<b>记忆卡片</b>写在你的笔记里，在手机上离线复习。' },
      { v: 'simple', html: '<b>把网页保存到笔记里</b>，并允许设备上的其他程序添加笔记。在你开启之前一直关闭，无需账号。' },
      { v: 'expert', html: '<b>本地 API 和网页剪藏</b>，默认关闭，无需账号。' },
    ],
    appsSimpleHtml: '，例如 Evernote 和 Notion',
    appsExpertHtml: '：支持 Evernote（<code>.enex</code>）和 Notion',
    neverH: 'Octapse 永远不会做的事',
    neverSimple: '只有 Octapse 才能读取的格式、必须注册的账号、监视你的一举一动、用积分和连续打卡让你上瘾，或者背着你修改你的笔记。',
    neverExpert: '封闭的数据库、强制账号、遥测或跟踪、连续打卡或徽章，或者悄悄改写你的笔记。',
    endHeadline: '想亲手试试这些工具？',
    endSecondary: '打开交互式演示',
  },
  fr: roadmap_fr,
  es: roadmap_es,
  pt: roadmap_pt,
  pl: roadmap_pl,
  cs: roadmap_cs,
  tr: roadmap_tr,
  ja: roadmap_ja,
  ru: roadmap_ru,
  uk: roadmap_uk,
  sr: roadmap_sr,
  hr: roadmap_hr,
  bs: roadmap_bs,
  gsw: roadmap_gsw,
  'bar-it': roadmap_barit,
};
