// Strings of <Workspace /> on /demo in every language (src/i18n/index.ts): the drawn app with eight example
// notes, the Planner tab and the Visuals tab. German, Italian, Albanian and Chinese sit in src/i18n/data/workspace.de.ts, .it.ts, .sq.ts and .zh.ts.
// Note names may differ between languages but stay the same within one language: the sidebar, the command
// palette, the links and the plain-file views all read them from `notes`. The texts demo.ts writes after a click
// are here too; the component renders them into data-* attributes ({done}, {total}, {task}, {h}, {m}, {n}, {d}, {c},
// {link}, {file}, {board} are filled in there or by the script). Fields ending in Html are rendered with set:html
// and may hold {placeholders} for link buttons the component fills in. Code tokens (`- [ ]`, `@due(…)`, `#tag`,
// `## Time log`, file extensions, KaTeX) stay as they are in every language.
import type { Dict } from '../index';
import { workspace as de } from '../data/workspace.de';
import { workspace as it } from '../data/workspace.it';
import { workspace as sq } from '../data/workspace.sq';
import { workspace as zh } from '../data/workspace.zh';
import { workspace as workspace_fr } from '../data/workspace.fr';
import { workspace as workspace_es } from '../data/workspace.es';
import { workspace as workspace_pt } from '../data/workspace.pt';
import { workspace as workspace_pl } from '../data/workspace.pl';
import { workspace as workspace_cs } from '../data/workspace.cs';
import { workspace as workspace_tr } from '../data/workspace.tr';
import { workspace as workspace_ja } from '../data/workspace.ja';
import { workspace as workspace_ru } from '../data/workspace.ru';
import { workspace as workspace_uk } from '../data/workspace.uk';
import { workspace as workspace_sr } from '../data/workspace.sr';
import { workspace as workspace_hr } from '../data/workspace.hr';
import { workspace as workspace_bs } from '../data/workspace.bs';
import { workspace as workspace_gsw } from '../data/workspace.gsw';
import { workspace as workspace_barit } from '../data/workspace.bar-it';

export type NoteId = 'weekly' | 'study' | 'writing' | 'dev' | 'energy' | 'pid' | 'econ' | 'daily';
export type Note = { file: string; path: string; search: string; q: string };
export type Row = [string, string, string];
export type MindMap = { root: string; b: [string, string, string]; info: string };
export type Card = { name: string; meta: string; info: string };

