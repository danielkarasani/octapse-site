// Strings of the two hero previews on the home page in every language (src/i18n/index.ts):
// <SimpleHeroDemo /> (Simple voice) and <HeroPreview /> (Expert voice). The texts the home page script writes after
// a click are here too; the components render them into data-* attributes ({n} is a count). Fields ending in Html
// are rendered with set:html and hold {link}, filled in by the component. Example note and file names may differ
// between languages but stay the same between a preview and its saved-file view.
import type { Dict } from '../index';
import { hero as hero_fr } from '../data/hero.fr';
import { hero as hero_es } from '../data/hero.es';
import { hero as hero_pt } from '../data/hero.pt';
import { hero as hero_pl } from '../data/hero.pl';
import { hero as hero_cs } from '../data/hero.cs';
import { hero as hero_tr } from '../data/hero.tr';
import { hero as hero_ja } from '../data/hero.ja';
import { hero as hero_ru } from '../data/hero.ru';
import { hero as hero_uk } from '../data/hero.uk';
import { hero as hero_sr } from '../data/hero.sr';
import { hero as hero_hr } from '../data/hero.hr';
import { hero as hero_bs } from '../data/hero.bs';
import { hero as hero_gsw } from '../data/hero.gsw';
import { hero as hero_barit } from '../data/hero.bar-it';

export type Task = { label: string; path: string; status: string; file: string; badge: string };

export type Hero = {
  simple: {
    figure: string;
    tabs: string;
    tabWrite: string;
    tabSketch: string;
    tabFolder: string;
    noteLbl: string;
    noteTitle: string;
    noteCopy: string;
    task1: string;
    task2: string;
    peek: string;
    peekHide: string;
    todayLbl: string;
    countNone: string;
    countOne: string; // {n}
    countOther: string; // {n}
    foot: string;
    padLbl: string;
    padTitle: string;
    padCopy: string;
    clear: string;
    padAria: string;
    padGuide: string;
    folderLbl: string;
    folderTitle: string;
    folderCopy: string;
    bullets: string[];
    folderAria: string;
    folderHead: string;
    files: string[]; // four labels in the folder drawing
    cap: string;
  };
  expert: {
    figure: string;
    devBar: string;
    devices: Record<'desktop' | 'tablet' | 'phone', string>;
    tabsAria: string;
    tabs: Record<'everyday' | 'study' | 'writing' | 'tech', Task>;
    raw: string; // mode button while the preview shows
    preview: string; // mode button while the plain file shows
    focus: string;
    sideAria: string;
    sideLbl: string;
    tags: string[];
    done: string;
    dueTitle: string;
    today: string;
    fri: string;
    everyday: { title: string; pHtml: string; rawP: string; tasks: string[]; liveLabel: string; liveValue: string; liveBadge: string; hint: string };
    study: { title: string; rawTitle: string; p: string; task: string; inkAria: string; isotherm: string; sketchFile: string; drawHere: string; clear: string };
    writing: { title: string; pHtml: string; meeting: string; chapters: string; rawP: string; tasks: string[]; statusTitle: string; meta: string[] };
    tech: { title: string; head: string[]; rows: string[][]; aria: string; pv: string; load: string; dispatch: string };
    phoneBar: string;
    phone: string[];
    footLink: string;
    cap: string;
  };
};

