// Swiss German (Schwiizerdütsch) text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of
// src/data/folders.ts, which stays the English source and holds group, slug and order. Drafted by Claude; informal
// "du", Zurich-leaning dialect spelling and terms from octapse-translations glossary/gsw.md and src/i18n/GLOSSARY.md.
// Same rules as there: card text at most 25 words, file extensions unchanged, `tool` shown in the fold-out "Technical details".
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Biispielordner zeige für',
  all: 'Alli {n}',
  gridLabel: 'Biispielordner',
  filesLabel: 'Biispieldateie i {name}',
  getLabel: 'Biispielordner «{name}» abelade, e .zip-Datei', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Biispielordner',
  kindNote: 'Notiz (.md)',
  kindSketch: 'Skizze',
  kindAttachment: 'Aahang',
  samplesSimple: 'Zu jeder Charte gits en fertige Biispielordner mit echte Notize. Pack ihn us, öffne ihn in Octapse und mach ihn zu dim eigete.',
  samplesExpertHtml: 'Jede Biispielordner bruucht d eiget Syntax vo Octapse: Ufgabe mit <code>@due</code>, <code>@pri</code> und <code>@recur</code>, Board-Notize mit <code>#status/</code>-Spalte, Mathe und <code>.ink.svg</code>-Skizze. Aahäng füegsch du sälber dezue.',
  getAll: 'Alli {n} Biispiel abelade (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Dihei & Alltag',
  study: 'Lerne & Lehre',
  work: 'Arbet & Gschäft',
  creative: 'Kreativ',
  technical: 'Wüsseschaft & Technik',
};

