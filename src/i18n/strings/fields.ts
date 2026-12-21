// Strings of <FieldExplorer /> (the /demo#fields tabs) in every language (src/i18n/index.ts). The component keeps
// the structure (ids, example file names, jump targets); this file and src/i18n/data/fields.de.ts / .it.ts / .sq.ts / .zh.ts hold the
// visible text, keyed by field id. `title`, `desc`, `modules` are the Expert voice, the `s…` fields the Simple voice;
// `jumps` follows the component's jump buttons in order. `fileNames` maps an example file name to its translated name;
// a file without an entry keeps its English name.
import type { Dict } from '../index';
import { fields as fieldsDe } from '../data/fields.de';
import { fields as fieldsIt } from '../data/fields.it';
import { fields as fieldsSq } from '../data/fields.sq';
import { fields as fieldsZh } from '../data/fields.zh';
import { fieldsUi as fieldsUi_fr } from '../data/fields.fr';
import { fieldsUi as fieldsUi_es } from '../data/fields.es';
import { fieldsUi as fieldsUi_pt } from '../data/fields.pt';
import { fieldsUi as fieldsUi_pl } from '../data/fields.pl';
import { fieldsUi as fieldsUi_cs } from '../data/fields.cs';
import { fieldsUi as fieldsUi_tr } from '../data/fields.tr';
import { fieldsUi as fieldsUi_ja } from '../data/fields.ja';
import { fieldsUi as fieldsUi_ru } from '../data/fields.ru';
import { fieldsUi as fieldsUi_uk } from '../data/fields.uk';
import { fieldsUi as fieldsUi_sr } from '../data/fields.sr';
import { fieldsUi as fieldsUi_hr } from '../data/fields.hr';
import { fieldsUi as fieldsUi_bs } from '../data/fields.bs';
import { fieldsUi as fieldsUi_gsw } from '../data/fields.gsw';
import { fieldsUi as fieldsUi_barit } from '../data/fields.bar-it';

export type FieldId = 'prod' | 'study' | 'writing' | 'dev' | 'energy' | 'econ';

export type FieldText = {
  tab: string;
  label: string;
  sTitle: string;
  sDesc: string;
  sModules: string[];
  title: string;
  desc: string;
  modules: string[];
  jumps: string[];
};

export type Fields = {
  tabsAria: string;
  /** File names shown in this language; a name not listed stays as written in FieldExplorer.astro. Matches the Demo notes. */
  fileNames?: Record<string, string>;
  filesH: string;
  toolsH: string;
  fields: Record<FieldId, FieldText>;
};

