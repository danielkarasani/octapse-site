// German text of the "Folder ideas" cards (<FolderIdeas />), keyed by the slugs of src/data/folders.ts, which
// stays the English source and holds group, slug and order. Same rules as there: card text at most 25 words,
// file extensions unchanged, `tool` shown in the fold-out "Technical details". Terms: src/i18n/GLOSSARY.md.
import type { FolderGroup } from '../../data/folders';
import type { FolderText } from '../strings/folders';

export const groups: Record<FolderGroup, string> = {
  life: 'Zuhause & Alltag',
  study: 'Lernen & Lehren',
  work: 'Arbeit & Geschäft',
  creative: 'Kreativ',
  technical: 'Wissenschaft & Technik',
};

export const cards: Record<string, FolderText> = {
  // Zuhause & Alltag
  'home-family': { name: 'Haushalt & Familie', who: 'Haushalte', desc: 'Gemeinsame Einkaufsliste, Hausarbeiten, Schultermine und die Garantiehinweise, die du sonst nie findest.', files: ['Einkaufen.md', 'Hausarbeiten.md', 'Schultermine.md', 'Garantie-Heizkessel.pdf'], tool: 'Aufgaben mit @due-Datum' },
  'trip-to-lisbon': { name: 'Reise nach Lissabon', who: 'Reisende', desc: 'Packliste, Tickets, ein Plan für jeden Tag und eine Skizze der Route, offline lesbar, auch im Flugzeug.', files: ['Packliste.md', 'Tag-für-Tag.md', 'Tickets.pdf', 'Route.ink.svg'], tool: 'Anhänge offline' },
  recipes: { name: 'Rezepte', who: 'Wer gern kocht', desc: 'Lieblingsgerichte, verlinkt mit einem Essensplan für die Woche; die nicht abgehakten Punkte landen bei den offenen Aufgaben.', files: ['Lasagne.md', 'Essensplan.md', 'Vorrat.md'], tool: 'Links und Rückverweise' },
  'health-fitness': { name: 'Gesundheit & Fitness', who: 'Für alle', desc: 'Trainingstagebuch, Fragen für den Arztbesuch und Erinnerungen an Medikamente, die auf deinem eigenen Gerät bleiben.', files: ['Trainingstagebuch.md', 'Fragen-Arztbesuch.md', 'Erinnerungen.md'], tool: 'Tagesnotizen' },
  money: { name: 'Finanzen', who: 'Für alle', desc: 'Ein Monatsbudget, Abos zum Kündigen und Steuerunterlagen, privat und offline.', files: ['Budget-2027.md', 'Abos.md', 'Steuerunterlagen.md'], tool: 'Tabellen als einfacher Text' },
  wedding: { name: 'Hochzeit', who: 'Wer ein Fest plant', desc: 'Gästeliste, Ideen für den Ort, eine Skizze der Sitzordnung und ein Aufgaben-Board bis zum großen Tag.', files: ['Gäste.md', 'Orte.md', 'Sitzordnung.ink.svg', 'Board.md'], tool: 'Kanban-Board' },
  // Lernen & Lehren
  semester: { name: 'Semester', who: 'Studierende', desc: 'Eine Notiz je Vorlesung, alle Prüfungstermine auf einer Liste und schnelle Skizzen von dem, was an der Tafel stand.', files: ['Vorlesung-01.md', 'Prüfungen.md', 'Tafel-Skizze.ink.svg'], tool: 'Kalender als Monatsraster' },
  thesis: { name: 'Abschlussarbeit', who: 'Studierende & Forschende', desc: 'Kapitel, Lesenotizen mit Links zu den Quellen und ein Zeitplan, der die Abgabe im Blick behält.', files: ['Kapitel-1.md', 'Quellen.md', 'Zeitplan.md'], tool: 'Export als PDF' },
  'learning-spanish': { name: 'Spanisch lernen', who: 'Sprachlernende', desc: 'Neue Wörter, Grammatiknotizen und eine tägliche Übungs-Checkliste, alles im Nu durchsuchbar.', files: ['Vokabeln.md', 'Grammatik.md', 'Übung.md'], tool: 'Volltextsuche' },
  'lesson-plans': { name: 'Unterrichtspläne', who: 'Lehrkräfte', desc: 'Pläne je Klasse, Arbeitsblätter als PDF und eine Liste, was bis Montag vorzubereiten ist.', files: ['Klasse-7B.md', 'Arbeitsblatt.pdf', 'Vorbereitung-Montag.md'], tool: 'Tagesplaner' },
  // Arbeit & Geschäft
  'job-search': { name: 'Jobsuche', who: 'Wer den Beruf wechselt', desc: 'Bewerbungen als Karten, die von „verschickt“ zu „Vorstellungsgespräch“ wandern, mit Notizen zu jedem Gespräch.', files: ['Bewerbungen.md', 'Gesprächsnotizen.md', 'Lebenslauf.pdf'], tool: 'Kanban-Statusspalten' },
  'small-shop': { name: 'Kleiner Laden', who: 'Wer einen Laden führt', desc: 'Lieferanten, anstehende Bestellungen, geänderte Öffnungszeiten und Ideen für das Schaufenster.', files: ['Lieferanten.md', 'Bestellungen.md', 'Schaufenster-Ideen.ink.svg'], tool: 'Aufgaben über alle Notizen' },
  clients: { name: 'Kunden', who: 'Selbstständige', desc: 'Eine Notiz je Kunde, Besprechungsprotokolle und fällige Rechnungen, sortiert nach dem, was heute zählt.', files: ['Kunde-Rossi.md', 'Protokolle.md', 'Rechnungen.md'], tool: 'Eisenhower-Matrix' },
  meetings: { name: 'Besprechungen', who: 'Teams & Führungskräfte', desc: 'Tagesordnungen und Beschlüsse als einfacher Text; offene Punkte werden zu Aufgaben, ganz ohne Kopieren.', files: ['2027-01-12.md', 'Beschlüsse.md', 'Offene-Punkte.md'], tool: 'Day Queue' },
  // Kreativ
  novel: { name: 'Roman', who: 'Schreibende', desc: 'Kapitel, Figuren und ein Handlungsplan, den du umstellen kannst; der Fokusmodus blendet alles andere aus.', files: ['Kapitel-03.md', 'Figuren.md', 'Handlung.md'], tool: 'Fokusmodus und Gliederung' },
  songwriting: { name: 'Songwriting', who: 'Wer Musik macht', desc: 'Songtexte, Akkordblätter, Setlists und Sprachmemos als Anhänge, alles nebeneinander.', files: ['Text-Nachtzug.md', 'Akkorde.md', 'Setlist.md', 'Demo.m4a'], tool: 'Anhänge' },
  'design-portfolio': { name: 'Design-Portfolio', who: 'Designer & Kunstschaffende', desc: 'Projektbeschreibungen, Stimmungsskizzen mit dem Stift und das Feedback aus jeder Runde.', files: ['Plakatserie.md', 'Moodboard.ink.svg', 'Feedback.md'], tool: 'Skizzen mit dem Stift' },
  'content-calendar': { name: 'Redaktionsplan', who: 'Wer Inhalte erstellt', desc: 'Videoideen, Skripte und ein Wochenplan zum Veröffentlichen auf einem Board, von der Idee bis online.', files: ['Ideen.md', 'Skript-Folge-12.md', 'Veröffentlichungsplan.md'], tool: 'Kanban und Kalender' },
  // Wissenschaft & Technik
  'lab-notebook': { name: 'Laborbuch', who: 'Forschende', desc: 'Datierte Versuchseinträge, Formeln und Ergebnistabellen in Dateien, die jede App überdauern.', files: ['2027-02-03.md', 'Protokoll.md', 'Ergebnisse.md'], tool: 'Mathe mit KaTeX' },
  'bridge-project': { name: 'Brückenprojekt', who: 'Ingenieurteams', desc: 'Lastberechnungen, Handskizzen, Spezifikationen und ein Aufgaben-Board für die Entwurfsprüfung.', files: ['Lasten.md', 'Träger.ink.svg', 'Spezifikation.md', 'Prüfung.md'], tool: 'Mathe-Werkzeugleiste und Typst' },
  'side-project': { name: 'Nebenprojekt', who: 'Wer programmiert', desc: 'Architekturnotizen, Codeschnipsel, eine Fehlerliste und eine Release-Checkliste unter Versionskontrolle.', files: ['Architektur.md', 'Fehler.md', 'Release.md'], tool: 'Einfache Dateien in git' },
};
