// South Tyrolean text of the 9 tabs of <AreasShowcase />, keyed by the ids of src/data/usecases.ts, which stays the
// English source and holds order and demo hrefs. Drafted by Claude. Address: informal "du". Spelling and terms:
// the app's glossary/bar-IT.md, then src/i18n/GLOSSARY.md. Code, syntax and file extensions stay as in English.
import type { AreaId } from '../../data/usecases';
import type { AreaText, AreasUi } from '../strings/areas';

export const areas: Record<AreaId, AreaText> = {
  everyday: {
    tabLabel: 'Alltag',
    eyebrow: 'Privatleben & ruhiges Planen',
    headline: 'Einkaufslisten, Reisepläne, Rezepte und Togesnotizn in an ruhigen Ordner.',
    simpleDesc: 'Schreib gonz normale Listen, hak Sochn unterwegs ab und behalt Fotos und Rezepte offline auf deinem eigenen Handy und Computer, ohne Konto und ohne Werbung.',
    expertNote: 'Markdown-Aufgobn im Kern (- [ ] / @due), Einträge unter ## Time log in der Togesnotiz, optionale Day Queue und automatisches Entfernen der EXIF-Standortdaten aus Fotos.',
    examples: [
      { title: 'Wochneinkauf & Besorgungen', desc: 'Hak Sochn am Handy ab; erledigte Zeilen bleibn ordentlich als einfacher Text.', file: 'Wochnplan.md' },
      { title: 'Reisen & Packlisten', desc: 'Zugzeiten, Karten und Offline-Fotos in an einzigen Reiseordner.', file: 'Dolomiten-Wonderung.md' },
      { title: 'Rezepte & Haushalt', desc: 'Verlink Lieblingsrezepte, Mengenangaben und Erinnerungen an die Renovierung.', file: 'Rezepte.md' },
    ],
    demoLinks: ['Alltag in der Demo ausprobiern'],
  },
  education: {
    tabLabel: 'Bildung',
    eyebrow: 'Schule, Uni & Unterricht',
    headline: 'Vorlesungsnotizn, Zusammenfassungen und Handschrift vom Tablet direkt nebnanond.',
    simpleDesc: 'Ideal fir Lernende und Lehrende: Jeder Kurs kriegt sein eigenen Ordner, du skizziersch Erklärungen mit dem Stift und bereitesch saubere Arbeitsblätter offline vor.',
    expertNote: 'KaTeX-Mathe, erst bei Bedarf grendert, native Typst-Vorschau fir .typ (Beta), druckempfindliche .ink.svg-Notizbücher und geplante FSRS-6-Lernkarten.',
    examples: [
      { title: 'Notizn zu Unterricht & Seminar', desc: 'Verbind getippte Gliederungen mit Zeichnungen va Hond am Tablet.', file: 'Vorlesungsnotizn.md' },
      { title: 'Unterrichts- & Lehrpläne', desc: 'Ordne Themen vom Halbjahr, Abgabetermine und druckbare Kurzinfos.', file: 'Kursplan.md' },
      { title: 'Prüfungsvorbereitung', desc: 'Sammel wichtige Formeln, Checklisten und ruhige Lernzeiten.', file: 'Prüfungsvorbereitung.md' },
    ],
    demoLinks: ['Lernnotizn in der Demo ausprobiern'],
  },
  literature: {
    tabLabel: 'Literatur',
    eyebrow: 'Bücher, Essays & Geisteswissenschaften',
    headline: 'Gründlich lesn, Zitate sichern, Themen verbindn und longe Entwürfe ohne Ablenkung schreibn.',
    simpleDesc: 'Fir Literaturwissenschaft, Schreibende und Lesende: Kapitel, Zitate mit Seitenzahl und Verbindungen zwischen Figuren bleibn verlinkt, in dauerhaftem einfachem Text.',
    expertNote: 'Bidirektionale [[Wikilinks]], unverlinkte Erwähnungen werdn zu Links, Fußnoten, GFM-Tabellen, Fokusmodus und Mindmap-Gliederungen aus Überschriften.',
    examples: [
      { title: 'Notizn zu Büchern & Aufsätzen', desc: 'Speicher genaue Zitate, Seitenzahlen und eigene Gedanken nebnanond.', file: 'Lesetagebuch.md' },
      { title: 'Essays & Manuskripte', desc: 'Blend im Fokusmodus die Seitenleisten aus und konzentrier dich auf a Kapitel.', file: 'Buchgliederung.md' },
      { title: 'Themen & Bibliografien', desc: 'Verlink Autoren, Motive und Quelln, damit sich Ideen leicht zruckverfolgen lossn.', file: 'Literaturkarte.canvas' },
    ],
    demoLinks: ['Schreibgliederung öffnen', 'Mindmap-Ansicht ausprobiern'],
  },
  design: {
    tabLabel: 'Design & Kunst',
    eyebrow: 'Visuelle Köpfe, Ateliers & Werkstätten',
    headline: 'Referenzen anheftn, Layouts mit dem Stift skizziern und Projektbriefings neben deiner Kunst aufbewahren.',
    simpleDesc: 'Ordne Bilder, Farbnotizn und grobe Skizzen auf offenen visuellen Boards an, während Kundenfeedback und Druckvorgaben ordentlich aufgschriebn bleibn.',
    expertNote: 'Endlose .ink.svg-Leinwand fir den Stift (Handballenerkennung, Lasso, Radierer), .canvas-1.0-Boards und Offline-Whiteboard als eigene Insel.',
    examples: [
      { title: 'Visuelle Moodboards', desc: 'Skizzen, Notizn und Referenzrahmen zusammen auf an Board.', file: 'Moodboard.canvas' },
      { title: 'Schnelle Entwürfe mit dem Stift', desc: 'Entwirf Kompositionen oder Logos in offenen SVG-Dateien, die sich überall ansehn lossn.', file: 'Entwürfe.ink.svg' },
      { title: 'Ausstellungs- & Atelierlog', desc: 'Behalt Materialkosten, Rahmenmaße und Fristen der Galerie im Blick.', file: 'Atelier-Briefing.md' },
    ],
    demoLinks: ['Visuelle Boards entdeckn', 'Whiteboard & Stift ausprobiern'],
  },
  music: {
    tabLabel: 'Musik',
    eyebrow: 'Übungslogs, Songtexte & Songwriting',
    headline: 'Songtexte, Akkordblätter, Setlists und ruhige Übungslogs offline aufbewahren.',
    simpleDesc: 'Schreib Strophen sauber auf, notier Tempo oder Tonart am Rand, skizzier den Aufbau va an Song und halt Probennotizn am Handy oder Tablet bereit.',
    expertNote: 'Monospace-Blöcke zum Ausrichtn va Akkordtabellen, ruhiger Fokus-Timer mit Stoppuhr & Pomodoro, Zeilen unter ## Time log und PDF-Export offline (Beta).',
    examples: [
      { title: 'Songwriting & Akkorde', desc: 'Songtexte, Strophenfolge und Akkordwechsel bleibn auf der Bühne gut lesbar.', file: 'Song-Entwurf.md' },
      { title: 'Übungsroutinen', desc: 'Schreib geübte Stücke und Tempoziele auf, ohne aufdringliche Serienzähler.', file: 'Übungslog.md' },
      { title: 'Setlists & Auftritte', desc: 'Reihenfolge der Songs, Checklisten firs Equipment und Notizn zum Veranstaltungsort in an Ordner.', file: 'Setlist.md' },
    ],
    demoLinks: ['Schreibn & Planer öffnen'],
  },
  creative: {
    tabLabel: 'Kreativ & Medien',
    eyebrow: 'Inhaltsplanung, Skripte & Storytelling',
    headline: 'Skripte, Fotoshootings, Redaktionspläne und Social-Media-Posts in Ruhe planen.',
    simpleDesc: 'Bring Ideen vom ersten Funken bis zum fertigen Beitrag, mit einfachen Status-Boards, Shotlisten und Bildunterschriften, die nie in ana sozialen Plattform verschwindn.',
    expertNote: 'Tag-gesteuerte #status/-Kanban-Boards, ruhige WIP-Anzeigen, Eisenhower-Matrix 2x2 fir Prioritäten und .canvas-Storyboards.',
    examples: [
      { title: 'Redaktionsplan', desc: 'Verfolg Ideen vom Entwurf bis zum geplanten Termin, mit Checklisten fir jede Wochn.', file: 'Inhaltsplan.md' },
      { title: 'Video- & Podcast-Skripte', desc: 'Verlink Recherchenotizn, Zeitmarken und Fragen an Gäste übersichtlich.', file: 'Folge-012.md' },
      { title: 'Checklisten firs Shooting', desc: 'Lichtskizzen, Notizn zum Drehort und Entwürfe fir Bildunterschriften an an Ort.', file: 'Shotliste.md' },
    ],
    demoLinks: ['Inhalte & Kanban öffnen'],
  },
  business: {
    tabLabel: 'Business & Karriere',
    eyebrow: 'Arbeitsnotizn, Finanzen & Jobplanung',
    headline: 'Besprechungen, Kundenvermerke, Budgets und Karrierenotizn in Dateien, die dir gehören.',
    simpleDesc: 'Halt Aufgobn aus Besprechungen, Annahmen firs Quartal, Portfolio-Entwürfe und die Vorbereitung auf Vorstellungsgespräche als einfachen Text fest, den du sichern und mit olle teiln konnsch.',
    expertNote: 'Querverlinkte Stückkostenmodelle, Market-BreakEven.ink.svg, Heit-Cockpit, Aufgobnansichten als Kanban/Eisenhower und optionale WebDAV-Synchronisierung (Beta geplant).',
    examples: [
      { title: 'Besprechungen & Nochfassn', desc: 'Schreib Aufgobn in jede Besprechungsnotiz und sieh sie gsammelt in ana Liste.', file: 'Kundennotizn.md' },
      { title: 'Wirtschaft & Vermerke', desc: 'Budgets, Annahmen und klare Zusammenfassungen va Entscheidungen bleibn verlinkt.', file: 'Stückkosten.md' },
      { title: 'Karriere & Portfolios', desc: 'Pfleg mit der Zeit Lebenslauf-Entwürfe, Anschreiben und Beispiele fir Vorstellungsgespräche.', file: 'Karrierenotizn.md' },
    ],
    demoLinks: ['Wirtschaft & Business ausprobiern'],
  },
  software: {
    tabLabel: 'Software & Informatik',
    eyebrow: 'Entwicklung, Architektur & Forschung',
    headline: 'RFCs, Runbooks, Architektur-Boards und Spezifikationen als Text direkt neben deiner Arbeit.',
    simpleDesc: 'Schnelle Suche mit der Tastatur, saubere Codeblöcke und Diagramm-Boards in gewöhnlichen Dateien, die reibungslos mit Git und jedem Editor funktioniern.',
    expertNote: 'Native Rust-SQLite-FTS5 iber 100.000 Notizn, Tastaturhinweise mit Strg+J, atomares Speichern iber temp+rename, bytegenaue Diffs und lokaler Link-Graph.',
    examples: [
      { title: 'Architektur & RFCs', desc: 'Versionier technische Entscheidungen als lesbares Markdown neben Diagrammen.', file: 'API-Architektur.md' },
      { title: 'Ops-Runbooks', desc: 'Checklisten zur Fehlersuche, schnell und durchsuchbar, gonz offline.', file: 'Runbooks.md' },
      { title: 'Forschungsarbeiten', desc: 'Verlink Benchmarks, Algorithmen und Systemdiagramme in an Graph.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: ['Software & Whiteboard öffnen'],
  },
  engineering: {
    tabLabel: 'Ingenieurwesen',
    eyebrow: 'Energie, Maschinenbau, Industrie & Regelungstechnik',
    headline: 'Auslegungsblätter, Gleichungen, statische Nachweise und offene Vektorschaltpläne an an Ort.',
    simpleDesc: 'In voller Tiefe fir Ingenieure und Studierende der Ingenieurwissenschaften: Berechnungen, Bauteiltabellen, Kaizen-Notizn und klare Diagramme, die auch in Johrzehnten no lesbar sein.',
    expertNote: 'Volle Ingenieurtiefe: KaTeX + Typst (Beta), .ink.svg-Vektordiagramme, GFM-Lasttabellen, Kanban/Eisenhower, lokaler Graph und Diffs ohne Umschreibn.',
    examples: [
      { title: 'Energie & Microgrids', desc: 'Leg PV-Anlagen, Batterieeinsatz und tägliche Lastkurven zusammen aus.', file: 'Microgrid-Einsatz.ink.svg' },
      { title: 'Maschinenbau & Statik', desc: 'Dokumentier Querkraft- und Momentenlinien va Trägern neben den Materialnachweisen.', file: 'Träger-SFD-BMD.ink.svg' },
      { title: 'Industrie & Regelung', desc: 'Verfolg die Taktabstimmung am Fließband, VSM-Karten und des Einstelln va PID-Regelkreisen.', file: 'PID-Regelkreis.ink.svg' },
    ],
    demoLinks: ['Energieeinsatz', 'Träger: SFD & BMD', 'Linienabgleich VSM', 'PID-Regelkreis'],
  },
};

export const areasUi: AreasUi = { tablist: 'Anwendungsbereiche', technical: 'Technischer Hinweis:', folder: 'Ordner {area}', svgCore: 'Core', svgDocs: 'Doku', svgNotes: 'Notizn', texts: areas };