export const fieldsUi: Dict<Fields> = {
  en: {
    tabsAria: 'Use cases by field',
    filesH: 'Files in folder',
    toolsH: 'Tools used',
    fields: {
      prod: {
        tab: 'Everyday & Personal',
        label: 'Everyday & Personal',
        sTitle: 'Plan your week, trips and meals in one place.',
        sDesc: 'Write shopping lists, packing lists and a short diary. Tick off a task in any note and it also shows as done in your list for today.',
        sModules: ['Notes & to-do lists', 'Day planner', 'Photo privacy'],
        title: 'Organise weekly plans, trips, recipes, and daily time logs in plain text.',
        desc: 'Write checklists, shopping notes, and daily journals in plain Markdown. Check off a task inside any note and it syncs to your Today queue and daily ## Time log.',
        modules: ['Core Notes & Tasks', 'Day planner', 'Photo privacy'],
        jumps: ['Open Weekly-Plan.md in preview'],
      },
      study: {
        tab: 'Study & Research',
        label: 'Study & Research',
        sTitle: 'Keep lecture notes, sketches and thesis sources together.',
        sDesc: 'Type your notes next to a drawing made with a tablet pen, lay out your sources on a board, and turn a chapter into a tidy PDF, all without internet.',
        sModules: ['Notes & maths', 'Pen drawing', 'Tidy PDFs (Beta)'],
        title: 'Keep lecture equations, tablet ink sketches, and thesis sources together.',
        desc: 'Type lecture notes beside pressure-sensitive .ink.svg diagrams, map literature on .canvas boards, and export clean Typst PDFs completely offline.',
        modules: ['Core + Maths', 'Stylus ink', 'Typst PDF (Beta)'],
        jumps: ['Open Thermodynamics-L04.md'],
      },
      writing: {
        tab: 'Work & Writing',
        label: 'Work, Writing & Creative',
        sTitle: 'Plan chapters, follow up on meetings and write without distractions.',
        sDesc: 'Write a long manuscript or a team brief, move action items across a board of columns, and see your chapter headings as a map.',
        sModules: ['Writing without distractions', 'Boards', 'Mind maps'],
        title: 'Outline chapters, manage meeting actions, and write in calm Focus mode.',
        desc: 'Draft long-form manuscripts or team briefs, move action items across #status/ Kanban columns, and inspect structure live in Mind map view.',
        modules: ['Focus mode', 'Kanban boards', 'Mind maps'],
        jumps: ['Open Book-Outline.md', 'Open Mind map view'],
      },
      dev: {
        tab: 'Software & Dev',
        label: 'Software & Architecture',
        sTitle: 'Keep plans, how-to notes and diagrams beside your code.',
        sDesc: 'Write notes with code examples, link related notes by name, and sketch how the parts of a system fit together on a whiteboard.',
        sModules: ['Notes', 'Whiteboard', 'Map of links'],
        title: 'Keep RFCs, local runbooks, and architecture sketches right next to your code.',
        desc: 'Write clean architecture notes with code blocks, link modules with [[wikilinks]], and sketch system diagrams on the offline Whiteboard island.',
        modules: ['Plain .md core', 'Whiteboard', 'Local graph'],
        jumps: ['Open API-Architecture.md', 'Open Whiteboard view'],
      },
      energy: {
        tab: 'Engineering',
        label: 'Energy, Mechanical, Industrial & Control',
        sTitle: 'Calculations, drawings and checklists for an engineering project.',
        sDesc: 'Keep formulas, tables of measurements and improvement notes next to your drawings, saved as ordinary picture files that open in any web browser.',
        sModules: ['Notes & maths', 'Pen drawing', 'Pinboard & boards'],
        title: 'Combine microgrid sizing, beam loads, takt balance, and PID loops in one folder.',
        desc: 'Store transfer functions, structural tables, and assembly-line Kaizen notes alongside verified open .ink.svg diagrams readable in ten years.',
        modules: ['Core Notes + Maths', 'Stylus ink', 'Canvas & Kanban'],
        jumps: ['Energy Dispatch', 'Beam Moment', 'Line Balance', 'PID Loop'],
      },
      econ: {
        tab: 'Economics & Finance',
        label: 'Economics & Finance',
        sTitle: 'Connect budget assumptions, cost models and research notes.',
        sDesc: 'Link your sources by name, work out when a plan starts paying for itself, outline an article as a map, and share a clean report.',
        sModules: ['Linked notes', 'Mind maps', 'Tidy PDFs (Beta)'],
        title: 'Link quarterly assumptions, break-even models, and research memos offline.',
        desc: 'Cross-link sources with [[wikilinks]], model cost-volume-profit sensitivity, outline articles in Mind map view, and export clean client reports.',
        modules: ['Core Wikilinks', 'Mind maps', 'Typst PDF (Beta)'],
        jumps: ['Open Market-BreakEven.ink.svg'],
      },
    },
  },
  de: { tabsAria: 'Anwendungsfälle nach Bereich', fileNames: { 'Weekly-Plan.md': 'Wochenplan.md', 'Thermodynamics-L04.md': 'Thermodynamik-V04.md', 'Book-Outline.md': 'Buchgliederung.md', 'Product-Launch.md': 'Produktstart.md', 'API-Architecture.md': 'API-Architektur.md' }, filesH: 'Dateien im Ordner', toolsH: 'Verwendete Werkzeuge', fields: fieldsDe },
  it: { tabsAria: 'Casi d’uso per ambito', fileNames: { 'Weekly-Plan.md': 'Piano-settimanale.md', 'Thermodynamics-L04.md': 'Termodinamica-L04.md', 'Book-Outline.md': 'Scaletta-libro.md', 'Product-Launch.md': 'Lancio-prodotto.md', 'API-Architecture.md': 'Architettura-API.md' }, filesH: 'File nella cartella', toolsH: 'Strumenti usati', fields: fieldsIt },
  sq: { tabsAria: 'Raste përdorimi sipas fushës', fileNames: { 'Weekly-Plan.md': 'Plani-javor.md', 'Thermodynamics-L04.md': 'Termodinamika-L04.md', 'Lecture-Sketch.ink.svg': 'Skica-e-leksionit.ink.svg', 'Book-Outline.md': 'Struktura-e-librit.md', 'Product-Launch.md': 'Lancimi-i-produktit.md', 'API-Architecture.md': 'Arkitektura-API.md' }, filesH: 'Skedarët në dosje', toolsH: 'Veglat e përdorura', fields: fieldsSq },
  zh: { tabsAria: '按领域划分的使用场景', fileNames: { 'Weekly-Plan.md': '每周计划.md', 'Thermodynamics-L04.md': '热力学-L04.md', 'Lecture-Sketch.ink.svg': '课堂草图.ink.svg', 'Book-Outline.md': '书稿大纲.md', 'Product-Launch.md': '产品发布.md', 'API-Architecture.md': 'API-架构.md' }, filesH: '文件夹中的文件', toolsH: '用到的工具', fields: fieldsZh },
  fr: fieldsUi_fr,
  es: fieldsUi_es,
  pt: fieldsUi_pt,
  pl: fieldsUi_pl,
  cs: fieldsUi_cs,
  tr: fieldsUi_tr,
  ja: fieldsUi_ja,
  ru: fieldsUi_ru,
  uk: fieldsUi_uk,
  sr: fieldsUi_sr,
  hr: fieldsUi_hr,
  bs: fieldsUi_bs,
  gsw: fieldsUi_gsw,
  'bar-it': fieldsUi_barit,
};
