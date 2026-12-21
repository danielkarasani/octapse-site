// Swiss German (Schwiizerdütsch) text of the /demo field tabs (<FieldExplorer />), keyed by field id; English:
// src/i18n/strings/fields.ts. Drafted by Claude. Note names follow the workspace preview (Wucheplan.md,
// Thermodynamik-V04.md, Buechgliederig.md, API-Architektur.md); diagram files keep their names.
// Address: informal "du". Terms: octapse-translations glossary/gsw.md (Handschrift, Mindmap, Fokusmodus).
import type { FieldId, FieldText, Fields } from '../strings/fields';

export const fields: Record<FieldId, FieldText> = {
  prod: {
    tab: 'Alltag & Persönlichs',
    label: 'Alltag & Persönlichs',
    sTitle: 'Plan dini Wuche, Reise und Mahlzite a eim Ort.',
    sDesc: 'Schriib Iichaufslischte, Packlischte und es churzes Tagebuech. Häklisch i nere Notiz e Ufgab ab, isch si au i dinere Lischte für hüt erledigt.',
    sModules: ['Notize & To-do-Lischte', 'Tagesplaner', 'Foto-Privatsphäre'],
    title: 'Organisier Wuchepläne, Reise, Rezept und täglichi Zitprotokoll als eifache Text.',
    desc: 'Schriib Checklischte, Iichaufsnotize und Tagebüecher i reinem Markdown. Häklisch e Ufgab i irgendere Notiz ab, landet das i dinere Hüt-Lischte und im tägliche ## Time log.',
    modules: ['Kern: Notize & Ufgabe', 'Tagesplaner', 'Foto-Privatsphäre'],
    jumps: ['Wucheplan.md i de Vorschau öffne'],
  },
  study: {
    tab: 'Studium & Forschig',
    label: 'Studium & Forschig',
    sTitle: 'Heb Vorlesigsnotize, Skizze und Quelle vo dinere Abschlussarbet binenand.',
    sDesc: 'Tipp dini Notize nebe e Zeichnig mit em Tablet-Stift, leg dini Quelle uf ere Pinnwand uus und mach us eme Kapitel es ordentlichs PDF, alles ohni Internet.',
    sModules: ['Notize & Mathe', 'Zeichne mit em Stift', 'Ordentlichi PDFs (Beta)'],
    title: 'Heb Vorlesigsgliichige, Stiftskizze vom Tablet und Quelle vo de Abschlussarbet binenand.',
    desc: 'Tipp Vorlesigsnotize nebe druckempfindlichi .ink.svg-Diagramm, ordne Literatur uf .canvas-Boards und exportier suuberi Typst-PDFs komplett offline.',
    modules: ['Kern + Mathe', 'Handschrift', 'Typst-PDF (Beta)'],
    jumps: ['Thermodynamik-V04.md öffne'],
  },
  writing: {
    tab: 'Arbet & Schriibe',
    label: 'Arbet, Schriibe & Kreativs',
    sTitle: 'Plan Kapitel, bliib nach Sitzige draa und schriib ohni Ablänkig.',
    sDesc: 'Schriib es langs Manuskript oder es Team-Briefing, schieb offeni Pünkt über es Board mit Spalte und lueg dini Kapitelüberschrifte als Charte aa.',
    sModules: ['Schriibe ohni Ablänkig', 'Boards', 'Mindmaps'],
    title: 'Gliedere Kapitel, verwalt Ufgabe us Sitzige und schriib im ruhige Fokusmodus.',
    desc: 'Entwirf langi Manuskript oder Team-Briefings, schieb Ufgabe über #status/-Spalte im Kanban-Board und prüef d Struktur live i de Mindmap-Aasicht.',
    modules: ['Fokusmodus', 'Kanban-Boards', 'Mindmaps'],
    jumps: ['Buechgliederig.md öffne', 'Mindmap-Aasicht öffne'],
  },
  dev: {
    tab: 'Software & Entwicklig',
    label: 'Software & Architektur',
    sTitle: 'Heb Pläne, Aleitige und Diagramm nebe dim Code.',
    sDesc: 'Schriib Notize mit Codebiispil, verlinke Notize, wo zämeghöred, über ihre Name und skizzier uf eme Whiteboard, wie d Teil vo me System zämepassed.',
    sModules: ['Notize', 'Whiteboard', 'Charte vo de Links'],
    title: 'Heb RFCs, lokali Runbooks und Architekturskizze diräkt nebe dim Code.',
    desc: 'Schriib suuberi Architekturnotize mit Codeblöck, verlinke Module mit [[wikilinks]] und skizzier Systemdiagramm uf de Offline-Insle Whiteboard.',
    modules: ['Kern us reine .md-Dateie', 'Whiteboard', 'Lokale Graph'],
    jumps: ['API-Architektur.md öffne', 'Whiteboard-Aasicht öffne'],
  },
  energy: {
    tab: 'Ingenieurwese',
    label: 'Energii, Maschinebau, Industrie & Regelig',
    sTitle: 'Berächnige, Zeichnige und Checklischte für es Technikprojekt.',
    sDesc: 'Heb Formle, Messtabälle und Verbesserigsnotize nebe dine Zeichnige, gspeicheret als gwöhnlichi Bilddateie, wo jede Webbrowser öffnet.',
    sModules: ['Notize & Mathe', 'Zeichne mit em Stift', 'Pinnwand & Boards'],
    title: 'Vereine Microgrid-Uslegig, Trägerlaste, Taktabstimmig und PID-Regelchreis i eim Ordner.',
    desc: 'Speichere Übertragigsfunktione, Statiktabälle und Kaizen-Notize zur Montagelinie nebe prüefte, offene .ink.svg-Diagramm, wo au i zäh Jahr no läsbar sind.',
    modules: ['Kern: Notize + Mathe', 'Handschrift', 'Canvas & Kanban'],
    jumps: ['Energii-Iisatz', 'Biegemoment', 'Linieabstimmig', 'PID-Regelchreis'],
  },
  econ: {
    tab: 'Wirtschaft & Finanze',
    label: 'Wirtschaft & Finanze',
    sTitle: 'Verbind Budgetannahme, Choschtemodell und Recherchenotize.',
    sDesc: 'Verlinke dini Quelle über ihre Name, rächne uus, ab wänn sich en Plan zahlt macht, gliedere en Artikel als Charte und teil en suubere Bricht.',
    sModules: ['Verlinkti Notize', 'Mindmaps', 'Ordentlichi PDFs (Beta)'],
    title: 'Verlinke Quartalsannahme, Break-even-Modell und Recherchememos offline.',
    desc: 'Verlinke Quelle mit [[wikilinks]], modellier d Choschte-Volume-Gwünn-Sensitivität, gliedere Artikel i de Mindmap-Aasicht und exportier suuberi Chundebricht.',
    modules: ['Kern: Wikilinks', 'Mindmaps', 'Typst-PDF (Beta)'],
    jumps: ['Market-BreakEven.ink.svg öffne'],
  },
};

export const fieldsUi: Fields = {
  tabsAria: 'Aawändigsfäll nach Bereich',
  fileNames: { 'Weekly-Plan.md': 'Wucheplan.md', 'Thermodynamics-L04.md': 'Thermodynamik-V04.md', 'Lecture-Sketch.ink.svg': 'Vorlesigsskizze.ink.svg', 'Book-Outline.md': 'Buechgliederig.md', 'Product-Launch.md': 'Produktstart.md', 'API-Architecture.md': 'API-Architektur.md' },
  filesH: 'Dateie im Ordner',
  toolsH: 'Bruuchti Wärchzüg',
  fields,
};
