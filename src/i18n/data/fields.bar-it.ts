// South Tyrolean text of the /demo field tabs (<FieldExplorer />), keyed by field id; English: src/i18n/strings/fields.ts.
// Drafted by Claude. Address: informal "du". Spelling and terms: the app's glossary/bar-IT.md. File names follow
// the notes of workspace.bar-it.ts (Wochnplan.md, Thermodynamik-V04.md, Buchgliederung.md, API-Architektur.md).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Alltag & Persönliches',
    label: 'Alltag & Persönliches',
    sTitle: 'Plan deine Wochn, Reisen und Mahlzeiten an an Ort.',
    sDesc: 'Schreib Einkaufslisten, Packlisten und a kurzes Tagebuch. Wenn du in ana Notiz a Aufgobe abhakesch, isch sie auch in deiner Liste fir heit erledigt.',
    sModules: ['Notizn & To-do-Listen', 'Togesplaner', 'Foto-Privatsphäre'],
    title: 'Organisier Wochnpläne, Reisen, Rezepte und tägliche Zeitprotokolle als einfachen Text.',
    desc: 'Schreib Checklisten, Einkaufsnotizn und Tagebücher in reinem Markdown. Wenn du a Aufgobe in ana beliebigen Notiz abhakesch, landet des in deiner Heit-Liste und im täglichen ## Time log.',
    modules: ['Kern: Notizn & Aufgobn', 'Togesplaner', 'Foto-Privatsphäre'],
    jumps: ['Wochnplan.md in der Vorschau öffnen'],
  },
  study: {
    tab: 'Studium & Forschung',
    label: 'Studium & Forschung',
    sTitle: 'Halt Vorlesungsnotizn, Skizzen und Quelln va deiner Abschlussarbeit beisammen.',
    sDesc: 'Tipp deine Notizn neben a Zeichnung mit dem Tablet-Stift, leg deine Quelln auf ana Pinnwand aus und moch aus an Kapitel a ordentliches PDF, olles ohne Internet.',
    sModules: ['Notizn & Mathe', 'Zeichnen mit dem Stift', 'Ordentliche PDFs (Beta)'],
    title: 'Halt Vorlesungsgleichungen, Stiftskizzen vom Tablet und Quelln der Abschlussarbeit beisammen.',
    desc: 'Tipp Vorlesungsnotizn neben drucksensitive .ink.svg-Diagramme, ordne Literatur auf .canvas-Boards und exportier saubere Typst-PDFs gonz offline.',
    modules: ['Kern + Mathe', 'Handschrift', 'Typst-PDF (Beta)'],
    jumps: ['Thermodynamik-V04.md öffnen'],
  },
  writing: {
    tab: 'Arbeit & Schreibn',
    label: 'Arbeit, Schreibn & Kreatives',
    sTitle: 'Plan Kapitel, bleib noch Besprechungen dran und schreib ohne Ablenkung.',
    sDesc: 'Schreib a longes Manuskript oder a Team-Briefing, schieb offene Punkte iber a Board mit Spalten und sieh deine Kapitelüberschriften als Karte.',
    sModules: ['Schreibn ohne Ablenkung', 'Boards', 'Mindmaps'],
    title: 'Glieder Kapitel, verwalt Aufgobn aus Besprechungen und schreib im ruhigen Fokusmodus.',
    desc: 'Entwirf longe Manuskripte oder Team-Briefings, schieb Aufgobn iber #status/-Spalten im Kanban-Board und prüf die Struktur live in der Mindmap-Ansicht.',
    modules: ['Fokusmodus', 'Kanban-Boards', 'Mindmaps'],
    jumps: ['Buchgliederung.md öffnen', 'Mindmap-Ansicht öffnen'],
  },
  dev: {
    tab: 'Software & Entwicklung',
    label: 'Software & Architektur',
    sTitle: 'Halt Pläne, Anleitungen und Diagramme neben deinem Code.',
    sDesc: 'Schreib Notizn mit Codebeispielen, verlink zusammengehörige Notizn iber ihren Nomen und skizzier auf an Whiteboard, wia die Teile va an System zusammenpassen.',
    sModules: ['Notizn', 'Whiteboard', 'Karte der Links'],
    title: 'Halt RFCs, lokale Runbooks und Architekturskizzen direkt neben deinem Code.',
    desc: 'Schreib saubere Architekturnotizn mit Codeblöcken, verknüpf Module mit [[wikilinks]] und skizzier Systemdiagramme auf der Offline-Insel Whiteboard.',
    modules: ['Kern aus reinen .md-Dateien', 'Whiteboard', 'Lokaler Graph'],
    jumps: ['API-Architektur.md öffnen', 'Whiteboard-Ansicht öffnen'],
  },
  energy: {
    tab: 'Ingenieurwesen',
    label: 'Energie, Maschinenbau, Industrie & Regelung',
    sTitle: 'Berechnungen, Zeichnungen und Checklisten fir a Technikprojekt.',
    sDesc: 'Halt Formeln, Messtabellen und Verbesserungsnotizn neben deinen Zeichnungen, gspeichert als gewöhnliche Bilddateien, die jeder Webbrowser öffnet.',
    sModules: ['Notizn & Mathe', 'Zeichnen mit dem Stift', 'Pinnwand & Boards'],
    title: 'Vereinig Microgrid-Auslegung, Trägerlasten, Taktabstimmung und PID-Regelkreise in an Ordner.',
    desc: 'Speicher Übertragungsfunktionen, Statiktabellen und Kaizen-Notizn zur Montagelinie neben gprüften, offenen .ink.svg-Diagrammen, die auch in zehn Johr no lesbar sein.',
    modules: ['Kern: Notizn + Mathe', 'Handschrift', 'Canvas & Kanban'],
    jumps: ['Energieeinsatz', 'Biegemoment', 'Linienabstimmung', 'PID-Regelkreis'],
  },
  econ: {
    tab: 'Wirtschaft & Finanzen',
    label: 'Wirtschaft & Finanzen',
    sTitle: 'Verbind Budgetannahmen, Kostenmodelle und Recherchenotizn.',
    sDesc: 'Verlink deine Quelln iber ihren Nomen, rechn aus, ab wann sich a Plan bezahlt mocht, glieder an Artikel als Karte und teil an sauberen Bericht.',
    sModules: ['Verlinkte Notizn', 'Mindmaps', 'Ordentliche PDFs (Beta)'],
    title: 'Verknüpf Quartalsannahmen, Break-even-Modelle und Recherchememos offline.',
    desc: 'Verknüpf Quelln mit [[wikilinks]], modellier die Kosten-Volumen-Gewinn-Sensitivität, glieder Artikel in der Mindmap-Ansicht und exportier saubere Kundenberichte.',
    modules: ['Kern: Wikilinks', 'Mindmaps', 'Typst-PDF (Beta)'],
    jumps: ['Market-BreakEven.ink.svg öffnen'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Anwendungsfälle noch Bereich',
  fileNames: { 'Weekly-Plan.md': 'Wochnplan.md', 'Thermodynamics-L04.md': 'Thermodynamik-V04.md', 'Lecture-Sketch.ink.svg': 'Vorlesungsskizze.ink.svg', 'Book-Outline.md': 'Buchgliederung.md', 'Product-Launch.md': 'Produktstart.md', 'API-Architecture.md': 'API-Architektur.md' },
  filesH: 'Dateien im Ordner',
  toolsH: 'Verwendete Werkzeuge',
  fields,
};
