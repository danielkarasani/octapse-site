// Strings of <AppToolsLab /> (the /demo#tools-lab tabs) in every language (src/i18n/index.ts). German, Italian,
// Albanian and Chinese sit in src/i18n/data/apptools.de.ts / .it.ts / .sq.ts / .zh.ts. The component builds the demo script's data-say / data-on / data-off
// specs from these fields, so scripts hold no words. {i}, {n}, {name}, {file} are filled in by the script or the
// component. Fields ending in Html are rendered with set:html. File names, Typst source markup and maths stay as
// they are in every language; prose inside an example document is translated.
import type { Dict } from '../index';
import { appTools as appToolsDe } from '../data/apptools.de';
import { appTools as appToolsIt } from '../data/apptools.it';
import { appTools as appToolsSq } from '../data/apptools.sq';
import { appTools as appToolsZh } from '../data/apptools.zh';
import { appTools as appTools_fr } from '../data/apptools.fr';
import { appTools as appTools_es } from '../data/apptools.es';
import { appTools as appTools_pt } from '../data/apptools.pt';
import { appTools as appTools_pl } from '../data/apptools.pl';
import { appTools as appTools_cs } from '../data/apptools.cs';
import { appTools as appTools_tr } from '../data/apptools.tr';
import { appTools as appTools_ja } from '../data/apptools.ja';
import { appTools as appTools_ru } from '../data/apptools.ru';
import { appTools as appTools_uk } from '../data/apptools.uk';
import { appTools as appTools_sr } from '../data/apptools.sr';
import { appTools as appTools_hr } from '../data/apptools.hr';
import { appTools as appTools_bs } from '../data/apptools.bs';
import { appTools as appTools_gsw } from '../data/apptools.gsw';
import { appTools as appTools_barit } from '../data/apptools.bar-it';

/** One Typst example: its file is `{name}.typ`; its source is `#set page(…)`, `= {title}`, then `body`. */
export type TypTemplate = { btn: string; name: string; body: string; title: string; sec: string; eq: string; note: string };

export type AppTools = {
  tabsAria: string;
  tabs: { rankS: string; rankE: string; typS: string; typE: string; pdfS: string; pdfE: string; opsS: string; opsE: string; safeS: string; safeE: string; quick: string };
  beta: string;
  planned: string;
  rank: {
    say: string;
    pairs: [string, string][];
    step0: string;
    stepTpl: string; // {i}, {n}
    stepDone: string;
    outDone: string;
    reset: string;
    same: string;
    intro: string;
    boardS: string;
    boardE: string;
    firstS: string;
    firstE: string;
    laterS: string;
    laterE: string;
    emptyA: string;
    emptyB: string;
  };
  typ: {
    sayHtml: string;
    groupAria: string;
    export: string;
    plain: string; // after the file name: "(plain text)"
    loaded: string; // {file}
    previewH: string;
    ready: string;
    exported: string; // {name}
    templates: TypTemplate[]; // order: Thesis, Energy (Expert), Beam (Expert), Book (Simple), Trip (Simple), Econ
  };
  pdf: { say: string; hint: string; pageH: string; lines: string[]; notesH: string; notesHead: string; notesLine: string };
  ops: {
    say: string;
    groupAria: string;
    ops: { btn: string; diff: string }[];
    diff0: string; // the diff shown before any click
    preview: string;
    apply: string;
    applied: string;
    undo: string;
    undone: string;
    filesH: string;
  };
  safe: {
    say: string;
    photoH: string;
    sw: string;
    on: string;
    off: string;
    backupsH: string;
    preview: string;
    list: string;
    diffReady: string;
    listInit: string;
    restore: string;
    restored: string;
    undo: string;
    undone: string;
    statusInit: string;
  };
  quick: {
    sayHtml: string;
    h: string;
    inputAria: string;
    capture: string;
    hints: { label: string; val: string }[];
    logHead: string;
    logLine: string;
    loneH: string;
    loneMsg: string;
    loneDone: string;
    loneDoneBtn: string;
    loneBtn: string;
    popMsg: string;
    popOn: string;
    popBtn: string;
    statusHtml: string;
  };
};

