// South Tyrolean text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Drafted by Claude; informal "du"; spelling and terms from
// octapse-translations glossary/bar-IT.md and src/i18n/GLOSSARY.md. Same rules as there: card text at most 25 words,
// file extensions unchanged, `tool` shown in the fold-out "Technical details". File names match samples/bar-it/<slug>/.
import type { FolderGroup } from '../../data/folders';
import type { FolderText, FoldersUi } from '../strings/folders';

export const ui: Omit<FoldersUi, 'groups' | 'cards'> = {
  legend: 'Beispielordner zeign fir',
  all: 'Olle {n}',
  gridLabel: 'Beispielordner',
  filesLabel: 'Beispieldateien in „{name}“',
  getLabel: 'Beispielordner „{name}“ herunterladn, a .zip-Datei', // begins with the visible text (axe: label-content-name-mismatch)
  get: 'Beispielordner',
  kindNote: 'Notiz (.md)',
  kindSketch: 'Skizze',
  kindAttachment: 'Anhang',
  samplesSimple: 'Zu jeder Karte gibt es an fertign Beispielordner mit echtn Notizn. Pack ihn aus, öffne ihn in Octapse und moch ihn zu deinem.',
  samplesExpertHtml: 'Jeder Beispielordner nutzt die eigene Syntax va Octapse: Aufgobn mit <code>@due</code>, <code>@pri</code> und <code>@recur</code>, Board-Notizn mit <code>#status/</code>-Spalten, Mathe und <code>.ink.svg</code>-Skizzen. Anhänge fügsch du selber dazu.',
  getAll: 'Olle {n} Beispiele herunterladn (.zip)',
};

export const groups: Record<FolderGroup, string> = {
  life: 'Dahoam & Alltog',
  study: 'Lernen & Lehren',
  work: 'Arbeit & Gschäft',
  creative: 'Kreativ',
  technical: 'Wissenschaft & Technik',
};

