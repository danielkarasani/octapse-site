// Strings of <FolderIdeas /> in every language (src/i18n/index.ts). The English cards and group names come from
// src/data/folders.ts; German and Italian repeat their visible text in src/i18n/data/folders.de.ts and .it.ts,
// keyed by slug. The example downloads themselves stay English for now (owner decision), so German and Italian
// say so in `samplesLang`. Fields ending in Html may hold <code>; they are rendered with set:html.
import type { Dict } from '../index';
import type { FolderGroup } from '../../data/folders';
import { cards as cardsDe, groups as groupsDe } from '../data/folders.de';
import { cards as cardsIt, groups as groupsIt } from '../data/folders.it';

/** The visible text of one card; slug, group and file kinds stay those of src/data/folders.ts. */
export type FolderText = { name: string; who: string; desc: string; files: string[]; tool: string };

type FoldersUi = {
  legend: string;
  all: string; // {n} = number of folders
  gridLabel: string;
  filesLabel: string; // {name}
  getLabel: string; // {name}
  get: string;
  kindNote: string;
  kindSketch: string;
  kindAttachment: string;
  samplesSimple: string;
  samplesExpertHtml: string;
  samplesLang: string; // the example notes are in English for now; empty in English
  getAll: string; // {n}
  groups: Partial<Record<FolderGroup, string>>; // English: src/data/folders.ts
  cards: Record<string, FolderText>; // keyed by slug; English: src/data/folders.ts
};

export const foldersUi: Dict<FoldersUi> = {
  en: {
    legend: 'Show example folders for',
    all: 'All {n}',
    gridLabel: 'Example folders',
    filesLabel: 'Example files in {name}',
    getLabel: 'Download the {name} example folder, a .zip file',
    get: 'Example folder',
    kindNote: 'Note (.md)',
    kindSketch: 'Sketch',
    kindAttachment: 'Attachment',
    samplesSimple: 'Every card comes with a ready-made example folder of real notes. Unzip it, open it in Octapse, and make it yours.',
    samplesExpertHtml: "Each example folder uses Octapse's own syntax: tasks with <code>@due</code>, <code>@pri</code> and <code>@recur</code>, board notes with <code>#status/</code> columns, maths, and <code>.ink.svg</code> sketches. Attachments stay yours to add.",
    samplesLang: '',
    getAll: 'Download all {n} examples (.zip)',
    groups: {},
    cards: {},
  },
  de: {
    legend: 'Beispielordner anzeigen für',
    all: 'Alle {n}',
    gridLabel: 'Beispielordner',
    filesLabel: 'Beispieldateien in {name}',
    getLabel: 'Beispielordner „{name}“ herunterladen, eine .zip-Datei mit Notizen auf Englisch',
    get: 'Beispielordner',
    kindNote: 'Notiz (.md)',
    kindSketch: 'Skizze',
    kindAttachment: 'Anhang',
    samplesSimple: 'Zu jeder Karte gibt es einen fertigen Beispielordner mit echten Notizen. Entpacke ihn, öffne ihn in Octapse und mach ihn zu deinem.',
    samplesExpertHtml: 'Jeder Beispielordner nutzt die eigene Syntax von Octapse: Aufgaben mit <code>@due</code>, <code>@pri</code> und <code>@recur</code>, Board-Notizen mit <code>#status/</code>-Spalten, Mathe und <code>.ink.svg</code>-Skizzen. Anhänge fügst du selbst hinzu.',
    samplesLang: 'Die Beispielnotizen sind vorerst auf Englisch.',
    getAll: 'Alle {n} Beispiele herunterladen (.zip)',
    groups: groupsDe,
    cards: cardsDe,
  },
  it: {
    legend: 'Mostra le cartelle di esempio per',
    all: 'Tutte {n}',
    gridLabel: 'Cartelle di esempio',
    filesLabel: 'File di esempio in {name}',
    getLabel: 'Scarica la cartella di esempio «{name}», un file .zip con note in inglese',
    get: 'Cartella di esempio',
    kindNote: 'Nota (.md)',
    kindSketch: 'Schizzo',
    kindAttachment: 'Allegato',
    samplesSimple: 'Ogni scheda ha una cartella di esempio già pronta, con note vere. Decomprimila, aprila in Octapse e falla tua.',
    samplesExpertHtml: 'Ogni cartella di esempio usa la sintassi di Octapse: attività con <code>@due</code>, <code>@pri</code> e <code>@recur</code>, note bacheca con colonne <code>#status/</code>, matematica e schizzi <code>.ink.svg</code>. Gli allegati li aggiungi tu.',
    samplesLang: 'Per ora le note di esempio sono in inglese.',
    getAll: 'Scarica tutti i {n} esempi (.zip)',
    groups: groupsIt,
    cards: cardsIt,
  },
};