const en: AppTools = {
  tabsAria: 'Built-in workflow tools',
  tabs: { rankS: 'Choose what comes first', rankE: 'Pairwise ranking', typS: 'Tidy PDFs', typE: 'Typst PDF', pdfS: 'PDF highlights', pdfE: 'PDF reader', opsS: 'Rename safely', opsE: 'Rename & replace', safeS: 'Photo privacy & backups', safeE: 'EXIF & backups', quick: 'Quick capture' },
  beta: 'Beta',
  planned: 'After v0.1.0',
  rank: {
    say: 'Too much to do? Compare just two tasks at a time and pick the one that matters more. Octapse sorts them into a first group and a later group.',
    pairs: [['Draft thesis outline', 'Review Q1 budget'], ['Finish lecture notes', 'Balance S3 takt'], ['Size microgrid BESS', 'Verify API runbook']],
    step0: 'Pair 1 of 3: Pick higher priority',
    stepTpl: 'Pair {i}/{n}: Pick priority',
    stepDone: 'Ranking saved.',
    outDone: 'Ordered tiers saved in Ranking-Board.md.',
    reset: 'Reset',
    same: 'Same',
    intro: 'Compare two items at a time to build ordered tiers without complex scores.',
    boardS: 'Your sorted list',
    boardE: 'Live tier board (saved in ranking note)',
    firstS: 'First',
    firstE: 'Tier A',
    laterS: 'Later',
    laterE: 'Tier B',
    emptyA: 'Pick a pair to rank',
    emptyB: 'Lower priority items appear here',
  },
  typ: {
    sayHtml: 'You write plain text on the left; Octapse lays it out as a clean page on the right. Pick an example, then press <b>Export PDF</b>.',
    groupAria: 'Typst template',
    export: 'Export PDF',
    plain: '(plain text)',
    loaded: 'Loaded {file} preview.',
    previewH: 'Live Typst preview',
    ready: 'Offline New Computer Modern engine ready (zero cloud compile).',
    exported: 'Exported {name}.pdf offline.',
    templates: [
      { btn: 'Thesis chapter', name: 'Thesis-Chapter', body: 'Carnot limit: $\\eta = 1 - T_C / T_H$.', title: 'Entropy & Heat Engines', sec: '1. Reversible Cycle', eq: 'eta_Carnot = 1 - T_C / T_H = 48.2%', note: 'Cold reservoir 293 K, hot source 566 K in lab trial 04.' },
      { btn: 'Energy brief', name: 'Energy-Brief', body: 'BESS bank caps evening import at $P_"cap" = 62 "kW"$.', title: 'Microgrid Peak Shaving', sec: '1. Dispatch Balance', eq: 'P_bat(t) = P_PV(t) - P_load(t) · cap 62 kW', note: 'Peak grid draw drops 34.7% across evening hours.' },
      { btn: 'Beam sheet', name: 'Beam-Sheet', body: 'For $w = 12 "kN/m"$ over $6 "m"$, $M_"max" = 54 "kN" dot.c "m"$.', title: 'Simply Supported Span', sec: '1. Bending Check', eq: 'M_max = w L^2 / 8 = 54.0 kN·m', note: 'With point load +P = 24 kN at midspan, M_max reaches 90.0 kN·m.' },
      { btn: 'Book review', name: 'Book-Review', body: '_A quiet novel about duty and what it costs._', title: 'Book Club Notes', sec: 'Our March novel', eq: 'Rating: 4 of 5 · 245 pages', note: 'Worth reading slowly; the last chapter changes how the first one reads.' },
      { btn: 'Trip guide', name: 'Trip-Guide', body: '- Day 1: Alfama, tram 28, sunset at the viewpoint', title: 'Three Days in Lisbon', sec: 'Day 1 · Alfama', eq: 'Tram 28 · Castle · Sunset viewpoint', note: 'Print it, or keep the PDF on your phone for the trip.' },
      { btn: 'Econ memo', name: 'Econ-Memo', body: 'Fixed $F = 40"k"$, margin $P - V = 50 "/u"$.', title: 'Quarterly Break-Even', sec: '1. CVP Sensitivity', eq: 'Q_BE = 40,000 / (120 - 70) = 800 units', note: 'Cutting variable cost 15% reduces break-even to 661 units.' },
    ],
  },
  pdf: {
    say: 'Coming after the first version: click a sentence in a PDF to copy it into your notes, with a link back to its page.',
    hint: 'Planned post-v0.1.0 preview: click a passage to see how page-linked Markdown citations will work.',
    pageH: 'Inverter-Datasheet.pdf · Page 3 (click a passage to highlight)',
    lines: ['Peak MPPT efficiency reaches 96.4% at 400 V AC.', 'Thermal derating starts above 45 °C ambient.', 'Total harmonic distortion stays under 2.5% THD.'],
    notesH: 'Microgrid-PV.md · Sidecar highlights',
    notesHead: '## PDF Citations',
    notesLine: 'Base rating 120 kWp',
  },
  ops: {
    say: 'Renaming a note? Octapse updates every note that points to it, shows you the changes first, and keeps a copy so you can undo.',
    groupAria: 'Choose bulk operation',
    ops: [
      { btn: 'Rename: Unit-Economics → Q4-Economics', diff: 'Weekly-Plan.md:     Review [[Unit-Economics]] -> [[Q4-Economics]]\nMicrogrid-PV.md:    Target margin from [[Unit-Economics#CVP]] -> [[Q4-Economics#CVP]]\nWorkspace.canvas:   node -> Economics/Q4-Economics.md (pending snapshot)' },
      { btn: 'Replace: v0.9 → v1.0', diff: 'Weekly-Plan.md:     Release target v0.9 -> v1.0\nMicrogrid-PV.md:    Inverter spec v0.9 -> v1.0\nPID-Tuning.md:      Bench log v0.9 -> v1.0' },
    ],
    diff0: 'Weekly-Plan.md:     Review [[Unit-Economics]] -> [[Q4-Economics]]\nMicrogrid-PV.md:    Target margin from [[Unit-Economics#CVP]] -> [[Q4-Economics#CVP]]\nWorkspace.canvas:   node -> Economics/Q4-Economics.md',
    preview: 'Preview only: zero bytes changed until applied (snapshot saved before write).',
    apply: 'Apply with snapshot',
    applied: 'Applied cleanly across 3 files with one undo snapshot.',
    undo: 'Undo snapshot',
    undone: 'Reverted snapshot. All 3 files restored byte for byte.',
    filesH: '3 matching files (minimal link update preview)',
  },
  safe: {
    say: 'Photos from your phone can carry the place they were taken. Octapse can remove it when you add a photo, and it keeps backups you can restore.',
    photoH: 'Photo import privacy',
    sw: 'Strip GPS & camera details',
    on: 'site-panel-04.jpg: GPS 45.46N 9.19E & camera EXIF stripped before file write.',
    off: 'Warning: GPS 45.46N 9.19E & camera EXIF kept in file.',
    backupsH: 'Scheduled .zip backups',
    preview: 'Preview 2026-12-16.zip',
    list: 'Weekly-Plan.md (modified) · Thermodynamics-L04.md (modified) · PID-Tuning.md (unchanged)',
    diffReady: 'Diff ready: 2 files changed since 2026-12-16.',
    listInit: 'Click preview to inspect changes before restoring.',
    restore: 'Restore with undo',
    restored: 'Restored 2 files from 2026-12-16.zip (Undo snapshot ready).',
    undo: 'Undo',
    undone: 'Restore undone cleanly.',
    statusInit: 'Automatic .zip snapshots stay local inside your backup folder.',
  },
  quick: {
    sayHtml: 'Type a thought and press <b>Capture</b>: it lands in your inbox note in one step, from the computer or from the share menu on Android.',
    h: 'One-step quick capture (desktop and Android share)',
    inputAria: 'Quick capture note text',
    capture: 'Capture',
    hints: [
      { label: 'Personal task', val: 'Book train tickets @due(2026-12-20)' },
      { label: 'Study note', val: 'Thesis citation: Carnot 1824 Ch.2' },
      { label: 'Field log', val: 'Site reading: 61.8 kW @due(2026-12-18)' },
    ],
    logHead: '# Inbox.md',
    logLine: 'Quick capture ready',
    loneH: 'Single files and pop-out windows',
    loneMsg: 'Opened on its own: Draft.md',
    loneDone: 'Folder opened: Projects/Draft.md (tabs & search ready)',
    loneDoneBtn: 'Opened folder',
    loneBtn: 'Open notes folder',
    popMsg: 'Desktop multi-window editing',
    popOn: 'Pop-out window active: Editor-only pane (F11 / drops enabled)',
    popBtn: 'Pop-out note window',
    statusHtml: 'Open standalone <code>.md</code> files directly from your file manager or pop notes out beside code.',
  },
};

export const appTools: Dict<AppTools> = { en, de: appToolsDe, it: appToolsIt, sq: appToolsSq, zh: appToolsZh, fr: appTools_fr, es: appTools_es, pt: appTools_pt, pl: appTools_pl, cs: appTools_cs, tr: appTools_tr, ja: appTools_ja, ru: appTools_ru, uk: appTools_uk, sr: appTools_sr, hr: appTools_hr, bs: appTools_bs, gsw: appTools_gsw, 'bar-it': appTools_barit };
