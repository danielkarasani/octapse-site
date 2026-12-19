// German text of the four tabs of <FeatureTabs /> and their previews, keyed by the ids of src/data/features.ts,
// which stays the English source and holds order, gates and Beta marks. Every list has the length and order of
// the English one; `named` replaces `html` when gates.appNames is on. Code, syntax and file extensions stay as in
// English; terms follow src/i18n/GLOSSARY.md and the app's German term list (Ink = Handschrift).
import type { Feature } from '../../data/features';
import type { FeatureText, Previews } from '../strings/features';

export const tabs: Record<Feature['id'], FeatureText> = {
  notes: {
    label: 'Notizen & Links',
    simple: {
      headline: 'Schreib Notizen so, wie du denkst.',
      intro: 'Schreib einfach drauflos, füg Überschriften und Checklisten ein und verlinke Notizen miteinander. Jede Notiz wird als gewöhnliche Textdatei in einem Ordner deiner Wahl gespeichert.',
      bullets: [
        { html: 'Öffne einen Ordner mit Notizen, die du schon hast; Octapse lässt jede Datei, wie sie war.' },
        { html: 'Finde jede Notiz schon beim Tippen, und benenne eine Notiz um, ohne die Links zu ihr zu zerstören.' },
        { html: 'Tabellen, Matheformeln und Code bleiben beim Schreiben ordentlich.' },
        { html: 'Ein ruhiger Fokusmodus blendet alles aus außer der Notiz vor dir.' },
      ],
    },
    headline: 'Ein schneller Markdown-Editor, der deine Dateien respektiert.',
    intro: 'Schreib in der Live-Vorschau oder in reinem Markdown, mit <code>[[wikilinks]]</code>, <code>![[embeds]]</code> und Rückverweisen von Haus aus. Teile die Ansicht, spring per Tastatur oder wechsle in die schreibgeschützte Leseansicht.',
    bullets: [
      {
        html: 'Öffnet vorhandene Markdown-Ordner, ohne eine Datei anzufassen; Callouts, <code>==highlights==</code>, <code>%%comments%%</code> und Datumsangaben mit <code>📅</code>.',
        named: 'Öffnet vorhandene Markdown-Ordner, ohne eine Datei anzufassen, auch Obsidian-Vaults, und lässt <code>.obsidian/</code> in Ruhe; Callouts, <code>==highlights==</code>, <code>%%comments%%</code> und Datumsangaben mit <code>📅</code>.',
      },
      { html: 'Suche beim Tippen im ganzen Ordner, unverlinkte Erwähnungen zum Verlinken, Umbenennen mit minimalen Link-Änderungen und Suchen und Ersetzen im ganzen Ordner mit Vorschau.' },
      { html: 'Tabellenraster, Fußnoten, eine Kopierleiste an Codeblöcken, intelligentes Einfügen aus Webseiten und KaTeX-Mathe mit eigener Werkzeugleiste.' },
      { html: 'Hinweismodus mit <kbd>Strg</kbd> <kbd>J</kbd>, Fokusmodus und eigene Fenster auf dem Desktop.' },
    ],
    more: [
      { html: 'YAML-Front-Matter bleibt genau so, wie du sie geschrieben hast.' },
      { html: 'Eine Suche, die Akzente ignoriert und deutsche Schreibvarianten zusammenführt.' },
      { html: 'Benenne eine Notiz um, und jeder Link zu ihr wird angepasst, mit einem einzigen Rückgängig für die ganze Änderung.' },
      { html: 'Einzelne <code>.md</code>-Dateien direkt aus dem Dateimanager öffnen.' },
    ],
  },
  tasks: {
    label: 'Aufgaben & Planer',
    simple: {
      headline: 'Deine To-do-Liste lebt in deinen Notizen.',
      intro: 'Setz in einer beliebigen Notiz ein Kästchen zum Abhaken, und Octapse holt es in eine gemeinsame Liste. Keine eigene To-do-App, keine roten Zähler, kein Drängeln.',
      bullets: [
        { html: 'Gib einer Aufgabe ein Fälligkeitsdatum, und sie erscheint an diesem Tag.' },
        { html: 'Bring die Aufgaben von heute in deine Reihenfolge, mit einem Timer, wenn du dich konzentrieren willst.', tag: 'Optional' },
        { html: 'Ein Board mit Spalten wie „Zu tun“, „In Arbeit“ und „Erledigt“, wenn du gern siehst, wie die Arbeit vorankommt.', tag: 'Optional' },
        { html: 'Ein kurzer Rückblick auf die Woche und das, was du geschafft hast.', tag: 'Optional' },
      ],
    },
    headline: 'Einfaches Planen ohne Streaks, Abzeichen oder starre Zeitblöcke.',
    intro: 'Octapse liest Aufgaben direkt aus deinen Notizen und zeigt sie dort, wo du arbeitest. Keine roten Überfällig-Zähler, keine drängelnden Hinweise, keine eigene Aufgabendatenbank.',
    bullets: [
      { html: 'Aufgaben <code>[ ]</code> <code>[/]</code> <code>[x]</code> <code>[-]</code> mit <code>@due(…)</code>, <code>📅</code>, <code>@pri(…)</code>, <code>@est(…)</code> und einer Auswahl für Datum und Uhrzeit.' },
      { html: 'Eine von Hand sortierte Day Queue und eine Fokusansicht mit Stoppuhr oder einem Pomodoro-Timer zum Einschalten.', tag: 'Planer-Modul' },
      { html: 'Einfache Zeilen unter <code>## Time log</code> in der Tagesnotiz, wöchentliche Quest-Ziele, eine Notiz für den Wochenrückblick und eine Aktivitäts-Heatmap über 84 Tage.', tag: 'Planer-Modul' },
      { html: 'Kanban, Eisenhower und Heute: drei getrennte Module, jedes seitenweise aus dem Index geladen.', tag: 'Optionale Module' },
    ],
    more: [
      { html: 'Wiederkehrende Aufgaben, nach festem Plan oder gezählt ab dem Erledigen.' },
      { html: 'Pomodoro-Längen von 25/5, 50/10 oder 90/20, als schmaler Balken oder als Ring.', tag: 'Planer-Modul' },
      { html: 'Kanban-Spalten kommen aus <code>#status/</code>-Tags, mit einer einfachen Zählung der laufenden Arbeit.', tag: 'Kanban-Modul' },
    ],
  },
  visual: {
    label: 'Visuelles Denken',
    simple: {
      headline: 'Skizziere, zeichne und ordne Ideen neben deinen Notizen.',
      intro: 'Schalte ein Zeichenwerkzeug nur ein, wenn ein Projekt eines braucht. Zeichnungen werden als normale Dateien gespeichert, die auch andere Programme öffnen können.',
      bullets: [
        { html: 'Schreib und zeichne mit einem Stift auf dem Tablet; die Hand, die auf dem Bildschirm liegt, wird ignoriert.', tag: 'Optional' },
        { html: 'Ein Whiteboard für schnelle Diagramme und Boards, auf denen du Ideen wie Karten auf einem Tisch anordnest.', tag: 'Optional' },
        { html: 'Sieh die Überschriften einer Notiz als Mindmap, und sieh, wie deine Notizen miteinander verlinkt sind.', tag: 'Optional' },
      ],
    },
    headline: 'Skizzen, Mindmaps und Diagramme, gespeichert neben deinen Notizen.',
    intro: 'Schalte nur das visuelle Werkzeug ein, das du für Studium, Forschung oder Architektur brauchst. Jedes Board und jede Zeichnung wird als einfacher Text, JSON oder Standard-SVG gespeichert.',
    bullets: [
      { html: 'Eine druckempfindliche <code>.ink.svg</code>-Zeichenfläche mit Handballenerkennung, Radierer, Lasso und eingebetteten Notizen, lesbar in jedem Browser.', tag: 'Handschrift-Modul' },
      {
        html: 'Whiteboards in einer Offline-Insel mit mitgelieferten Schriften und Links zu deinen Notizen.',
        named: 'Whiteboards, kompatibel mit Excalidraw, in einer Offline-Insel mit mitgelieferten Schriften und Links zu deinen Notizen.',
        tag: 'Whiteboard-Modul',
      },
      {
        html: '<code>.canvas</code>-Boards mit Markdown-Karten und Mindmaps, live aus einer Notiz gezeichnet, mit Import und Export als OPML.',
        named: '<code>.canvas</code>-Boards (JSON Canvas) mit Markdown-Karten und Mindmaps, live aus einer Notiz gezeichnet, mit Import und Export als OPML und FreeMind.',
        tag: 'Canvas- und Mindmap-Modul',
      },
      { html: 'Ein lokaler Graph ein oder zwei Links tief und ein Graph des ganzen Ordners, angeordnet in einem Hintergrund-Thread.', tag: 'Graph-Modul' },
    ],
    more: [
      { html: 'Jedes visuelle Modul startet ausgeschaltet und lädt nichts, bis du es einschaltest.' },
    ],
  },
  local: {
    label: 'Offline & Datenschutz',
    simple: {
      headline: 'Deine Notizen bleiben auf deinem Gerät.',
      intro: 'Kein Konto, keine Anmeldung und kein Tracking. Octapse funktioniert vom allerersten Start an ohne Internet.',
      bullets: [
        { html: 'Wenn die App mitten beim Speichern schließt, bleibt deine Notiz heil.' },
        { html: 'Gelöschte Notizen landen zuerst in einem Papierkorb-Ordner, und große Änderungen lassen sich rückgängig machen.' },
        { html: 'Bei Fotos, die du hinzufügst, wird der Standort entfernt.' },
        { html: 'Mach aus einer Notiz ein ordentliches PDF.' },
        { html: 'Halte deine Geräte über deinen eigenen Server auf demselben Stand, wenn du willst.' },
      ],
    },
    headline: 'Kein Konto, absturzsicheres Speichern, optionale Synchronisierung.',
    intro: 'Alles funktioniert offline ab dem ersten Start. Netzwerkfunktionen bleiben aus, bis du ein optionales Modul auf deinen eigenen Server richtest.',
    bullets: [
      { html: 'Jedes Speichern schreibt eine temporäre Datei und benennt sie um, getestet mit einem Prozess, der mitten im Speichern beendet wird. Gelöschte Notizen kommen nach <code>.trash/</code>; Sicherungspunkte vor Massenänderungen, mit Rückgängig.' },
      { html: 'Wiederherstellen mit einer Vorschau jeder Änderung, und Standortdaten werden aus Fotos entfernt, die du hinzufügst.' },
      {
        html: 'Synchronisierung über WebDAV und HTTPS mit deinem eigenen Server: Konfliktkopien statt stillem Überschreiben, Passwörter im Schlüsselbund des Systems.',
        named: 'Synchronisierung über WebDAV und HTTPS mit deinem eigenen Server, etwa Nextcloud: Konfliktkopien statt stillem Überschreiben, Passwörter im Schlüsselbund des Systems.',
        tag: 'Synchronisierungsmodul',
      },
      { html: 'Typst-Vorschau und Export als Markdown oder als PDF, das Typst erstellt.', tag: 'Typst und Export' },
    ],
    more: [
      { html: 'Geplante <code>.zip</code>-Backups.', tag: 'Backup-Modul' },
      { html: 'Schnellerfassung auf Android in einem Schritt.' },
    ],
  },
};