export const cards: Record<string, FolderText> = {
  // Dihei & Alltag
  'home-family': { name: 'Huushalt & Familie', who: 'Huushält', desc: 'Gmeinsami Iichaufslischte, Ämtli, Schueltermin und d Garantiehiiwiis, wo du susch nie findsch.', files: ['Iichaufe.md', 'Ämtli.md', 'Schueltermin.md', 'Garantie-Heizchessel.pdf'], tool: 'Ufgabe mit @due-Datum' },
  'trip-to-lisbon': { name: 'Reis uf Lissabon', who: 'Reisendi', desc: 'Packlischte, Tickets, en Plan für jede Tag und e Skizze vo de Route, offline läsbar, au im Flugzüg.', files: ['Packlischte.md', 'Tag-für-Tag.md', 'Tickets.pdf', 'Route.ink.svg'], tool: 'Aahäng offline' },
  recipes: { name: 'Rezept', who: 'Wer gern chocht', desc: 'Lieblingsgricht, verlinkt mit eme Ässensplan für d Wuche; di nöd abghakte Pünkt landed bi de offene Ufgabe.', files: ['Lasagne.md', 'Ässensplan.md', 'Vorrat.md'], tool: 'Links und Rückverwiis' },
  'health-fitness': { name: 'Gsundheit & Fitness', who: 'Für alli', desc: 'Trainingstagebuech, Frage für de Arztbsuech und Erinnerige a Medikamänt, wo uf dim eigete Gerät bliibed.', files: ['Trainingstagebuech.md', 'Frage-Arztbsuech.md', 'Erinnerige.md'], tool: 'Tagesnotize' },
  money: { name: 'Finanze', who: 'Für alli', desc: 'Es Monetsbudget, Abos zum Chündige und Stüürunterlage, privat und offline.', files: ['Budget-2027.md', 'Abos.md', 'Stüürunterlage.md'], tool: 'Tabälle als eifache Text' },
  wedding: { name: 'Hochzit', who: 'Wer es Fäscht plant', desc: 'Gäschtelischte, Ideä für de Ort, e Skizze vo de Sitzornig und es Ufgabe-Board bis zum grosse Tag.', files: ['Gäscht.md', 'Örtlichkeite.md', 'Sitzornig.ink.svg', 'Board.md'], tool: 'Kanban-Board' },
  // Lerne & Lehre
  semester: { name: 'Semester', who: 'Studierendi', desc: 'Ei Notiz pro Vorlesig, alli Prüefigstermin uf einere Lischte und schnälli Skizze vo dem, was a de Wandtafle gstande isch.', files: ['Vorlesig-01.md', 'Prüefige.md', 'Wandtafle-Skizze.ink.svg'], tool: 'Kaländer als Monetsraster' },
  thesis: { name: 'Abschlussarbet', who: 'Studierendi & Forschendi', desc: 'Kapitel, Läsnotize mit Links zu de Quälle und en Zitplan, wo d Abgab im Blick bhaltet.', files: ['Kapitel-1.md', 'Quälle.md', 'Zitplan.md'], tool: 'Export als PDF' },
  'learning-spanish': { name: 'Spanisch lerne', who: 'Sprachlernendi', desc: 'Neui Wörter, Grammatiknotize und e täglichi Üebigs-Checklischte, alles im Nu durchsuechbar.', files: ['Wörtli.md', 'Grammatik.md', 'Üebig.md'], tool: 'Volltextsuech' },
  'lesson-plans': { name: 'Unterrichtsplän', who: 'Lehrpersone', desc: 'Plän pro Klass, Arbetsblätter als PDF und e Lischte, was bis Mäntig vorzbereite isch.', files: ['Klass-7B.md', 'Arbetsblatt.pdf', 'Vorbereitig-Mäntig.md'], tool: 'Tagesplaner' },
  // Arbet & Gschäft
  'job-search': { name: 'Jobsuech', who: 'Wer de Bruef wächslet', desc: 'Bewerbige als Charte, wo vo «gschickt» zu «interview» wandered, mit Notize zu jedem Gspräch.', files: ['Bewerbige.md', 'Gsprächsnotize.md', 'Läbeslauf.pdf'], tool: 'Kanban-Statusspalte' },
  'small-shop': { name: 'Chliine Lade', who: 'Wer en Lade füehrt', desc: 'Lieferante, aastehendi Bstellige, gänderti Öffnigszite und Ideä fürs Schaufänschter.', files: ['Lieferante.md', 'Bstellige.md', 'Schaufänschter-Ideä.ink.svg'], tool: 'Ufgabe us allne Notize' },
  clients: { name: 'Kunde', who: 'Sälbständigi', desc: 'Ei Notiz pro Kund, Bsprächigsprotokoll und fälligi Rächnige, sortiert nach dem, was hüt zellt.', files: ['Kund-Rossi.md', 'Protokoll.md', 'Rächnige.md'], tool: 'Eisenhower-Matrix' },
  meetings: { name: 'Bsprächige', who: 'Teams & Füehrigschräft', desc: 'Traktande und Beschlüss als eifache Text; offeni Pünkt wärded zu Ufgabe, ganz ohni Kopiere.', files: ['2027-01-12.md', 'Beschlüss.md', 'Offeni-Pünkt.md'], tool: 'Day Queue' },
  // Kreativ
  novel: { name: 'Roman', who: 'Wer schriibt', desc: 'Kapitel, Figure und en Handligsplan, wo du chasch umstelle; de Fokusmodus blendet alles anderi us.', files: ['Kapitel-03.md', 'Figure.md', 'Handlig.md'], tool: 'Fokusmodus und Gliederig' },
  songwriting: { name: 'Songwriting', who: 'Wer Musig macht', desc: 'Songtext, Akkordblätter, Setlists und Sprachmemos als Aahäng, alles näbenand.', files: ['Text-Nachtzug.md', 'Akkord.md', 'Setlist.md', 'Demo.m4a'], tool: 'Aahäng' },
  'design-portfolio': { name: 'Design-Portfolio', who: 'Designer & Kunstschaffendi', desc: 'Projektbeschriibige, Stimmigsskizze mit em Stift und s Feedback us jeder Rundi.', files: ['Plakatserie.md', 'Moodboard.ink.svg', 'Feedback.md'], tool: 'Skizze mit em Stift' },
  'content-calendar': { name: 'Redaktionsplan', who: 'Wer Inhalt macht', desc: 'Videoideä, Skript und en Wucheplan zum Veröffentliche uf eim Board, vo de Idee bis online.', files: ['Ideä.md', 'Skript-Folg-12.md', 'Veröffentlichigsplan.md'], tool: 'Kanban und Kaländer' },
  // Wüsseschaft & Technik
  'lab-notebook': { name: 'Laborbuech', who: 'Forschendi', desc: 'Datierti Versuchsiiträg, Formle und Resultattabälle i Dateie, wo jedi App überdaured.', files: ['2027-02-03.md', 'Protokoll.md', 'Resultat.md'], tool: 'Mathe mit KaTeX' },
  'bridge-project': { name: 'Bruggeprojekt', who: 'Ingenieurteams', desc: 'Lastberächnige, Handskizze, Spezifikatione und es Ufgabe-Board für d Entwurfsprüefig.', files: ['Laschte.md', 'Träger.ink.svg', 'Spezifikation.md', 'Prüefig.md'], tool: 'Mathe-Wärchzügleiste und Typst' },
  'side-project': { name: 'Nebeprojekt', who: 'Wer programmiert', desc: 'Architekturnotize, Codeschnipsel, e Fählerlischte und e Release-Checklischte under Versionskontrolle.', files: ['Architektur.md', 'Fähler.md', 'Release.md'], tool: 'Eifachi Dateie in git' },
};