export const hero: Dict<Hero> = {
  en: {
    simple: {
      figure: 'Simple interactive preview of Octapse',
      tabs: 'Try three everyday actions',
      tabWrite: 'Write & Check Off',
      tabSketch: 'Sketch & Draw',
      tabFolder: 'Your Folder',
      noteLbl: 'Your note',
      noteTitle: 'Weekend Trip & Reading List',
      noteCopy: 'Write naturally and add a simple checkbox whenever something needs doing.',
      task1: 'Pack rain jacket and trail map',
      task2: 'Read Chapter 4 of Invisible Cities',
      peek: 'Peek at the saved file',
      peekHide: 'Hide saved file',
      todayLbl: 'Automatic Today list',
      countNone: 'All caught up for today',
      countOne: '{n} item left for today',
      countOther: '{n} items left for today',
      foot: 'No separate to-do app needed. Tick an item in the note and your list updates right away.',
      padLbl: 'Open drawing pad',
      padTitle: 'Sketch ideas right beside your words.',
      padCopy: 'Use a mouse, finger, or tablet stylus to draw a rough room plan, diagram, or quick doodle. Every sketch saves as a standard image file that opens in any browser.',
      clear: 'Clear drawing',
      padAria: 'Interactive drawing pad; drag to sketch',
      padGuide: 'Draw anywhere here',
      folderLbl: 'One ordinary folder',
      folderTitle: 'Your work stays right on your device.',
      folderCopy: 'Octapse does not lock notes inside a hidden cloud account. Pick a folder on your computer or phone — every note, sketch, and photo lives there as a normal file.',
      bullets: ['Saved on your own device', 'Opens in any plain text editor', 'Never locked behind an account'],
      folderAria: 'Diagram showing My Notes folder holding Trip-Plan.md, Reading.md, Sketch.svg, and Photos',
      folderHead: 'My Notes /',
      files: ['Trip-Plan.md', 'Reading.md', 'Sketch.svg', 'Photos /'],
      cap: 'Interactive preview — try checking a task, peeking at the saved file, or sketching above.',
    },
    expert: {
      figure: 'Interactive preview of Octapse',
      devBar: 'Preview device form factor',
      devices: { desktop: 'Desktop', tablet: 'Tablet', phone: 'Phone' },
      tabsAria: 'Sample folder preview',
      tabs: {
        everyday: { label: 'Everyday', path: 'Personal / Weekly-Plan.md', status: '1 of 3 tasks done · Minimal byte-preserving edits', file: 'Weekly-Plan.md', badge: 'Today' },
        study: { label: 'Study', path: 'Study / Thermodynamics-L04.md', status: 'Inline KaTeX + open Lecture-Sketch.ink.svg', file: 'Thermodynamics-L04.md', badge: 'Ink' },
        writing: { label: 'Writing', path: 'Work / Product-Launch.md', status: '2 backlinks · #status/ tags live', file: 'Product-Launch.md', badge: 'Board' },
        tech: { label: 'Engineering', path: 'Energy / Microgrid-PV.md', status: 'Maths table + vector Microgrid-Dispatch.ink.svg', file: 'Microgrid-PV.md', badge: 'Maths' },
      },
      raw: 'Plain .md',
      preview: 'Preview',
      focus: 'Focus',
      sideAria: 'Sample folder files',
      sideLbl: 'My Notes Folder',
      tags: ['#week', '#exam', '#draft', '#energy'],
      done: 'Done',
      dueTitle: 'Click to toggle due date',
      today: 'Today',
      fri: 'Fri',
      everyday: {
        title: 'Weekly Plan',
        pHtml: 'Keep errands, shopping lists, and focus logs in plain files beside {link}.',
        rawP: 'Keep errands, shopping lists, and focus logs beside [[2026-12-18]].',
        tasks: ['Outline monthly budget', 'Book train tickets', 'Finish Thermodynamics review'],
        liveLabel: 'Edit live note line',
        liveValue: 'Draft weekend hiking route',
        liveBadge: 'Live line 6',
        hint: 'Tick a task, edit line 6, or flip Plain .md above.',
      },
      study: {
        title: 'Thermodynamics — Lecture 04',
        rawTitle: 'Thermodynamics - Lecture 04',
        p: 'Typed lecture formulas sit beside tablet ink diagrams without proprietary export formats.',
        task: 'Derive entropy balance for Problem Set 3',
        inkAria: 'Carnot pressure-volume cycle interactive stylus sketch',
        isotherm: 'T_H isotherm',
        sketchFile: 'Lecture-Sketch.ink.svg',
        drawHere: 'Draw here',
        clear: 'Clear ink',
      },
      writing: {
        title: 'Product Launch Brief',
        pHtml: 'Draft prose cleanly, track open actions from {link}, and flip status tags inline.',
        meeting: 'Meeting-Notes',
        chapters: 'Chapters',
        rawP: 'Linked from {a} and {b}.',
        tasks: ['Confirm launch checklist with team', 'Draft press summary'],
        statusTitle: 'Click to cycle Kanban tag',
        meta: ['2 backlinks', '420 words', 'Mind map ready'],
      },
      tech: {
        title: 'Microgrid PV & Battery Sizing',
        head: ['Asset', 'Rating', 'Note'],
        rows: [['PV Array', '120 kWp', '108 kW peak'], ['BESS Bank', '240 kWh', '62 kW cap']],
        aria: '24-hour PV generation and battery peak-shaving dispatch sketch',
        pv: 'PV 108 kW',
        load: 'Load',
        dispatch: 'Dispatch:',
      },
      phoneBar: 'Android phone preview tabs',
      phone: ['Notes', 'Tasks', 'Stylus ink', 'Capture'],
      footLink: 'Open full interactive demo →',
      cap: 'Live interactive preview. Switch Desktop, Tablet, or Phone, edit text, draw stylus ink, or flip Plain .md.',
    },
  },
  de: {
    simple: {
      figure: 'Einfache interaktive Vorschau von Octapse',
      tabs: 'Drei alltägliche Schritte ausprobieren',
      tabWrite: 'Schreiben & abhaken',
      tabSketch: 'Skizzieren & zeichnen',
      tabFolder: 'Dein Ordner',
      noteLbl: 'Deine Notiz',
      noteTitle: 'Wochenendausflug & Leseliste',
      noteCopy: 'Schreib ganz normal und setz ein Kästchen zum Abhaken, wenn etwas zu erledigen ist.',
      task1: 'Regenjacke und Wanderkarte einpacken',
      task2: 'Kapitel 4 von „Die unsichtbaren Städte“ lesen',
      peek: 'Gespeicherte Datei ansehen',
      peekHide: 'Gespeicherte Datei ausblenden',
      todayLbl: 'Automatische Heute-Liste',
      countNone: 'Für heute ist alles erledigt',
      countOne: 'Noch {n} Aufgabe für heute',
      countOther: 'Noch {n} Aufgaben für heute',
      foot: 'Keine eigene To-do-App nötig. Hak etwas in der Notiz ab, und deine Liste ändert sich sofort.',
      padLbl: 'Offener Zeichenblock',
      padTitle: 'Skizziere Ideen direkt neben deinem Text.',
      padCopy: 'Zeichne mit Maus, Finger oder Tablet-Stift einen groben Raumplan, ein Diagramm oder ein schnelles Gekritzel. Jede Skizze wird als gewöhnliche Bilddatei gespeichert, die jeder Browser öffnet.',
      clear: 'Zeichnung löschen',
      padAria: 'Interaktiver Zeichenblock; zum Skizzieren ziehen',
      padGuide: 'Zeichne einfach hier',
      folderLbl: 'Ein gewöhnlicher Ordner',
      folderTitle: 'Deine Arbeit bleibt auf deinem Gerät.',
      folderCopy: 'Octapse sperrt deine Notizen nicht in ein verstecktes Cloud-Konto. Wähl einen Ordner auf deinem Computer oder Handy – jede Notiz, jede Skizze und jedes Foto liegt dort als normale Datei.',
      bullets: ['Auf deinem eigenen Gerät gespeichert', 'Öffnet sich in jedem einfachen Texteditor', 'Nie hinter einem Konto verschlossen'],
      folderAria: 'Diagramm: der Ordner Meine Notizen mit Reiseplan.md, Lektüre.md, Skizze.svg und Fotos',
      folderHead: 'Meine Notizen /',
      files: ['Reiseplan.md', 'Lektüre.md', 'Skizze.svg', 'Fotos /'],
      cap: 'Interaktive Vorschau – hak eine Aufgabe ab, sieh dir die gespeicherte Datei an oder skizziere oben.',
    },
    expert: {
      figure: 'Interaktive Vorschau von Octapse',
      devBar: 'Gerätetyp der Vorschau',
      devices: { desktop: 'Desktop', tablet: 'Tablet', phone: 'Smartphone' },
      tabsAria: 'Vorschau eines Beispielordners',
      tabs: {
        everyday: { label: 'Alltag', path: 'Persönlich / Wochenplan.md', status: '1 von 3 Aufgaben erledigt · Minimale, bytegenaue Änderungen', file: 'Wochenplan.md', badge: 'Heute' },
        study: { label: 'Studium', path: 'Studium / Thermodynamik-V04.md', status: 'KaTeX im Text + offene Vorlesungsskizze.ink.svg', file: 'Thermodynamik-V04.md', badge: 'Handschrift' },
        writing: { label: 'Schreiben', path: 'Arbeit / Produktstart.md', status: '2 Rückverweise · #status/-Tags live', file: 'Produktstart.md', badge: 'Board' },
        tech: { label: 'Ingenieurwesen', path: 'Energie / Microgrid-PV.md', status: 'Tabelle mit Formeln + Vektorskizze Microgrid-Dispatch.ink.svg', file: 'Microgrid-PV.md', badge: 'Mathe' },
      },
      raw: 'Klartext .md',
      preview: 'Vorschau',
      focus: 'Fokus',
      sideAria: 'Dateien im Beispielordner',
      sideLbl: 'Mein Notizordner',
      tags: ['#woche', '#prüfung', '#entwurf', '#energie'],
      done: 'Erledigt',
      dueTitle: 'Klicken, um das Fälligkeitsdatum zu wechseln',
      today: 'Heute',
      fri: 'Fr',
      everyday: {
        title: 'Wochenplan',
        pHtml: 'Bewahre Besorgungen, Einkaufslisten und Fokusprotokolle als einfache Dateien neben {link} auf.',
        rawP: 'Bewahre Besorgungen, Einkaufslisten und Fokusprotokolle neben [[2026-12-18]] auf.',
        tasks: ['Monatsbudget skizzieren', 'Zugtickets buchen', 'Wiederholung Thermodynamik abschließen'],
        liveLabel: 'Notizzeile live bearbeiten',
        liveValue: 'Wanderroute fürs Wochenende planen',
        liveBadge: 'Live: Zeile 6',
        hint: 'Hak eine Aufgabe ab, ändere Zeile 6 oder schalte oben auf Klartext .md.',
      },
      study: {
        title: 'Thermodynamik – Vorlesung 04',
        rawTitle: 'Thermodynamik - Vorlesung 04',
        p: 'Getippte Formeln aus der Vorlesung stehen neben Stiftskizzen vom Tablet, ohne proprietäre Exportformate.',
        task: 'Entropiebilanz für Übungsblatt 3 herleiten',
        inkAria: 'Interaktive Stiftskizze des Carnot-Kreisprozesses im Druck-Volumen-Diagramm',
        isotherm: 'T_H-Isotherme',
        sketchFile: 'Vorlesungsskizze.ink.svg',
        drawHere: 'Hier zeichnen',
        clear: 'Skizze löschen',
      },
      writing: {
        title: 'Briefing zum Produktstart',
        pHtml: 'Schreib sauberen Text, verfolge offene Punkte aus {link} und wechsle Status-Tags direkt im Text.',
        meeting: 'Besprechungsnotizen',
        chapters: 'Kapitel',
        rawP: 'Verlinkt von {a} und {b}.',
        tasks: ['Checkliste für den Start mit dem Team abstimmen', 'Pressetext entwerfen'],
        statusTitle: 'Klicken, um den Kanban-Tag weiterzuschalten',
        meta: ['2 Rückverweise', '420 Wörter', 'Mindmap bereit'],
      },
      tech: {
        title: 'Microgrid: PV- und Batterieauslegung',
        head: ['Anlage', 'Nennwert', 'Hinweis'],
        rows: [['PV-Anlage', '120 kWp', '108 kW Spitze'], ['Batteriespeicher', '240 kWh', 'max. 62 kW']],
        aria: 'Skizze: PV-Erzeugung über 24 Stunden und Kappung der Lastspitzen durch die Batterie',
        pv: 'PV 108 kW',
        load: 'Last',
        dispatch: 'Einsatzplan:',
      },
      phoneBar: 'Tabs der Vorschau auf einem Android-Smartphone',
      phone: ['Notizen', 'Aufgaben', 'Stift', 'Erfassen'],
      footLink: 'Ganze interaktive Demo öffnen →',
      cap: 'Interaktive Live-Vorschau. Wechsle zwischen Desktop, Tablet und Smartphone, bearbeite Text, zeichne mit dem Stift oder schalte auf Klartext .md.',
    },
  },
  it: {
    simple: {
      figure: 'Anteprima interattiva semplice di Octapse',
      tabs: 'Prova tre azioni di tutti i giorni',
      tabWrite: 'Scrivi e spunta',
      tabSketch: 'Schizza e disegna',
      tabFolder: 'La tua cartella',
      noteLbl: 'La tua nota',
      noteTitle: 'Gita nel weekend e letture',
      noteCopy: 'Scrivi come sempre e aggiungi una casella da spuntare quando c’è qualcosa da fare.',
      task1: 'Mettere nello zaino giacca antipioggia e mappa',
      task2: 'Leggere il capitolo 4 delle Città invisibili',
      peek: 'Guarda il file salvato',
      peekHide: 'Nascondi il file salvato',
      todayLbl: 'Lista Oggi automatica',
      countNone: 'Per oggi hai finito tutto',
      countOne: 'Ancora {n} cosa da fare oggi',
      countOther: 'Ancora {n} cose da fare oggi',
      foot: 'Non serve un’altra app per le cose da fare. Spunta una voce nella nota e la lista si aggiorna subito.',
      padLbl: 'Blocco da disegno aperto',
      padTitle: 'Schizza le idee proprio accanto alle parole.',
      padCopy: 'Usa il mouse, il dito o la penna del tablet per disegnare una piantina, uno schema o uno scarabocchio veloce. Ogni schizzo si salva come normale file immagine, che si apre in qualsiasi browser.',
      clear: 'Cancella il disegno',
      padAria: 'Blocco da disegno interattivo; trascina per disegnare',
      padGuide: 'Disegna dove vuoi qui',
      folderLbl: 'Una cartella normale',
      folderTitle: 'Il tuo lavoro resta sul tuo dispositivo.',
      folderCopy: 'Octapse non chiude le note in un account cloud nascosto. Scegli una cartella sul computer o sul telefono: ogni nota, schizzo e foto sta lì come un file normale.',
      bullets: ['Salvato sul tuo dispositivo', 'Si apre con qualsiasi editor di testo', 'Mai chiuso dietro un account'],
      folderAria: 'Schema: la cartella Le mie note con Viaggio.md, Letture.md, Schizzo.svg e Foto',
      folderHead: 'Le mie note /',
      files: ['Viaggio.md', 'Letture.md', 'Schizzo.svg', 'Foto /'],
      cap: 'Anteprima interattiva: prova a spuntare un’attività, a guardare il file salvato o a disegnare qui sopra.',
    },
    expert: {
      figure: 'Anteprima interattiva di Octapse',
      devBar: 'Tipo di dispositivo dell’anteprima',
      devices: { desktop: 'Desktop', tablet: 'Tablet', phone: 'Telefono' },
      tabsAria: 'Anteprima di una cartella di esempio',
      tabs: {
        everyday: { label: 'Quotidiano', path: 'Personale / Piano-settimanale.md', status: '1 attività su 3 fatta · Modifiche minime, fedeli al byte', file: 'Piano-settimanale.md', badge: 'Oggi' },
        study: { label: 'Studio', path: 'Studio / Termodinamica-L04.md', status: 'KaTeX nel testo + Schizzo-lezione.ink.svg aperto', file: 'Termodinamica-L04.md', badge: 'Inchiostro' },
        writing: { label: 'Scrittura', path: 'Lavoro / Lancio-prodotto.md', status: '2 backlink · tag #status/ attivi', file: 'Lancio-prodotto.md', badge: 'Bacheca' },
        tech: { label: 'Ingegneria', path: 'Energia / Microgrid-PV.md', status: 'Tabella con formule + Microgrid-Dispatch.ink.svg vettoriale', file: 'Microgrid-PV.md', badge: 'Formule' },
      },
      raw: 'Testo .md',
      preview: 'Anteprima',
      focus: 'Focus',
      sideAria: 'File della cartella di esempio',
      sideLbl: 'La mia cartella di note',
      tags: ['#settimana', '#esame', '#bozza', '#energia'],
      done: 'Fatto',
      dueTitle: 'Clicca per cambiare la scadenza',
      today: 'Oggi',
      fri: 'Ven',
      everyday: {
        title: 'Piano settimanale',
        pHtml: 'Tieni commissioni, liste della spesa e registri di focus in file semplici accanto a {link}.',
        rawP: 'Tieni commissioni, liste della spesa e registri di focus accanto a [[2026-12-18]].',
        tasks: ['Abbozzare il budget mensile', 'Prenotare i biglietti del treno', 'Finire il ripasso di termodinamica'],
        liveLabel: 'Modifica dal vivo una riga della nota',
        liveValue: 'Pianificare l’escursione del weekend',
        liveBadge: 'Riga 6 dal vivo',
        hint: 'Spunta un’attività, modifica la riga 6 o passa a Testo .md qui sopra.',
      },
      study: {
        title: 'Termodinamica – Lezione 04',
        rawTitle: 'Termodinamica - Lezione 04',
        p: 'Le formule della lezione scritte a tastiera stanno accanto agli schizzi a penna del tablet, senza formati di esportazione proprietari.',
        task: 'Ricavare il bilancio di entropia per l’esercitazione 3',
        inkAria: 'Schizzo interattivo a penna del ciclo di Carnot nel diagramma pressione-volume',
        isotherm: 'isoterma T_H',
        sketchFile: 'Schizzo-lezione.ink.svg',
        drawHere: 'Disegna qui',
        clear: 'Cancella lo schizzo',
      },
      writing: {
        title: 'Brief del lancio prodotto',
        pHtml: 'Scrivi testi puliti, segui le azioni aperte da {link} e cambia i tag di stato direttamente nel testo.',
        meeting: 'Note-riunione',
        chapters: 'Capitoli',
        rawP: 'Collegato da {a} e {b}.',
        tasks: ['Confermare la checklist del lancio con il team', 'Scrivere la bozza del comunicato stampa'],
        statusTitle: 'Clicca per cambiare il tag Kanban',
        meta: ['2 backlink', '420 parole', 'Mappa mentale pronta'],
      },
      tech: {
        title: 'Microrete: dimensionamento FV e batteria',
        head: ['Componente', 'Taglia', 'Nota'],
        rows: [['Campo FV', '120 kWp', 'picco 108 kW'], ['Banco BESS', '240 kWh', 'limite 62 kW']],
        aria: 'Schizzo: produzione FV nelle 24 ore e taglio dei picchi con la batteria',
        pv: 'FV 108 kW',
        load: 'Carico',
        dispatch: 'Dispacciamento:',
      },
      phoneBar: 'Schede dell’anteprima su un telefono Android',
      phone: ['Note', 'Attività', 'Penna', 'Cattura'],
      footLink: 'Apri la demo interattiva completa →',
      cap: 'Anteprima interattiva dal vivo. Passa tra Desktop, Tablet e Telefono, modifica il testo, disegna con la penna o passa a Testo .md.',
    },
  },
  sq: {
    simple: {
      figure: 'Parapamje e thjeshtë interaktive e Octapse',
      tabs: 'Provoni tri veprime të përditshme',
      tabWrite: 'Shkruaj & vër shenjë',
      tabSketch: 'Skico & vizato',
      tabFolder: 'Dosja juaj',
      noteLbl: 'Shënimi juaj',
      noteTitle: 'Udhëtimi i fundjavës & lista e leximit',
      noteCopy: 'Shkruani si zakonisht dhe shtoni një kutizë të thjeshtë sa herë që diçka duhet bërë.',
      task1: 'Fut në çantë xhaketën e shiut dhe hartën e shtegut',
      task2: 'Lexo kapitullin 4 të librit „Qytetet e padukshme“',
      peek: 'Shih skedarin e ruajtur',
      peekHide: 'Fshih skedarin e ruajtur',
      todayLbl: 'Lista automatike „Sot“',
      countNone: 'Për sot keni mbaruar gjithçka',
      countOne: 'Ka mbetur {n} detyrë për sot',
      countOther: 'Kanë mbetur {n} detyra për sot',
      foot: 'Nuk ju duhet një aplikacion më vete për detyrat. Vini shenjë te një detyrë në shënim dhe lista juaj përditësohet menjëherë.',
      padLbl: 'Bllok vizatimi i hapur',
      padTitle: 'Skiconi idetë menjëherë pranë fjalëve tuaja.',
      padCopy: 'Me mi, me gisht ose me lapsin e tabletit, vizatoni një plan të përafërt të dhomës, një diagram ose një shkarravinë të shpejtë. Çdo skicë ruhet si skedar i zakonshëm imazhi, që hapet në çdo shfletues.',
      clear: 'Pastro vizatimin',
      padAria: 'Bllok vizatimi interaktiv; tërhiqni për të skicuar',
      padGuide: 'Vizatoni kudo këtu',
      folderLbl: 'Një dosje e zakonshme',
      folderTitle: 'Puna juaj mbetet në pajisjen tuaj.',
      folderCopy: 'Octapse nuk i mbyll shënimet në një llogari të fshehur në re. Zgjidhni një dosje në kompjuter ose në telefon — çdo shënim, skicë dhe foto ruhet aty si skedar i zakonshëm.',
      bullets: ['Ruhet në pajisjen tuaj', 'Hapet në çdo redaktues të thjeshtë teksti', 'Pa u mbyllur kurrë pas një llogarie'],
      folderAria: 'Diagram: dosja Shënimet e mia me Udhëtimi.md, Leximi.md, Skicë.svg dhe Foto',
      folderHead: 'Shënimet e mia /',
      files: ['Udhëtimi.md', 'Leximi.md', 'Skicë.svg', 'Foto /'],
      cap: 'Parapamje interaktive — provoni të shënoni një detyrë si të kryer, të shihni skedarin e ruajtur ose të vizatoni më sipër.',
    },
    expert: {
      figure: 'Parapamje interaktive e Octapse',
      devBar: 'Lloji i pajisjes në parapamje',
      devices: { desktop: 'Kompjuter', tablet: 'Tablet', phone: 'Telefon' },
      tabsAria: 'Parapamje e një dosjeje shembull',
      tabs: {
        everyday: { label: 'E përditshme', path: 'Personale / Plani-javor.md', status: '1 nga 3 detyra të kryera · Ndryshime minimale që ruajnë çdo bajt', file: 'Plani-javor.md', badge: 'Sot' },
        study: { label: 'Studime', path: 'Studime / Termodinamika-L04.md', status: 'KaTeX në tekst + Skica-e-leksionit.ink.svg e hapur', file: 'Termodinamika-L04.md', badge: 'Shkrim me dorë' },
        writing: { label: 'Shkrim', path: 'Punë / Lansimi-i-produktit.md', status: '2 lidhje kthyese · etiketat #status/ aktive', file: 'Lansimi-i-produktit.md', badge: 'Tabelë' },
        tech: { label: 'Inxhinieri', path: 'Energji / Microgrid-PV.md', status: 'Tabelë me formula + skicë vektoriale Microgrid-Dispatch.ink.svg', file: 'Microgrid-PV.md', badge: 'Matematikë' },
      },
      raw: 'Tekst .md',
      preview: 'Parapamje',
      focus: 'Përqendrim',
      sideAria: 'Skedarët e dosjes shembull',
      sideLbl: 'Dosja ime e shënimeve',
      tags: ['#java', '#provim', '#draft', '#energji'],
      done: 'Kryer',
      dueTitle: 'Klikoni për të ndryshuar afatin',
      today: 'Sot',
      fri: 'Pre',
      everyday: {
        title: 'Plani javor',
        pHtml: 'Mbani punët e ditës, listat e blerjeve dhe regjistrat e përqendrimit në skedarë të thjeshtë pranë {link}.',
        rawP: 'Mbani punët e ditës, listat e blerjeve dhe regjistrat e përqendrimit pranë [[2026-12-18]].',
        tasks: ['Skico buxhetin mujor', 'Rezervo biletat e trenit', 'Përfundo përsëritjen e termodinamikës'],
        liveLabel: 'Ndrysho drejtpërdrejt një rresht të shënimit',
        liveValue: 'Planifiko itinerarin e ecjes për fundjavë',
        liveBadge: 'Rreshti 6 drejtpërdrejt',
        hint: 'Vini shenjë te një detyrë, ndryshoni rreshtin 6 ose kaloni më sipër te Tekst .md.',
      },
      study: {
        title: 'Termodinamika — Leksioni 04',
        rawTitle: 'Termodinamika - Leksioni 04',
        p: 'Formulat e leksionit, të shtypura në tastierë, qëndrojnë pranë diagrameve me laps nga tableti, pa formate pronësore eksporti.',
        task: 'Nxirr bilancin e entropisë për ushtrimet 3',
        inkAria: 'Skicë interaktive me laps e ciklit të Carnot-it në diagramin presion-vëllim',
        isotherm: 'izoterma T_H',
        sketchFile: 'Skica-e-leksionit.ink.svg',
        drawHere: 'Vizatoni këtu',
        clear: 'Pastro skicën',
      },
      writing: {
        title: 'Përmbledhje për lansimin e produktit',
        pHtml: 'Shkruani tekst të pastër, ndiqni veprimet e hapura nga {link} dhe ndërroni etiketat e statusit drejt në tekst.',
        meeting: 'Shënime-mbledhjeje',
        chapters: 'Kapitujt',
        rawP: 'I lidhur nga {a} dhe {b}.',
        tasks: ['Konfirmo me ekipin listën e kontrollit për lansimin', 'Shkruaj draftin e njoftimit për shtyp'],
        statusTitle: 'Klikoni për të ndërruar etiketën Kanban',
        meta: ['2 lidhje kthyese', '420 fjalë', 'Harta mendore gati'],
      },
      tech: {
        title: 'Mikrorrjet: dimensionimi i FV-së dhe i baterisë',
        head: ['Pajisja', 'Vlera nominale', 'Vërejtje'],
        rows: [['Fusha FV', '120 kWp', 'kulm 108 kW'], ['Banka BESS', '240 kWh', 'kufi 62 kW']],
        aria: 'Skicë: prodhimi FV gjatë 24 orëve dhe prerja e kulmeve me bateri',
        pv: 'FV 108 kW',
        load: 'Ngarkesa',
        dispatch: 'Dispeçimi:',
      },
      phoneBar: 'Skedat e parapamjes në një telefon Android',
      phone: ['Shënime', 'Detyra', 'Laps', 'Shënim i shpejtë'],
      footLink: 'Hap demon e plotë interaktive →',
      cap: 'Parapamje interaktive e drejtpërdrejtë. Kaloni mes Kompjuter, Tablet dhe Telefon, ndryshoni tekstin, vizatoni me laps ose kaloni te Tekst .md.',
    },
  },
  zh: {
    simple: {
      figure: 'Octapse 简易交互式预览',
      tabs: '试试三个日常操作',
      tabWrite: '书写与打勾',
      tabSketch: '草图与绘画',
      tabFolder: '你的文件夹',
      noteLbl: '你的笔记',
      noteTitle: '周末出游与阅读清单',
      noteCopy: '照常书写，有事要做时，就加一个简单的复选框。',
      task1: '带上雨衣和步道地图',
      task2: '读《看不见的城市》第 4 章',
      peek: '看看保存的文件',
      peekHide: '隐藏保存的文件',
      todayLbl: '自动生成的“今天”清单',
      countNone: '今天的事都做完了',
      countOne: '今天还剩 {n} 项',
      countOther: '今天还剩 {n} 项',
      foot: '不需要另装待办应用。在笔记里勾掉一项，清单马上更新。',
      padLbl: '手写板',
      padTitle: '在文字旁边画下想法。',
      padCopy: '用鼠标、手指或平板手写笔，画一张房间草图、示意图或随手涂鸦。每张草图都保存为标准图片文件，任何浏览器都能打开。',
      clear: '清除画面',
      padAria: '交互式手写板；拖动即可绘制',
      padGuide: '在这里随便画',
      folderLbl: '一个普通的文件夹',
      folderTitle: '你的内容就留在你的设备上。',
      folderCopy: 'Octapse 不会把笔记锁在看不见的云端账号里。在电脑或手机上选一个文件夹——每条笔记、每张草图和每张照片都以普通文件的形式放在那里。',
      bullets: ['保存在你自己的设备上', '任何纯文本编辑器都能打开', '从不锁在账号后面'],
      folderAria: '示意图：“我的笔记”文件夹，里面有 旅行计划.md、阅读清单.md、草图.svg 和“照片”文件夹',
      folderHead: '我的笔记 /',
      files: ['旅行计划.md', '阅读清单.md', '草图.svg', '照片 /'],
      cap: '交互式预览——试试勾选任务、查看保存的文件，或在上方画草图。',
    },
    expert: {
      figure: 'Octapse 交互式预览',
      devBar: '预览的设备类型',
      devices: { desktop: '桌面端', tablet: '平板', phone: '手机' },
      tabsAria: '示例文件夹预览',
      tabs: {
        everyday: { label: '日常', path: '个人 / 每周计划.md', status: '3 个任务已完成 1 个 · 按字节保留，只改必要之处', file: '每周计划.md', badge: '今天' },
        study: { label: '学习', path: '学习 / 热力学-L04.md', status: '行内 KaTeX + 已打开“课堂草图.ink.svg”', file: '热力学-L04.md', badge: '手写' },
        writing: { label: '写作', path: '工作 / 产品发布.md', status: '2 个反向链接 · #status/ 标签实时生效', file: '产品发布.md', badge: '看板' },
        tech: { label: '工程', path: '能源 / Microgrid-PV.md', status: '公式表格 + 矢量草图 Microgrid-Dispatch.ink.svg', file: 'Microgrid-PV.md', badge: '数学' },
      },
      raw: '纯文本 .md',
      preview: '预览',
      focus: '专注',
      sideAria: '示例文件夹中的文件',
      sideLbl: '我的笔记文件夹',
      tags: ['#本周', '#考试', '#草稿', '#能源'],
      done: '已完成',
      dueTitle: '点击切换截止日期',
      today: '今天',
      fri: '周五',
      everyday: {
        title: '每周计划',
        pHtml: '把跑腿事项、购物清单和专注记录作为纯文本文件，放在 {link} 旁边。',
        rawP: '把跑腿事项、购物清单和专注记录放在 [[2026-12-18]] 旁边。',
        tasks: ['列出每月预算', '订火车票', '完成热力学复习'],
        liveLabel: '实时编辑笔记中的一行',
        liveValue: '规划周末徒步路线',
        liveBadge: '实时：第 6 行',
        hint: '勾选一个任务、编辑第 6 行，或切换上方的“纯文本 .md”。',
      },
      study: {
        title: '热力学——第 04 讲',
        rawTitle: '热力学 - 第 04 讲',
        p: '打字输入的课堂公式与平板上的手写示意图并排放置，不需要专有的导出格式。',
        task: '推导习题集 3 的熵平衡',
        inkAria: '卡诺循环压力-体积图的交互式手写草图',
        isotherm: 'T_H 等温线',
        sketchFile: '课堂草图.ink.svg',
        drawHere: '在这里画',
        clear: '清除手写',
      },
      writing: {
        title: '产品发布简报',
        pHtml: '干净地起草正文，跟进 {link} 中的待办事项，并直接在文中切换状态标签。',
        meeting: '会议记录',
        chapters: '章节',
        rawP: '链接自 {a} 和 {b}。',
        tasks: ['与团队确认发布清单', '起草新闻稿摘要'],
        statusTitle: '点击切换看板标签',
        meta: ['2 个反向链接', '420 字', '可生成思维导图'],
      },
      tech: {
        title: '微电网：光伏与电池容量配置',
        head: ['设备', '额定值', '备注'],
        rows: [['光伏阵列', '120 kWp', '峰值 108 kW'], ['储能电池组', '240 kWh', '上限 62 kW']],
        aria: '24 小时光伏发电与电池削峰调度示意图',
        pv: '光伏 108 kW',
        load: '负荷',
        dispatch: '调度：',
      },
      phoneBar: 'Android 手机预览的标签页',
      phone: ['笔记', '任务', '手写', '速记'],
      footLink: '打开完整的交互式演示 →',
      cap: '实时交互式预览。切换桌面端、平板或手机，编辑文字、用手写笔书写，或切换到“纯文本 .md”。',
    },
  },
  fr: hero_fr,
  es: hero_es,
  pt: hero_pt,
  pl: hero_pl,
  cs: hero_cs,
  tr: hero_tr,
  ja: hero_ja,
  ru: hero_ru,
  uk: hero_uk,
  sr: hero_sr,
  hr: hero_hr,
  bs: hero_bs,
  gsw: hero_gsw,
  'bar-it': hero_barit,
};