export type WorkspaceText = {
  figure: string;
  views: string;
  tabs: [string, string, string]; // Notes, Planner, Visuals
  commands: string;
  cmdKey: string; // the app's shortcut for all commands, shown on the Commands button
  focus: string;
  cmdPlaceholder: string;
  cmdAria: string;
  close: string;
  cmdListAria: string;
  openNote: string;
  cmd: { focus: string; focusQ: string; source: string; sourceQ: string; sourceKey: string; diagrams: string; diagramsQ: string; visual: string; rank: string; rankQ: string; below: string };
  sideAria: string;
  sbAria: string;
  sb: [string, string, string]; // Files, Tags, Links
  filterPh: string;
  filterAria: string;
  groups: Record<NoteId, string>;
  notes: Record<NoteId, Note>;
  sideEmpty: string;
  tagsSimple: string;
  tagsExpert: string;
  tagHint: string;
  linked: string; // {n}
  unlinkedSimple: string;
  unlinkedExpert: string;
  mention: string; // the unlinked mention of the economics note inside the weekly plan
  linkBtn: string;
  promoted: string; // {link}, {file}
  blHint: string;
  fmt: { task: string; callout: string; maths: string; link: string };
  modeAria: string;
  preview: string;
  plainSimple: string;
  plainExpert: string;
  pill: { done: string; today: string; added: string; draft: string };
  stTitle: string;
  states: [string, string, string, string]; // the four task tokens [ ] [/] [x] [-]
  weekly: { title: string; bodyHtml: string; tipH: string; tipHtml: string; tasks: [string, string, string, string]; srcH: string; srcLine: string; srcReviewHtml: string };
  study: { title: string; bodyHtml: string; sketch: string; calloutH: string; callout: string; eqAria: string; eqHtml: string; head: Row; rows: [Row, Row]; srcH: string; sketchLbl: string; task: string };
  writing: { title: string; bodyHtml: string; calloutH: string; callout: string; head: Row; chapters: [Row, Row]; task: string };
  dev: { title: string; bodyHtml: string; board: string; calloutH: string; callout: string; eqAria: string; eq: string; body2: string; boardLbl: string; boardLink: string; task: string };
  energy: { title: string; bodyHtml: string; calloutH: string; callout: string; eqAria: string; head: Row; rows: [Row, Row]; dispatchLbl: string };
  pid: { title: string; bodyHtml: string; calloutH: string; callout: string; eqAria: string; task: string; taskSrc: string; loopLbl: string; beamLbl: string };
  econ: { title: string; bodyHtml: string; calloutH: string; callout: string; eqAria: string; eqHtml: string; head: Row; rows: [Row, Row]; chartLbl: string; katex: string; lines: [string, string] };
  daily: { title: string; bodyHtml: string; log: [[string, string], [string, string]] };
  count: string; // {done}, {total}
  footSimple: string;
  footExpert: string;
  plan: {
    todaySimple: string;
    todayExpert: string;
    hintSimple: string;
    hintExpert: string;
    recurs: string;
    done: string;
    up: string;
    down: string;
    presetAria: string;
    stopwatch: string;
    pomodoro: string;
    start: string;
    pause: string;
    reset: string;
    log: string;
    logLine: string; // {task}
    quest: string; // {h}
    heatAria: string;
    days: [string, string][]; // letter, name; Monday first
    today: string; // the name of today's cell (Thursday)
    heat: string; // {d}, {m}
  };
  vis: {
    aria: string;
    drawingsSimple: string;
    drawingsExpert: string;
    mindmap: string;
    pinSimple: string;
    canvasExpert: string;
    whiteboard: string;
    modsPill: string;
    mmAria: string;
    maps: [MindMap, MindMap, MindMap]; // weekly, energy, pid
    foldOn: string;
    foldOff: string;
    nodes: [string, string, string];
    mmInitial: string;
    mmFoot: [string, string];
    cvAria: string;
    filters: [string, string, string, string];
    cards: [Card, Card, Card, Card];
    cvFoot: [string, string];
    stroke: string;
    wbAria: string;
    colors: [string, string, string];
    wbSay: string; // {c}
    boxes: [[string, string], [string, string], [string, string]];
    wbOut: string;
    board: string;
    wbFoot: string; // {board}
    wbFoot2: string;
  };
  capSimple: string;
  capExpertHtml: string;
};

