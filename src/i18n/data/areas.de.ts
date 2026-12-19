// German text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Code, syntax and file extensions stay as in English;
// terms follow src/i18n/GLOSSARY.md.
import type { AreaId } from '../../data/usecases';
import type { AreaText } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Alltag',
    eyebrow: 'Privatleben & ruhiges Planen',
    headline: 'Einkaufslisten, Reisepläne, Rezepte und Tagesnotizen in einem ruhigen Ordner.',
    simpleDesc: 'Schreib ganz normale Listen, hak Dinge unterwegs ab und behalte Fotos und Rezepte offline auf deinem eigenen Handy und Computer, ohne Konten und ohne Werbung.',
    expertNote: 'Markdown-Aufgaben im Kern (- [ ] / @due), Einträge unter ## Time log in der Tagesnotiz, optionale Day Queue und automatisches Entfernen der EXIF-Standortdaten aus Fotos.',
    examples: [
      { title: 'Wocheneinkauf & Besorgungen', desc: 'Hak Dinge auf dem Handy ab; erledigte Zeilen bleiben ordentlich als einfacher Text.', file: 'Wochenplan.md' },
      { title: 'Reisen & Packlisten', desc: 'Zugzeiten, Karten und Offline-Fotos in einem einzigen Reiseordner.', file: 'Dolomiten-Wanderung.md' },
      { title: 'Rezepte & Haushalt', desc: 'Verlinke Lieblingsrezepte, Mengenangaben und Erinnerungen an die Renovierung.', file: 'Rezepte.md' },
    ],
    demoLinks: ['Alltag in der Demo ausprobieren'],
  },
  education: {
    tabLabel: 'Bildung',
    eyebrow: 'Schule, Uni & Unterricht',
    headline: 'Vorlesungsnotizen, Zusammenfassungen und Handschrift vom Tablet direkt nebeneinander.',
    simpleDesc: 'Ideal für Lernende und Lehrende: Jeder Kurs bekommt seinen eigenen Ordner, du skizzierst Erklärungen mit dem Stift und bereitest saubere Arbeitsblätter offline vor.',
    expertNote: 'KaTeX-Mathe, erst bei Bedarf gerendert, native Typst-Vorschau für .typ (Beta), druckempfindliche .ink.svg-Notizbücher und geplante FSRS-6-Lernkarten.',
    examples: [
      { title: 'Notizen zu Unterricht & Seminar', desc: 'Verbinde getippte Gliederungen mit Zeichnungen von Hand auf dem Tablet.', file: 'Vorlesungsnotizen.md' },
      { title: 'Unterrichts- & Lehrpläne', desc: 'Ordne Themen des Halbjahrs, Abgabetermine und druckbare Kurzinfos.', file: 'Kursplan.md' },
      { title: 'Prüfungsvorbereitung', desc: 'Sammle wichtige Formeln, Checklisten und ruhige Lernzeiten.', file: 'Prüfungsvorbereitung.md' },
    ],
    demoLinks: ['Lernnotizen in der Demo ausprobieren'],
  },
  literature: {
    tabLabel: 'Literatur',
    eyebrow: 'Bücher, Essays & Geisteswissenschaften',
    headline: 'Gründlich lesen, Zitate sichern, Themen verbinden und lange Entwürfe ohne Ablenkung schreiben.',
    simpleDesc: 'Für Literaturwissenschaft, Schreibende und Lesende: Kapitel, Zitate mit Seitenzahl und Verbindungen zwischen Figuren bleiben verlinkt, in dauerhaftem einfachem Text.',
    expertNote: 'Bidirektionale [[Wikilinks]], unverlinkte Erwähnungen werden zu Links, Fußnoten, GFM-Tabellen, Fokusmodus und Mindmap-Gliederungen aus Überschriften.',
    examples: [
      { title: 'Notizen zu Büchern & Aufsätzen', desc: 'Speichere genaue Zitate, Seitenzahlen und eigene Gedanken nebeneinander.', file: 'Lesetagebuch.md' },
      { title: 'Essays & Manuskripte', desc: 'Blende im Fokusmodus die Seitenleisten aus und konzentriere dich auf ein Kapitel.', file: 'Buchgliederung.md' },
      { title: 'Themen & Bibliografien', desc: 'Verlinke Autoren, Motive und Quellen, damit sich Ideen leicht zurückverfolgen lassen.', file: 'Literaturkarte.canvas' },
    ],
    demoLinks: ['Schreibgliederung öffnen', 'Mindmap-Ansicht ausprobieren'],
  },
  design: {
    tabLabel: 'Design & Kunst',
    eyebrow: 'Visuelle Köpfe, Ateliers & Werkstätten',
    headline: 'Referenzen anheften, Layouts mit dem Stift skizzieren und Projektbriefings neben deiner Kunst aufbewahren.',
    simpleDesc: 'Ordne Bilder, Farbnotizen und grobe Skizzen auf offenen visuellen Boards an, während Kundenfeedback und Druckvorgaben ordentlich aufgeschrieben bleiben.',
    expertNote: 'Endlose .ink.svg-Leinwand für den Stift (Handballenerkennung, Lasso, Radierer), .canvas-1.0-Boards, Offline-Whiteboard als eigene Insel und lokales Erkennen doppelter Fotos.',
    examples: [
      { title: 'Visuelle Moodboards', desc: 'Skizzen, Notizen und Referenzrahmen zusammen auf einem Board.', file: 'Moodboard.canvas' },
      { title: 'Schnelle Entwürfe mit dem Stift', desc: 'Entwirf Kompositionen oder Logos in offenen SVG-Dateien, die sich überall ansehen lassen.', file: 'Entwürfe.ink.svg' },
      { title: 'Ausstellungs- & Atelierlog', desc: 'Behalte Materialkosten, Rahmenmaße und Fristen der Galerie im Blick.', file: 'Atelier-Briefing.md' },
    ],
    demoLinks: ['Visuelle Boards entdecken', 'Whiteboard & Stift ausprobieren'],
  },
  music: {
    tabLabel: 'Musik',
    eyebrow: 'Übungslogs, Songtexte & Songwriting',
    headline: 'Songtexte, Akkordblätter, Setlists und ruhige Übungslogs offline aufbewahren.',
    simpleDesc: 'Schreib Strophen sauber auf, notiere Tempo oder Tonart am Rand, skizziere den Aufbau eines Songs und halte Probennotizen auf Handy oder Tablet bereit.',
    expertNote: 'Monospace-Blöcke zum Ausrichten von Akkordtabellen, ruhiger Fokus-Timer mit Stoppuhr & Pomodoro, Zeilen unter ## Time log und PDF-Export offline (Beta).',
    examples: [
      { title: 'Songwriting & Akkorde', desc: 'Songtexte, Strophenfolge und Akkordwechsel bleiben auf der Bühne gut lesbar.', file: 'Song-Entwurf.md' },
      { title: 'Übungsroutinen', desc: 'Halte geübte Stücke und Tempoziele fest, ohne aufdringliche Serienzähler.', file: 'Übungslog.md' },
      { title: 'Setlists & Auftritte', desc: 'Reihenfolge der Songs, Checklisten fürs Equipment und Notizen zum Veranstaltungsort in einem Ordner.', file: 'Setlist.md' },
    ],
    demoLinks: ['Schreiben & Planer öffnen'],
  },
  creative: {
    tabLabel: 'Kreativ & Medien',
    eyebrow: 'Inhaltsplanung, Skripte & Storytelling',
    headline: 'Skripte, Fotoshootings, Redaktionspläne und Social-Media-Posts in Ruhe planen.',
    simpleDesc: 'Bring Ideen vom ersten Funken bis zum fertigen Beitrag, mit einfachen Status-Boards, Shotlisten und Bildunterschriften, die nie in einer sozialen Plattform verschwinden.',
    expertNote: 'Tag-gesteuerte #status/-Kanban-Boards, ruhige WIP-Anzeigen, Eisenhower-Matrix 2x2 für Prioritäten und .canvas-Storyboards.',
    examples: [
      { title: 'Redaktionsplan', desc: 'Verfolge Ideen vom Entwurf bis zum geplanten Termin, mit wöchentlichen Checklisten.', file: 'Inhaltsplan.md' },
      { title: 'Video- & Podcast-Skripte', desc: 'Verlinke Recherchenotizen, Zeitmarken und Fragen an Gäste übersichtlich.', file: 'Folge-012.md' },
      { title: 'Checklisten fürs Shooting', desc: 'Lichtskizzen, Notizen zum Drehort und Entwürfe für Bildunterschriften an einem Ort.', file: 'Shotliste.md' },
    ],
    demoLinks: ['Inhalte & Kanban öffnen'],
  },
  business: {
    tabLabel: 'Business & Karriere',
    eyebrow: 'Arbeitsnotizen, Finanzen & Jobplanung',
    headline: 'Besprechungen, Kundenvermerke, Budgets und Karrierenotizen in Dateien, die dir gehören.',
    simpleDesc: 'Halte Aufgaben aus Besprechungen, Annahmen fürs Quartal, Portfolio-Entwürfe und die Vorbereitung auf Vorstellungsgespräche als einfachen Text fest, den du sichern und mit allen teilen kannst.',
    expertNote: 'Querverlinkte Stückkostenmodelle, Market-BreakEven.ink.svg, Heute-Cockpit, Aufgabenansichten als Kanban/Eisenhower und optionale WebDAV-Synchronisierung (Beta geplant).',
    examples: [
      { title: 'Besprechungen & Nachfassen', desc: 'Schreib Aufgaben in jede Besprechungsnotiz und sieh sie gesammelt in einer Liste.', file: 'Kundennotizen.md' },
      { title: 'Wirtschaft & Vermerke', desc: 'Budgets, Annahmen und klare Zusammenfassungen von Entscheidungen bleiben verlinkt.', file: 'Stückkosten.md' },
      { title: 'Karriere & Portfolios', desc: 'Pflege mit der Zeit Lebenslauf-Entwürfe, Anschreiben und Beispiele für Vorstellungsgespräche.', file: 'Karrierenotizen.md' },
    ],
    demoLinks: ['Wirtschaft & Business ausprobieren'],
  },
  software: {
    tabLabel: 'Software & Informatik',
    eyebrow: 'Entwicklung, Architektur & Forschung',
    headline: 'RFCs, Runbooks, Architektur-Boards und Spezifikationen als Text direkt neben deiner Arbeit.',
    simpleDesc: 'Schnelle Suche per Tastatur, saubere Codeblöcke und Diagramm-Boards in gewöhnlichen Dateien, die reibungslos mit Git und jedem Editor funktionieren.',
    expertNote: 'Native Rust-SQLite-FTS5 über 100.000 Notizen, Tastaturhinweise mit Ctrl+J, atomares Speichern über temp+rename, bytegenaue Diffs und lokaler Link-Graph.',
    examples: [
      { title: 'Architektur & RFCs', desc: 'Versioniere technische Entscheidungen als lesbares Markdown neben Diagrammen.', file: 'API-Architektur.md' },
      { title: 'Ops-Runbooks', desc: 'Checklisten zur Fehlersuche, schnell und durchsuchbar, komplett offline.', file: 'Runbooks.md' },
      { title: 'Forschungsarbeiten', desc: 'Verlinke Benchmarks, Algorithmen und Systemdiagramme in einem Graphen.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Software & Whiteboard öffnen'],
  },
  engineering: {
    tabLabel: 'Ingenieurwesen',
    eyebrow: 'Energie, Maschinenbau, Industrie & Regelungstechnik',
    headline: 'Auslegungsblätter, Gleichungen, statische Nachweise und offene Vektorschaltpläne an einem Ort.',
    simpleDesc: 'In voller Tiefe für Ingenieure und Studierende der Ingenieurwissenschaften: Berechnungen, Bauteiltabellen, Kaizen-Notizen und klare Diagramme, die auch nach Jahrzehnten lesbar sind.',
    expertNote: 'Volle Ingenieurtiefe, Tier 1–3: KaTeX + Typst (Beta), .ink.svg-Vektordiagramme, GFM-Lasttabellen, Kanban/Eisenhower, lokaler Graph und Diffs ohne Umschreiben.',
    examples: [
      { title: 'Energie & Microgrids', desc: 'Lege PV-Anlagen, Batterieeinsatz und tägliche Lastkurven gemeinsam aus.', file: 'Microgrid-Einsatz.ink.svg' },
      { title: 'Maschinenbau & Statik', desc: 'Dokumentiere Querkraft- und Momentenlinien von Trägern neben den Materialnachweisen.', file: 'Träger-SFD-BMD.ink.svg' },
      { title: 'Industrie & Regelung', desc: 'Verfolge die Taktabstimmung am Fließband, VSM-Karten und das Einstellen von PID-Regelkreisen.', file: 'PID-Regelkreis.ink.svg' },
    ],
    demoLinks: ['Energieeinsatz', 'Träger: SFD & BMD', 'Linienabgleich VSM', 'PID-Regelkreis'],
  },
};
