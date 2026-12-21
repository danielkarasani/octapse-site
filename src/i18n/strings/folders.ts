// Strings of <FolderIdeas /> in every language (src/i18n/index.ts). The English cards and group names come from
// src/data/folders.ts; German, Italian, Albanian and Chinese repeat their visible text in src/i18n/data/folders.de.ts, .it.ts, .sq.ts and .zh.ts,
// keyed by slug. Each language's example downloads hold notes in that language (samples/<lang>/<slug>/). Fields ending in Html may hold <code>; they are rendered with set:html.
import type { Dict } from '../index';
import type { FolderGroup } from '../../data/folders';
import { cards as cardsDe, groups as groupsDe } from '../data/folders.de';
import { cards as cardsIt, groups as groupsIt } from '../data/folders.it';
import { cards as cardsSq, groups as groupsSq } from '../data/folders.sq';
import { cards as cardsZh, groups as groupsZh } from '../data/folders.zh';
import { cards as cards_fr, groups as groups_fr } from '../data/folders.fr';
import { cards as cards_es, groups as groups_es } from '../data/folders.es';
import { cards as cards_pt, groups as groups_pt } from '../data/folders.pt';
import { cards as cards_pl, groups as groups_pl, ui as ui_pl } from '../data/folders.pl';
import { cards as cards_cs, groups as groups_cs, ui as ui_cs } from '../data/folders.cs';
import { cards as cards_tr, groups as groups_tr, ui as ui_tr } from '../data/folders.tr';
import { cards as cards_ja, groups as groups_ja, ui as ui_ja } from '../data/folders.ja';
import { cards as cards_ru, groups as groups_ru, ui as ui_ru } from '../data/folders.ru';
import { cards as cards_uk, groups as groups_uk, ui as ui_uk } from '../data/folders.uk';
import { cards as cards_sr, groups as groups_sr, ui as ui_sr } from '../data/folders.sr';
import { cards as cards_hr, groups as groups_hr, ui as ui_hr } from '../data/folders.hr';
import { cards as cards_bs, groups as groups_bs, ui as ui_bs } from '../data/folders.bs';
import { cards as cards_gsw, groups as groups_gsw, ui as ui_gsw } from '../data/folders.gsw';
import { cards as cards_barit, groups as groups_barit, ui as ui_barit } from '../data/folders.bar-it';

/** The visible text of one card; slug, group and file kinds stay those of src/data/folders.ts. */
export type FolderText = { name: string; who: string; desc: string; files: string[]; tool: string };

export type FoldersUi = {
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
  fr: {
    legend: 'Afficher les dossiers d’exemple pour',
    all: 'Tous les {n}',
    gridLabel: 'Dossiers d’exemple',
    filesLabel: 'Fichiers d’exemple dans {name}',
    getLabel: 'Dossier d’exemple « {name} » : télécharger le fichier .zip', // begins with the visible text (axe: label-content-name-mismatch)
    get: 'Dossier d’exemple',
    kindNote: 'Note (.md)',
    kindSketch: 'Croquis',
    kindAttachment: 'Pièce jointe',
    samplesSimple: 'Chaque carte est livrée avec un dossier d’exemple prêt à l’emploi, rempli de vraies notes. Décompressez-le, ouvrez-le dans Octapse et faites-en le vôtre.',
    samplesExpertHtml: 'Chaque dossier d’exemple utilise la syntaxe propre à Octapse : tâches avec <code>@due</code>, <code>@pri</code> et <code>@recur</code>, notes en tableau Kanban avec des colonnes <code>#status/</code>, mathématiques et croquis <code>.ink.svg</code>. Les pièces jointes, c’est vous qui les ajoutez.',
    getAll: 'Télécharger les {n} exemples (.zip)',
    groups: groups_fr,
    cards: cards_fr,
  },
  es: {
    legend: 'Mostrar las carpetas de ejemplo de',
    all: 'Todas las {n}',
    gridLabel: 'Carpetas de ejemplo',
    filesLabel: 'Archivos de ejemplo en {name}',
    getLabel: 'Carpeta de ejemplo «{name}»: descargar el archivo .zip', // begins with the visible text (axe: label-content-name-mismatch)
    get: 'Carpeta de ejemplo',
    kindNote: 'Nota (.md)',
    kindSketch: 'Boceto',
    kindAttachment: 'Adjunto',
    samplesSimple: 'Cada tarjeta trae una carpeta de ejemplo lista para usar, con notas reales. Descomprímela, ábrela en Octapse y hazla tuya.',
    samplesExpertHtml: 'Cada carpeta de ejemplo usa la sintaxis propia de Octapse: tareas con <code>@due</code>, <code>@pri</code> y <code>@recur</code>, notas de tablero Kanban con columnas <code>#status/</code>, matemáticas y bocetos <code>.ink.svg</code>. Los adjuntos los añades tú.',
    getAll: 'Descargar los {n} ejemplos (.zip)',
    groups: groups_es,
    cards: cards_es,
  },
  pt: {
    legend: 'Mostrar as pastas de exemplo de',
    all: 'Todas as {n}',
    gridLabel: 'Pastas de exemplo',
    filesLabel: 'Arquivos de exemplo em {name}',
    getLabel: 'Pasta de exemplo “{name}”: baixar o arquivo .zip', // begins with the visible text (axe: label-content-name-mismatch)
    get: 'Pasta de exemplo',
    kindNote: 'Nota (.md)',
    kindSketch: 'Esboço',
    kindAttachment: 'Anexo',
    samplesSimple: 'Cada cartão vem com uma pasta de exemplo pronta, com notas de verdade. Descompacte, abra no Octapse e faça dela a sua.',
    samplesExpertHtml: 'Cada pasta de exemplo usa a sintaxe do próprio Octapse: tarefas com <code>@due</code>, <code>@pri</code> e <code>@recur</code>, notas de quadro Kanban com colunas <code>#status/</code>, matemática e esboços <code>.ink.svg</code>. Os anexos você acrescenta.',
    getAll: 'Baixar todos os {n} exemplos (.zip)',
    groups: groups_pt,
    cards: cards_pt,
  },
  pl: { ...ui_pl, groups: groups_pl, cards: cards_pl },
  cs: { ...ui_cs, groups: groups_cs, cards: cards_cs },
  tr: { ...ui_tr, groups: groups_tr, cards: cards_tr },
  ja: { ...ui_ja, groups: groups_ja, cards: cards_ja },
  ru: { ...ui_ru, groups: groups_ru, cards: cards_ru },
  uk: { ...ui_uk, groups: groups_uk, cards: cards_uk },
  sr: { ...ui_sr, groups: groups_sr, cards: cards_sr },
  hr: { ...ui_hr, groups: groups_hr, cards: cards_hr },
  bs: { ...ui_bs, groups: groups_bs, cards: cards_bs },
  gsw: { ...ui_gsw, groups: groups_gsw, cards: cards_gsw },
  'bar-it': { ...ui_barit, groups: groups_barit, cards: cards_barit },
};