export const previews: Previews = {
  cap: 'Interaktive Vorschau. Vor dem Start ersetzen echte Aufnahmen diese Vorschau.',
  notes: {
    treeSimple: 'Wochenende in Lissabon',
    treeExpert: 'Projekt- & Standortübersicht',
    modes: 'Bearbeiten oder Lesen',
    edit: { label: 'Bearbeiten', say: 'Bearbeitungsansicht aktiv: Live-Markdown in einfachen Dateien.' },
    read: { label: 'Nur lesen', say: 'Leseansicht aktiv: Links bleiben klickbar.' },
    callout: 'Notiz',
    calloutSimple: 'Zugtickets gebucht; das Hotel muss noch bestätigt werden.',
    tableSimple: [['Posten', 'Kosten', 'Status'], ['Zug', '64 €', 'Gebucht'], ['Hotel', '2 Nächte', 'Noch bestätigen']],
    calloutExpert: 'Energiewerte und Break-even je Quartal offline geprüft.',
    tableExpert: [['Kennzahl', 'Wert', 'Bereich'], ['PV-Spitze', '108 kW', 'Energie'], ['Break-even', '800 St.', 'Wirtschaft']],
    hints: 'Demo der Tastaturhinweise',
    keys: [
      { label: 'Öffnen', say: 'Eine Notiz aus der Liste geöffnet.' },
      { label: 'Teilen', say: 'Eine zweite Notiz daneben geöffnet.' },
      { label: 'Link', say: 'Einen Link zu einer anderen Notiz eingefügt.' },
      { label: 'Suchen', say: 'Alle Notizen beim Tippen durchsuchen' },
    ],
    statusSimple: 'Klick auf einen Buchstaben, um direkt zu einer Aktion zu springen, oder wechsle zu „Nur lesen“.',
    statusExpert: 'Klick auf einen Tastenhinweis für die Navigation mit Strg+J, oder wechsle in den Modus „Nur lesen“.',
  },
  tasks: {
    views: 'Ansicht der Aufgaben wechseln',
    boardSimple: 'Board',
    prioSimple: 'Prioritäten',
    add: '+ Karte hinzufügen',
    addCards: ['OEE-Ziele prüfen', 'Rechnungsentwurf senden', 'Rotorwuchtung prüfen'],
    cols: { next: 'Zu tun', doing: 'In Arbeit', done: 'Erledigt' },
    cards: { next: ['Budget prüfen', 'Microgrid-Kurve'], doing: ['Trägerberechnung prüfen'], done: ['Meilensteine Q1'] },
    eisen: [
      { q: 'Sofort erledigen', x: 'Wochenbudget prüfen' },
      { q: 'Einplanen', x: 'BESS-Spitzensimulation' },
      { q: 'Delegieren', x: 'Stoppuhr-Protokoll Station S3' },
      { q: 'Später', x: 'Alte Angebote archivieren' },
    ],
    statusSimple: 'Klick auf eine Karte, um sie weiterzuschieben, oder wechsle zu Prioritäten.',
    statusExpert: 'Klick auf eine Karte, um sie eine Spalte weiterzuschieben, oder wechsle zu Eisenhower.',
    added: '„{x}“ hinzugefügt.',
    moved: '„{x}“ nach „{col}“ verschoben.',
    done: 'erledigt',
    open: 'offen',
  },
  graph: {
    treeSimple: 'Verlinkte Notizen',
    treeExpert: 'Lokaler Link-Graph',
    depth: 'Tiefe des Graphen',
    one: { label: '1 Link', say: 'Tiefe 1: nur direkte Links.' },
    two: { label: '2 Links', say: 'Tiefe 2: mit benachbarten Notizen.' },
    aria: 'Interaktiver Link-Graph über mehrere Fachgebiete',
    nodes: {
      weekly: { label: 'Wochenplan', say: 'Wochenplan.md · zentraler Knoten, verbindet 4 Fachgebiete' },
      energy: { label: 'Microgrid-PV', say: 'Microgrid-PV.md · 2 Links · Einsatzplanung für 120 kWp' },
      beam: { label: 'Trägerberechnung', say: 'Trägerberechnung.md · 2 Links · Lastfall mit Querkraft- und Momentenverlauf' },
      econ: { label: 'Stückkosten', say: 'Stückkosten.md · 2 Links · Break-even-Modell' },
      ind: { label: 'Linienabgleich', say: 'Montage-VSM.md · 1 Link · Taktlinie mit 45 s' },
      daily: { label: 'Täglich', say: '2026-12-17.md · 1 Link · Tagesnotiz auf Tiefe 2' },
    },
    statusSimple: 'Klick auf eine Notiz, um zu sehen, worauf sie verlinkt.',
    statusExpert: 'Wochenplan.md · klick auf einen Knoten oder schalte zwischen 1 und 2 Links Tiefe um.',
  },
  modules: {
    settings: 'Einstellungen',
    extras: 'Extras',
    modules: 'Module',
    simulate: 'Speichern simulieren',
    steps: ['1/4: .tmp schreiben (Original unberührt)', '2/4: Puffer leeren & fsync()', '3/4: Atomar umbenennen .tmp -> .md', '4/4: Datei intakt (0 halbe Schreibvorgänge).'],
    names: { planner: 'Planer', ink: 'Handschrift', whiteboard: 'Whiteboard', graph: 'Graph', typst: 'Typst-PDF', sync: 'Synchronisierung' },
    statusSimple: 'An: Planer und Handschrift. Tipp auf einen Schalter, um ein Extra ein- oder auszuschalten.',
    statusExpert: 'Aktiv: Planer, Handschrift · ausgeschaltete Module legen keine Indextabellen an.',
    active: 'Aktiv: {x} ({n} aus).',
    none: 'Aktiv: nur Notizen & Aufgaben (optionale Module aus).',
    atomic: 'Atomares Schreiben bereit: temporäre Datei → fsync → umbenennen.',
  },
};
