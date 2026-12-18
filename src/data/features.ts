// The four feature tabs on /features (FeatureTabs.astro). Text follows the copy deck (BRIEF.md §6).
// Each tab has two voices, picked by the header's Simple/Expert switch:
//   simple: plain words for anyone (no file formats, shortcuts or module names), three or four lines;
//   headline/intro/bullets/more: the full technical list for Expert mode.
// Fields are HTML strings: keep them short (DESIGN_SYSTEM.md §8).
// gate: the line shows only when that gate in src/config/site.ts is on (simple lines carry the same gates).
// named: replaces html when gates.appNames is on (text that names another app).

import type { gates } from '../config/site';

export type Line = { html: string; named?: string; gate?: keyof typeof gates; tag?: string; beta?: boolean };
export type Feature = {
  id: 'notes' | 'tasks' | 'visual' | 'local';
  label: string;
  simple: { headline: string; intro: string; bullets: Line[] }; // Simple mode
  headline: string; // Expert mode from here on
  intro: string;
  bullets: Line[];
  more: Line[];
};

export const features: Feature[] = [
  {
    id: 'notes',
    label: 'Notes & links',
    simple: {
      headline: 'Write notes the way you think.',
      intro: 'Type freely, add headings and checklists, and link one note to another. Each note is saved as an ordinary text file in a folder you choose.',
      bullets: [
        { html: 'Open a folder of notes you already have; Octapse leaves every file as it was.' },
        { html: 'Find any note as you type, and rename a note without breaking the links to it.' },
        { html: 'Tables, maths formulas and code stay tidy while you write.' },
        { html: 'A calm focus view hides everything except the note in front of you.' },
      ],
    },
    headline: 'A fast Markdown editor that respects your files.',
    intro: 'Write in live preview or raw Markdown with <code>[[wikilinks]]</code>, <code>![[embeds]]</code> and backlinks built in. Split panes, jump by keyboard, or switch to a read-only Reading View.',
    bullets: [
      {
        html: 'Opens existing Markdown folders without touching a file; callouts, <code>==highlights==</code>, <code>%%comments%%</code> and <code>📅</code> dates.',
        named: 'Opens existing Markdown folders without touching a file, including Obsidian vaults, leaving <code>.obsidian/</code> alone; callouts, <code>==highlights==</code>, <code>%%comments%%</code> and <code>📅</code> dates.',
      },
      { html: 'Search as you type across the whole folder, unlinked mentions to promote, rename with minimal link updates, and a previewed search and replace across the folder.' },
      { html: 'Table grids, footnotes, a copy bar on code blocks, smart paste from web pages, and KaTeX maths with its own toolbar.' },
      { html: '<kbd>Ctrl</kbd> <kbd>J</kbd> hint mode, focus mode, and pop-out windows on the desktop.' },
    ],
    more: [
      { html: 'YAML front matter kept exactly as written.' },
      { html: 'Search that ignores accents and folds German spellings.' },
      { html: 'Rename a note and every link to it updates, with one undo for the whole change.' },
      { html: 'Single <code>.md</code> files opened straight from the file manager.' },
    ],
  },
  {
    id: 'tasks',
    label: 'Tasks & planner',
    simple: {
      headline: 'Your to-do list lives inside your notes.',
      intro: 'Tick a box in any note and Octapse gathers it into one list. No separate to-do app, no red counters, no nagging.',
      bullets: [
        { html: 'Give a task a due date, and it shows up on that day.' },
        { html: 'Put today’s tasks in the order you want, with a timer when you need to focus.', gate: 'releaseFeatures', tag: 'Optional' },
        { html: 'A board with columns such as to do, doing and done, if you like to see work move.', gate: 'releaseFeatures', tag: 'Optional' },
        { html: 'A short weekly look back at what you finished.', gate: 'releaseFeatures', tag: 'Optional' },
      ],
    },
    headline: 'Simple planning without streaks, badges, or rigid time blocks.',
    intro: 'Octapse reads tasks straight from your notes and shows them where you work. No red overdue counters, no nagging prompts, no separate task database.',
    bullets: [
      { html: 'Tasks <code>[ ]</code> <code>[/]</code> <code>[x]</code> <code>[-]</code> with <code>@due(…)</code>, <code>📅</code>, <code>@pri(…)</code>, <code>@est(…)</code> and a date and time picker.' },
      { html: 'A hand-ordered day queue and a focus view with a stopwatch or an opt-in Pomodoro timer.', gate: 'releaseFeatures', tag: 'Planner module' },
      { html: 'Plain <code>## Time log</code> lines in the daily note, weekly quest targets, a weekly review note and an 84-day activity heatmap.', gate: 'releaseFeatures', tag: 'Planner module' },
      { html: 'Kanban, Eisenhower and Today: three separate modules, each paged from the index.', gate: 'releaseFeatures', tag: 'Optional modules' },
    ],
    more: [
      { html: 'Repeating tasks, on a fixed schedule or counted from when you finish.', gate: 'releaseFeatures' },
      { html: 'Pomodoro lengths of 25/5, 50/10 or 90/20, shown as a slim bar or a ring.', gate: 'releaseFeatures', tag: 'Planner module' },
      { html: 'Kanban columns come from <code>#status/</code> tags, with a simple count of work in progress.', gate: 'releaseFeatures', tag: 'Kanban module' },
    ],
  },
  {
    id: 'visual',
    label: 'Visual thinking',
    simple: {
      headline: 'Sketch, draw and map ideas next to your notes.',
      intro: 'Switch on a drawing tool only when a project needs one. Drawings are saved as normal files that other programs can open too.',
      bullets: [
        { html: 'Handwrite and draw with a pen on a tablet; the hand resting on the screen is ignored.', gate: 'releaseFeatures', tag: 'Optional' },
        { html: 'A whiteboard for quick diagrams, and boards for arranging ideas like cards on a table.', gate: 'releaseFeatures', tag: 'Optional' },
        { html: 'See a note’s headings as a mind map, and see how your notes link to each other.', gate: 'releaseFeatures', tag: 'Optional' },
      ],
    },
    headline: 'Sketch, map and diagram, stored beside your notes.',
    intro: 'Switch on only the visual tool you want for study, research or architecture. Every board or drawing saves as plain text, JSON or standard SVG.',
    bullets: [
      { html: 'A pressure-sensitive <code>.ink.svg</code> canvas with palm rejection, eraser, lasso and note embeds, readable in any browser.', gate: 'releaseFeatures', tag: 'Ink module' },
      {
        html: 'Whiteboards in an offline island with bundled fonts and links to your notes.',
        named: 'Whiteboards compatible with Excalidraw, in an offline island with bundled fonts and links to your notes.',
        gate: 'releaseFeatures', tag: 'Whiteboard module',
      },
      {
        html: '<code>.canvas</code> boards with Markdown cards, and mind maps drawn live from a note, with OPML import and export.',
        named: '<code>.canvas</code> boards (JSON Canvas) with Markdown cards, and mind maps drawn live from a note, with OPML and FreeMind import and export.',
        gate: 'releaseFeatures', tag: 'Canvas and Mind map modules',
      },
      { html: 'A local graph one or two links deep, and a graph of the whole folder, laid out on a background thread.', gate: 'releaseFeatures', tag: 'Graph module' },
    ],
    more: [
      { html: 'Each visual module starts switched off and loads nothing until you turn it on.' },
    ],
  },
  {
    id: 'local',
    label: 'Offline & privacy',
    simple: {
      headline: 'Your notes stay on your device.',
      intro: 'No account, no sign-up and no tracking. Octapse works without internet from the very first start.',
      bullets: [
        { html: 'If the app closes in the middle of saving, your note is not damaged.' },
        { html: 'Deleted notes go to a bin folder first, and big changes can be undone.' },
        { html: 'Photos you add have their location removed.' },
        { html: 'Turn a note into a neat PDF.', gate: 'releaseFeatures', beta: true },
        { html: 'Keep your devices in step through your own server, if you want to.', gate: 'syncBeta', beta: true },
      ],
    },
    headline: 'No account, crash-safe saves, optional sync.',
    intro: 'Everything works offline from the first start. Network features stay off until you point an optional module at your own server.',
    bullets: [
      { html: 'Every save writes a temporary file and renames it, tested against a process killed mid-save. Deleted notes go to <code>.trash/</code>; snapshots before bulk changes, with undo.' },
      { html: 'Restore with a preview of every change, and location data removed from photos you add.' },
      {
        html: 'Sync over WebDAV and HTTPS to your own server: conflict copies instead of silent overwrites, passwords in the system keyring.',
        named: 'Sync over WebDAV and HTTPS to your own server, such as Nextcloud: conflict copies instead of silent overwrites, passwords in the system keyring.',
        gate: 'syncBeta', tag: 'Sync module', beta: true,
      },
      { html: 'Typst preview, and export to Markdown or to a PDF made with Typst.', gate: 'releaseFeatures', tag: 'Typst and export', beta: true },
    ],
    more: [
      { html: 'Scheduled <code>.zip</code> backups.', gate: 'releaseFeatures', tag: 'Backup module' },
      { html: 'Quick capture on Android in one step.', gate: 'releaseFeatures' },
    ],
  },
];