export const cards: Record<string, FolderText> = {
  // Dahoam & Alltog
  'home-family': { name: 'Haushalt & Familie', who: 'Haushalte', desc: 'A gemeinsame Einkaufsliste, Hausarbeitn, Schultermine und die Garantiehinweise, de du sonst nie findsch.', files: ['Einkaufn.md', 'Hausarbeitn.md', 'Schultermine.md', 'Garantie-Heizkessel.pdf'], tool: 'Aufgobn mit @due-Datum' },
  'trip-to-lisbon': { name: 'Reise noch Lissabon', who: 'Reisende', desc: 'Packliste, Tickets, a Plan fir jeden Tog und a Skizze va der Route, offline lesbar, auch im Flugzeug.', files: ['Packliste.md', 'Tog-fir-Tog.md', 'Tickets.pdf', 'Route.ink.svg'], tool: 'Anhänge offline' },
  recipes: { name: 'Rezepte', who: 'Wer gern kocht', desc: 'Lieblingsgerichte, verlinkt mit an Essensplan fir die Wochn; die Punkte ohne Hakn landen bei die offenen Aufgobn.', files: ['Lasagne.md', 'Essensplan.md', 'Vorrat.md'], tool: 'Links und Backlinks' },
  'health-fitness': { name: 'Gsundheit & Fitness', who: 'Fir olle', desc: 'Trainingstogebuch, Fragn fir den Doktor und Erinnerungen an Medikamente, de auf deinem eigenen Gerät bleibn.', files: ['Trainingstogebuch.md', 'Fragn-Doktor.md', 'Erinnerungen.md'], tool: 'Togesnotizn' },
  money: { name: 'Geld', who: 'Fir olle', desc: 'A Monatsbudget, Abos zum Kündign und Steuerunterlagn, privat und offline.', files: ['Budget-2027.md', 'Abos.md', 'Steuerunterlagn.md'], tool: 'Tabellen als einfacher Text' },
  wedding: { name: 'Hochzeit', who: 'Wer a Fest plant', desc: 'Gästeliste, Ideen fir den Ort, a Skizze va der Sitzordnung und a Aufgobn-Board bis zum großn Tog.', files: ['Gäste.md', 'Orte.md', 'Sitzordnung.ink.svg', 'Board.md'], tool: 'Kanban-Board' },
  // Lernen & Lehren
  semester: { name: 'Semester', who: 'Studierende', desc: 'A Notiz je Vorlesung, olle Prüfungstermine auf oaner Liste und schnelle Skizzen va dem, wos an der Tafel gstondn isch.', files: ['Vorlesung-01.md', 'Prüfungen.md', 'Tafel-Skizze.ink.svg'], tool: 'Kalender als Monatsraster' },
  thesis: { name: 'Abschlussarbeit', who: 'Studierende & Forschende', desc: 'Kapitel, Lesenotizn mit Links zu die Quelln und a Zeitplan, der die Abgabe nie aus die Augn verliert.', files: ['Kapitel-1.md', 'Quelln.md', 'Zeitplan.md'], tool: 'Export als PDF' },
  'learning-spanish': { name: 'Spanisch lernen', who: 'Wer a Sproch lernt', desc: 'Neue Wörter, Grammatiknotizn und a tägliche Übungsliste, olles im Nu durchsuchbar.', files: ['Vokabln.md', 'Grammatik.md', 'Übung.md'], tool: 'Volltextsuche' },
  'lesson-plans': { name: 'Unterrichtsplän', who: 'Lehrpersonen', desc: 'Plän je Klasse, Arbeitsblätter als PDF und a Liste, wos bis Montog vorzubereitn isch.', files: ['Klasse-7B.md', 'Arbeitsblatt.pdf', 'Vorbereitung-Montog.md'], tool: 'Togesplaner' },
  // Arbeit & Gschäft
  'job-search': { name: 'Arbeitssuche', who: 'Wer den Beruf wechselt', desc: 'Bewerbungen als Karten, de va „gschickt“ zu „interview“ wandern, mit Notizn zu jedem Gespräch.', files: ['Bewerbungen.md', 'Gesprächsnotizn.md', 'Lebenslauf.pdf'], tool: 'Kanban-Statusspaltn' },
  'small-shop': { name: 'Kleiner Ladn', who: 'Wer an Ladn führt', desc: 'Lieferantn, anstehende Bestellungen, gänderte Öffnungszeitn und Ideen fir des Schaufenster.', files: ['Lieferantn.md', 'Bestellungen.md', 'Schaufenster-Ideen.ink.svg'], tool: 'Aufgobn aus olle Notizn' },
  clients: { name: 'Kundn', who: 'Selbstständige', desc: 'A Notiz je Kunde, Besprechungsprotokolle und fällige Rechnungen, sortiert noch dem, wos heit zählt.', files: ['Kunde-Rossi.md', 'Protokolle.md', 'Rechnungen.md'], tool: 'Eisenhower-Matrix' },
  meetings: { name: 'Besprechungen', who: 'Teams & Führungskräfte', desc: 'Togesordnungen und Beschlüsse als einfacher Text; offene Punkte werdn zu Aufgobn, gonz ohne Kopiern.', files: ['2027-01-12.md', 'Beschlüsse.md', 'Offene-Punkte.md'], tool: 'Day Queue' },
  // Kreativ
  novel: { name: 'Roman', who: 'Wer schreibt', desc: 'Kapitel, Figurn und a Handlungsplan, den du umstelln konnsch; der Fokusmodus blendet olles andere aus.', files: ['Kapitel-03.md', 'Figurn.md', 'Handlung.md'], tool: 'Fokusmodus und Gliederung' },
  songwriting: { name: 'Songwriting', who: 'Wer Musik mocht', desc: 'Liedtexte, Akkordblätter, Setlists und Sprachmemos als Anhänge, olles nebnanond.', files: ['Text-Nachtzug.md', 'Akkorde.md', 'Setlist.md', 'Demo.m4a'], tool: 'Anhänge' },
  'design-portfolio': { name: 'Design-Portfolio', who: 'Designer & Kunstschaffende', desc: 'Projektbeschreibungen, Stimmungsskizzn mit dem Stift und des Feedback aus jeder Runde.', files: ['Plakatserie.md', 'Moodboard.ink.svg', 'Feedback.md'], tool: 'Skizzen mit dem Stift' },
  'content-calendar': { name: 'Redaktionsplan', who: 'Wer Inhalte mocht', desc: 'Videoideen, Skripte und a Wochnplan zum Veröffentlichn auf oan Board, va der Idee bis online.', files: ['Ideen.md', 'Skript-Folge-12.md', 'Veröffentlichungsplan.md'], tool: 'Kanban und Kalender' },
  // Wissenschaft & Technik
  'lab-notebook': { name: 'Laborbuch', who: 'Forschende', desc: 'Datierte Versuchseinträge, Formeln und Ergebnistabellen in Dateien, de jede App überdauern.', files: ['2027-02-03.md', 'Protokoll.md', 'Ergebnisse.md'], tool: 'Mathe mit KaTeX' },
  'bridge-project': { name: 'Bruckenprojekt', who: 'Ingenieurteams', desc: 'Lastberechnungen, Handskizzn, Spezifikationen und a Aufgobn-Board fir die Entwurfsprüfung.', files: ['Lastn.md', 'Träger.ink.svg', 'Spezifikation.md', 'Prüfung.md'], tool: 'Mathe-Werkzeugleiste und Typst' },
  'side-project': { name: 'Nebnprojekt', who: 'Wer programmiert', desc: 'Architekturnotizn, Codeschnipsl, a Fehlerliste und a Release-Checkliste unter Versionskontrolle.', files: ['Architektur.md', 'Fehler.md', 'Release.md'], tool: 'Einfache Dateien in git' },
};
