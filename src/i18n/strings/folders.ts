// Strings of <FolderIdeas /> in every language (src/i18n/index.ts). The English cards and group names come from
// src/data/folders.ts; German, Italian, Albanian and Chinese repeat their visible text in src/i18n/data/folders.de.ts, .it.ts, .sq.ts and .zh.ts,
// keyed by slug. Each language's example downloads hold notes in that language (samples/<lang>/<slug>/). Fields ending in Html may hold <code>; they are rendered with set:html.
import type { Dict } from '../index';
import type { FolderGroup } from '../../data/folders';
import { cards as cardsDe, groups as groupsDe } from '../data/folders.de';
import { cards as cardsIt, groups as groupsIt } from '../data/folders.it';
import { cards as cardsSq, groups as groupsSq } from '../data/folders.sq';
import { cards as cardsZh, groups as groupsZh } from '../data/folders.zh';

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
    getLabel: 'Dosje shembull „{name}“: shkarkoni skedarin .zip', // begins with the visible text (axe: label-content-name-mismatch)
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
  zh: {
    legend: '按类别显示示例文件夹',
    all: '全部 {n} 个',
    gridLabel: '示例文件夹',
    filesLabel: '“{name}”中的示例文件',
    getLabel: '下载示例文件夹“{name}”，一个 .zip 文件',
    get: '示例文件夹',
    kindNote: '笔记（.md）',
    kindSketch: '草图',
    kindAttachment: '附件',
    samplesSimple: '每张卡片都附有一个现成的示例文件夹，里面是真实的笔记。解压后在 Octapse 中打开，改成你自己的。',
    samplesExpertHtml: '每个示例文件夹都使用 Octapse 自己的语法：带 <code>@due</code>、<code>@pri</code> 和 <code>@recur</code> 的任务，带 <code>#status/</code> 列的看板笔记，数学公式，以及 <code>.ink.svg</code> 草图。附件由你自己添加。',
    getAll: '下载全部 {n} 个示例（.zip）',
    groups: groupsZh,
    cards: cardsZh,
  },
};