const en: WorkspaceText = {
  figure: 'Interactive preview of Octapse',
  views: 'App view switcher',
  tabs: ['Notes', 'Planner', 'Visuals'],
  commands: 'Commands',
  cmdKey: 'Ctrl P',
  focus: 'Focus',
  cmdPlaceholder: 'Jump to note or type > for commands...',
  cmdAria: 'Quick switcher and command palette',
  close: 'Close',
  cmdListAria: 'Quick switcher and commands',
  openNote: 'Open note',
  cmd: {
    focus: '> Toggle Focus Mode',
    focusQ: '> focus mode f11',
    source: '> Switch Preview / Plain .md',
    sourceQ: '> plain markdown source ctrl e',
    sourceKey: 'Ctrl+E',
    diagrams: '> Open Diagrams (.ink.svg)',
    diagramsQ: '> diagrams ink svg control energy',
    visual: 'Visual module',
    rank: '> Jump to Pairwise Ranking & Tools Lab',
    rankQ: '> pairwise ranking tier board tools lab',
    below: 'Below',
  },
  sideAria: 'Workspace sidebar',
  sbAria: 'Sidebar view',
  sb: ['Files', 'Tags', 'Links'],
  filterPh: 'Filter notes...',
  filterAria: 'Filter notes in folder',
  groups: { weekly: 'Personal', study: 'Study', writing: 'Writing', dev: 'Software', energy: 'Energy', pid: 'Engineering', econ: 'Economics', daily: 'Daily' },
  notes: {
    weekly: { file: 'Weekly-Plan.md', path: 'Personal / Weekly-Plan.md', search: 'weekly plan budget lecture milestones', q: 'weekly plan budget personal' },
    study: { file: 'Thermodynamics-L04.md', path: 'Study / Thermodynamics-L04.md', search: 'study thermodynamics carnot lecture ink exam', q: 'study thermodynamics lecture carnot ink' },
    writing: { file: 'Book-Outline.md', path: 'Writing / Book-Outline.md', search: 'writing book outline chapters draft launch', q: 'writing book outline chapters draft' },
    dev: { file: 'API-Architecture.md', path: 'Dev / API-Architecture.md', search: 'software dev api architecture rfc runbook', q: 'dev software api architecture rfc' },
    energy: { file: 'Microgrid-PV.md', path: 'Energy / Microgrid-PV.md', search: 'microgrid pv solar battery bess energy', q: 'microgrid pv energy solar' },
    pid: { file: 'PID-Tuning.md', path: 'Engineering / PID-Tuning.md', search: 'pid tuning control mechanical beam actuator', q: 'pid tuning control beam' },
    econ: { file: 'Unit-Economics.md', path: 'Economics / Unit-Economics.md', search: 'unit economics break even cost margin revenue', q: 'unit economics break even' },
    daily: { file: '2026-12-17.md', path: 'Daily / 2026-12-17.md', search: 'daily time log journal focus session', q: '' },
  },
  sideEmpty: 'No matching notes.',
  tagsSimple: 'Tags',
  tagsExpert: 'Tag tree',
  tagHint: 'Tap a tag to filter matching notes.',
  linked: 'Linked mentions ({n})',
  unlinkedSimple: 'Named but not linked yet',
  unlinkedExpert: 'Unlinked mentions',
  mention: 'Unit economics',
  linkBtn: 'Link',
  promoted: 'Promoted to {link} inside {file}.',
  blHint: 'Promote unlinked mentions to [[wikilinks]] in one click.',
  fmt: { task: '+ Task', callout: 'Callout', maths: 'Maths', link: 'Link' },
  modeAria: 'Note view mode',
  preview: 'Preview',
  plainSimple: 'Plain text',
  plainExpert: 'Plain .md',
  pill: { done: 'Done', today: 'Today', added: 'Added', draft: 'Draft' },
  stTitle: 'Click to cycle 4 task tokens: [ ] [/] [x] [-]',
  states: ['Open', 'In progress', 'Done', 'Dropped'],
  weekly: {
    title: 'Weekly Plan (Product & Study)',
    bodyHtml: 'Keep milestones, budgets, and diagrams in plain files. Review {mention} or open {dispatch}.',
    tipH: 'Tip',
    tipHtml: 'Check off any box or cycle task states below. Only those characters change in the <code>.md</code> file.',
    tasks: ['Outline Q1 project milestones', 'Review weekly budget with team', 'Prepare Friday lecture notes', 'Draft supplier capacity table'],
    srcH: '# Weekly Plan - Product & Study',
    srcLine: 'Keep milestones, budgets, and diagrams in plain files.',
    srcReviewHtml: 'Review {mention} or [[Microgrid-Dispatch.ink.svg]].',
  },
  study: {
    title: 'Thermodynamics — Lecture 04',
    bodyHtml: 'Lecture summary beside {sketch} and homework actions linked from {weekly}.',
    sketch: 'Lecture-Sketch.ink.svg',
    calloutH: 'Exam note',
    callout: 'Carnot efficiency depends solely on absolute reservoir temperatures.',
    eqAria: 'Carnot efficiency formula',
    eqHtml: '&eta;<sub>Carnot</sub> = 1 &minus; T<sub>C</sub> / T<sub>H</sub> = 1 &minus; 293 / 566 = 48.2%',
    head: ['Stage', 'Process', 'Note'],
    rows: [['1 → 2', 'Isothermal expansion', 'Heat Q_H absorbed at T_H'], ['3 → 4', 'Isothermal compression', 'Heat Q_C rejected at T_C']],
    srcH: '# Thermodynamics - Lecture 04',
    sketchLbl: 'Sketch:',
    task: 'Derive entropy balance for Problem Set 3',
  },
  writing: {
    title: 'Book Outline & Editorial Notes',
    bodyHtml: 'Long-form draft structured with headings for Mind map view and linked to {weekly}.',
    calloutH: 'Focus tip',
    callout: 'Press Focus above to collapse sidebars and write without distractions.',
    head: ['Chapter', 'Status', 'Words'],
    chapters: [['Ch. 1', 'Plain Files', '2,480'], ['Ch. 2', 'Calm Planning', '1,640']],
    task: 'Review opening paragraphs with editor',
  },
  dev: {
    title: 'API & Local Sync Architecture',
    bodyHtml: 'System specification linked with {board}. Every folder stays plain text on disk.',
    board: 'System-Architecture board',
    calloutH: 'ADR-0006',
    callout: 'Frontend and Rust core meet solely at the generated contract interface.',
    eqAria: 'Atomic write flow',
    eq: 'write(.tmp) → flush + fsync() → atomic rename() → index update',
    body2: 'Zero network calls in core; optional WebDAV sync uses HTTP preconditions to keep conflict copies safe.',
    boardLbl: 'Board:',
    boardLink: 'System-Architecture',
    task: 'Verify atomic rename under process kill',
  },
  energy: {
    title: 'Microgrid PV & BESS Sizing',
    bodyHtml: 'Evaluate battery peak shaving against {dispatch} and cost targets in {econ}.',
    calloutH: 'Commissioning note',
    callout: 'Inverter efficiency curve measured at 400 V AC three-phase bus.',
    eqAria: 'Microgrid power balance',
    head: ['Asset', 'Rating', 'Note'],
    rows: [['PV Array', '120 kWp', 'Peak 108 kW at 12:30'], ['BESS Bank', '240 kWh / 80 kW', 'Caps grid peak at 62 kW']],
    dispatchLbl: 'Dispatch schematic:',
  },
  pid: {
    title: 'PID Tuning & Beam Bench',
    bodyHtml: 'Closed-loop parameters for {loop}. Structural frame checks link to {beam}.',
    calloutH: 'Safety limit',
    callout: 'Verify encoder zero before running the step-response test.',
    eqAria: 'PID control law',
    task: 'Run step-response test at ζ = 0.70',
    taskSrc: 'Run step-response test at zeta = 0.70',
    loopLbl: 'Control loop:',
    beamLbl: 'Beam check:',
  },
  econ: {
    title: 'Unit Economics & Break-Even',
    bodyHtml: 'Quarterly model plotted in {be}; assembly throughput tracked in {vsm}.',
    calloutH: 'Sensitivity',
    callout: 'Reducing variable unit cost by 15% lowers break-even volume from 800 to 661 units.',
    eqAria: 'Break-even quantity formula',
    eqHtml: 'Q<sub>BE</sub> = F / (P &minus; V) = 40,000 / (120 &minus; 70) = 800 units',
    head: ['Scenario', 'Var. Cost', 'Break-Even Q'],
    rows: [['Baseline', '€70 / u', '800 units (€96k)'], ['Kaizen (−15% V)', '€59.5 / u', '661 units (€79.3k)']],
    chartLbl: 'Chart:',
    katex: '$$Q_{BE} = \\frac{F}{P - V} = 800\\text{ units}$$',
    lines: ['- Baseline: V = 70 EUR/u -> 800 units', '- Improved: V = 59.5 EUR/u -> 661 units'],
  },
  daily: {
    title: 'Daily note: 2026-12-17',
    bodyHtml: 'Focus sessions append directly under <code>## Time log</code> as plain Markdown lines.',
    log: [['08:40-09:25', 'Weekly-Plan: Q1 milestones'], ['09:35-10:15', 'Microgrid-PV: Dispatch curve check']],
  },
  count: '{done} of {total} tasks done',
  footSimple: 'Saved as an ordinary file',
  footExpert: 'Minimal byte-preserving edits',
  plan: {
    todaySimple: 'Today',
    todayExpert: 'Today · day queue',
    hintSimple: 'Tasks from all your notes. Click one to work on it, or use the arrows to change the order.',
    hintExpert: 'Collected from your notes. Click to focus or reorder.',
    recurs: 'weekly',
    done: 'done',
    up: 'Move up',
    down: 'Move down',
    presetAria: 'Timer preset',
    stopwatch: 'Stopwatch',
    pomodoro: 'Pomodoro',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    log: 'Log session',
    logLine: 'Note: {task}',
    quest: 'Quest: Deep work · {h} / 5.0 h',
    heatAria: '7-day focus activity',
    days: [['M', 'Mon'], ['T', 'Tue'], ['W', 'Wed'], ['T', 'Thu'], ['F', 'Fri'], ['S', 'Sat'], ['S', 'Sun']],
    today: 'Thu (today)',
    heat: '{d}: {m}m logged · no streaks',
  },
  vis: {
    aria: 'Visual tool selector',
    drawingsSimple: 'Drawings',
    drawingsExpert: 'Diagrams .ink.svg',
    mindmap: 'Mind map',
    pinSimple: 'Pinboard',
    canvasExpert: 'Canvas board',
    whiteboard: 'Whiteboard',
    modsPill: 'Optional modules · off by default',
    mmAria: 'Select source note for mind map',
    maps: [
      { root: 'Weekly Plan', b: ['Q1 Milestones', 'Budget Review', 'Lecture & Energy'], info: 'Weekly-Plan.md (H1): root heading with 3 sections; exportable to OPML.' },
      { root: 'Microgrid PV', b: ['PV Array 120 kWp', 'BESS 240 kWh', 'Load & Grid Cap'], info: 'Microgrid-PV.md (H1): sizing assumptions synced with dispatch diagram.' },
      { root: 'PID Tuning', b: ['Plant Model', 'Controller Gains', 'Bench Tests'], info: 'PID-Tuning.md (H1): root heading with 3 sections from actuator lab.' },
    ],
    foldOn: 'Expand branches',
    foldOff: 'Collapse branches',
    nodes: [
      '## Milestones: 3 tasks tracked from Personal/Weekly-Plan.md',
      '## Budget Review: linked to Economics/Unit-Economics.md (€96k BE)',
      '## Energy Check: embedded Microgrid-Dispatch.ink.svg (108 kW PV)',
    ],
    mmInitial: 'Weekly-Plan.md (H1): root heading with 3 sections. Click any node or switch note.',
    mmFoot: ['Mind map generated live from headings in your note', 'OPML import & export'],
    cvAria: 'Filter canvas cards',
    filters: ['All cards', 'Notes', 'Diagrams', 'Economics'],
    cards: [
      { name: 'Weekly-Plan.md', meta: '3 tasks · 2 links', info: 'Weekly-Plan.md: connects milestones, lecture notes, and unit economics.' },
      { name: 'Microgrid.ink.svg', meta: 'PV 108 kW · cap 62 kW', info: 'Microgrid-Dispatch.ink.svg: 120 kWp PV + 240 kWh BESS peak shaving.' },
      { name: 'Beam-SFD-BMD.ink.svg', meta: 'Mmax = 54 → 90 kN·m', info: 'Beam-SFD-BMD.ink.svg: simply supported span L = 6 m bending moment.' },
      { name: 'Market-BreakEven.ink', meta: 'Q_BE = 800 → 661 u', info: 'Market-BreakEven.ink.svg: CVP break-even at Q = 800 units (€96k).' },
    ],
    cvFoot: ['Workspace.canvas (plain JSON Canvas 1.0 file)', 'Filter by type or click any card'],
    stroke: 'Stroke palette:',
    wbAria: 'Whiteboard stroke colour',
    colors: ['Ocean', 'Amber', 'Green'],
    wbSay: 'Updated stroke colour ({c}) on Architecture board scene.',
    boxes: [['Notes Folder', '.md · .ink.svg'], ['Rust Index (FTS5)', 'Atomic saves · search'], ['Optional Modules', 'Loaded on toggle']],
    wbOut: 'Offline whiteboard island saving bundled-font vector scenes beside your notes.',
    board: 'System-Architecture board',
    wbFoot: '{board}: offline vector scene with note links',
    wbFoot2: 'Zero network requests',
  },
  capSimple: 'A clickable preview. Pictures of the real app replace it before launch.',
  capExpertHtml: 'Interactive preview. Try <kbd>Ctrl</kbd> <kbd>P</kbd> Commands, Focus, domain diagrams, tags, or the focus timer. Real captures replace this before launch.',
};

export const workspace: Dict<WorkspaceText> = { en, de, it, sq, zh, fr: workspace_fr, es: workspace_es, pt: workspace_pt, pl: workspace_pl, cs: workspace_cs, tr: workspace_tr, ja: workspace_ja, ru: workspace_ru, uk: workspace_uk, sr: workspace_sr, hr: workspace_hr, bs: workspace_bs, gsw: workspace_gsw, 'bar-it': workspace_barit };
