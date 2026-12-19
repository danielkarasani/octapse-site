// Strings of <FolderIdeas /> in every language (src/i18n/index.ts). The English cards and group names come from
// src/data/folders.ts; German, Italian and Albanian repeat their visible text in src/i18n/data/folders.de.ts, .it.ts and .sq.ts,
// keyed by slug. Each language's example downloads hold notes in that language (samples/<lang>/<slug>/). Fields ending in Html may hold <code>; they are rendered with set:html.
import type { Dict } from '../index';
import type { FolderGroup } from '../../data/folders';
import { cards as cardsDe, groups as groupsDe } from '../data/folders.de';
import { cards as cardsIt, groups as groupsIt } from '../data/folders.it';
import { cards as cardsSq, groups as groupsSq } from '../data/folders.sq';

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
    getAll: 'Download all {n} examples (.zip)',
    groups: {},
    cards: {},
  },
  de: {
    legend: 'Beispielordner anzeigen für',
    all: 'Alle {n}',
    gridLabel: 'Beispielordner',
    filesLabel: 'Beispieldateien in {name}',
    getLabel: 'Beispielordner „{name}“ herunterladen, eine .zip-Datei',
    get: 'Beispielordner',
    kindNote: 'Notiz (.md)',
    kindSketch: 'Skizze',
    kindAttachment: 'Anhang',
    samplesSimple: 'Zu jeder Karte gibt es einen fertigen Beispielordner mit echten Notizen. Entpacke ihn, öffne ihn in Octapse und mach ihn zu deinem.',
    samplesExpertHtml: 'Jeder Beispielordner nutzt die eigene Syntax von Octapse: Aufgaben mit <code>@due</code>, <code>@pri</code> und <code>@recur</code>, Board-Notizen mit <code>#status/</code>-Spalten, Mathe und <code>.ink.svg</code>-Skizzen. Anhänge fügst du selbst hinzu.',
    getAll: 'Alle {n} Beispiele herunterladen (.zip)',
    groups: groupsDe,
    cards: cardsDe,
  },
  it: {
    legend: 'Mostra le cartelle di esempio per',
    all: 'Tutte {n}',
    gridLabel: 'Cartelle di esempio',
    filesLabel: 'File di esempio in {name}',
    getLabel: 'Scarica la cartella di esempio «{name}», un file .zip',
    get: 'Cartella di esempio',
    kindNote: 'Nota (.md)',
    kindSketch: 'Schizzo',
    kindAttachment: 'Allegato',
    samplesSimple: 'Ogni scheda ha una cartella di esempio già pronta, con note vere. Decomprimila, aprila in Octapse e falla tua.',
    samplesExpertHtml: 'Ogni cartella di esempio usa la sintassi di Octapse: attività con <code>@due</code>, <code>@pri</code> e <code>@recur</code>, note bacheca con colonne <code>#status/</code>, matematica e schizzi <code>.ink.svg</code>. Gli allegati li aggiungi tu.',
    getAll: 'Scarica tutti i {n} esempi (.zip)',
    groups: groupsIt,
    cards: cardsIt,
  },
  sq: {
    legend: 'Shfaq dosjet shembull për',
    all: 'Të gjitha {n}',
    gridLabel: 'Dosje shembull',
    filesLabel: 'Skedarë shembull në {name}',
    getLabel: 'Shkarkoni dosjen shembull „{name}“, një skedar .zip',
    get: 'Dosje shembull',
    kindNote: 'Shënim (.md)',
    kindSketch: 'Skicë',
    kindAttachment: 'Bashkëngjitje',
    samplesSimple: 'Çdo kartë vjen me një dosje shembull të gatshme, me shënime të vërteta. Shpaketojeni, hapeni në Octapse dhe bëjeni tuajën.',
    samplesExpertHtml: 'Çdo dosje shembull përdor sintaksën e vetë Octapse: detyra me <code>@due</code>, <code>@pri</code> dhe <code>@recur</code>, shënime tabele me kolona <code>#status/</code>, matematikë dhe skica <code>.ink.svg</code>. Bashkëngjitjet i shtoni vetë.',
    getAll: 'Shkarkoni të gjithë {n} shembujt (.zip)',
    groups: groupsSq,
    cards: cardsSq,
  },
};
