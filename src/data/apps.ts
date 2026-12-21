// Switching guides, one per app. Shown only when gates.appNames is on (owner decision O-38): until then
// /migrate shows the two neutral paths and no /guides/coming-from/<app> page is built.
// Each guide must be checked against the release it links to before the gate opens (BRIEF.md §3).

export type AppGuide = { slug: string; name: string; summary: string; steps: string[]; keeps: string };

export const apps: AppGuide[] = [
  {
    slug: 'obsidian', name: 'Obsidian',
    summary: 'Open your vault folder as it is.',
    steps: ['On the Welcome screen, pick your vault folder.', 'That is all: nothing is converted or copied.'],
    keeps: 'Your <code>.obsidian/</code> folder stays untouched. Links, embeds, callouts, highlights, <code>%%comments%%</code>, <code>📅</code> tasks and <code>.canvas</code> files work as they are.',
  },
  {
    slug: 'logseq', name: 'Logseq',
    summary: 'Open a file-based graph directly.',
    steps: ['Open the graph folder (the one with <code>pages/</code>, <code>journals/</code> and <code>assets/</code>).', "In Octapse's settings, set daily notes to the <code>journals</code> folder and the <code>YYYY_MM_DD</code> file name.", 'A database graph: export it to Markdown first, then open the export.'],
    keeps: '<code>key::</code> properties and <code>((block refs))</code> stay in the files as plain text.',
  },
  {
    slug: 'joplin', name: 'Joplin',
    summary: 'Export as Markdown, then open the folder.',
    steps: ['In Joplin, export everything as “Markdown + Front Matter” into an empty folder.', 'Open that folder in Octapse.'],
    keeps: 'Notebooks become folders, and links into <code>_resources</code> keep working.',
  },
  {
    slug: 'upnote', name: 'UpNote',
    summary: 'Export as Markdown, then open the folder.',
    steps: ['In UpNote, export your notes as Markdown into an empty folder.', 'Open that folder in Octapse.'],
    keeps: 'Notebooks become folders, and attachments load from <code>Files/</code>.',
  },
  {
    slug: 'bear', name: 'Bear',
    summary: 'Export notes as Markdown with attachments.',
    steps: ['In Bear, choose File › Export Notes › Markdown, with attachments, into an empty folder.', 'Open that folder in Octapse.'],
    keeps: 'Inline <code>#tags</code> fill the tag tree. Notes with files open as folders.',
  },
  {
    slug: 'apple-notes', name: 'Apple Notes',
    summary: 'Export as Markdown, or paste.',
    steps: ['On macOS 26 or iOS 26 and later, export notes as Markdown and open the folder.', 'On earlier versions, copy a note and paste it into Octapse: the paste turns it into Markdown.'],
    keeps: 'Each note becomes one <code>.md</code> file.',
  },
];

export const trademarkNotice = 'Each named product is a trademark of its owner. Octapse is not affiliated with any of them.';
