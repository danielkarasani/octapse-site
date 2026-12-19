// Example-folder downloads for the "Folder ideas" cards (FolderIdeas.astro, data in folders.ts).
// Each card's notes and sketches are real files in samples/<slug>/ at the repository root, written in the
// app's own formats: tasks `- [ ]`, `@due(…)`, `@pri(…)`, `@recur(…)`, board notes (`board:` in the
// frontmatter), `#status/<word>` columns, maths in `$…$`, sketches as `.ink.svg`. The build zips them
// (src/pages/samples/) and adds a generated "Start here.md". Attachments a card lists (.pdf, .m4a) are not
// shipped: they would be someone's real papers, so "Start here" invites people to add their own.
// Rules: the notes follow the site's wording rules too (no banned words, no "!", dates in early 2027,
// example numbers marked as examples); check-rules.mjs §4 reads every zipped file to enforce that.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { folderGroups, folders, type FolderIdea } from './folders';
import type { ZipEntry } from './zip';

// Two things worth trying in each folder, in plain words. `[[Note]]` links open in Octapse.
const tips: Record<string, string[]> = {
  'home-family': ['Tick an item in [[Shopping]]: it leaves the list of open tasks at once.', 'Add your own dates to [[School-Dates]]: write the day inside @due(…) after any line.'],
  'trip-to-lisbon': ['Open [[Day-by-Day]] on your phone: it works with no signal, on the plane too.', 'Draw on the route sketch at the end of [[Day-by-Day]] with a finger or a pen.'],
  recipes: ['Follow the link from [[Meal-Plan]] to [[Lasagne]], then look at the links back to it.', 'Untick something in [[Pantry]]: it joins the other open items in the task list.'],
  'health-fitness': ['Add a row to the table in [[Training-Log]] after your next walk or run.', 'Open [[Reminders]]: repeating tasks come back by themselves once ticked.'],
  money: ['Fill in your own numbers in [[Budget-2027]]: the table stays readable as plain text.', 'Look at [[Subscriptions]] before each renewal date.'],
  wedding: ['Open [[Board]] as a board: every wedding task is a card you can move from To do to Done.', 'Add a guest to [[Guests]] and give the reply a due date.'],
  semester: ['Copy [[Lecture-01]] for each new lecture.', 'Open [[Exams]] in the calendar view to see the weeks before each exam.'],
  thesis: ['Link a new reading note to [[Sources]] and see it in the backlinks.', 'Export [[Chapter-1]] to PDF when it is ready for your supervisor.'],
  'learning-spanish': ['Search for a word from [[Vocabulary]] and see every note that uses it.', 'Tick the daily task in [[Practice]]: it comes back tomorrow.'],
  'lesson-plans': ['Copy [[Class-7B]] for your other classes.', 'Open [[Prep-Monday]] on Sunday evening and tick things off on Monday morning.'],
  'job-search': ['Open [[Applications]] as a board: sent, interview and offer are columns.', 'Move a card to another column: only its status tag changes in the file.'],
  'small-shop': ['Open [[Orders]]: the gift bags are marked high priority.', 'Sketch your own window display next to the one in [[Orders]].'],
  clients: ['Open the Eisenhower matrix: tasks with a high priority and a close date land in "Do first".', 'Copy [[Client-Rossi]] for each new client.'],
  meetings: ['Write the next meeting as a new note named by its date, like [[2027-01-12]].', 'Every action in every meeting note shows in one task list, with no copying.'],
  novel: ['Switch on focus mode in [[Chapter-03]]: everything else fades away.', 'Click the link to Teo in [[Chapter-03]] to jump to his part of [[Characters]].'],
  songwriting: ['Put the demo recording next to [[Lyrics-Night-Train]] and link it from the note.', 'Print [[Setlist]] in large letters for the stage.'],
  'design-portfolio': ['Draw over the mood sketch in [[Poster-Series]] with a stylus.', 'Add each round of comments to [[Feedback]] with the date.'],
  'content-calendar': ['Open [[Ideas]] as a board: scripted and filmed are columns between To do and Done.', 'See the posting dates of [[Posting-Plan]] in the calendar.'],
  'lab-notebook': ['Start each day as a new note named by its date, like [[2027-02-03]].', 'The formula in [[Protocol]] shows as maths when the maths extra is on.'],
  'bridge-project': ['Open [[Review]] as a board to follow the design review.', 'The formulas in [[Loads]] show as maths; the Typst block renders when the Typst extra is on.'],
  'side-project': ['Put this folder in a git repository: each change to a note shows line by line.', 'Give each new bug in [[Bugs]] a priority: @pri(high), @pri(medium) or @pri(low).'],
};

const kept = (file: string) => file.endsWith('.md') || file.endsWith('.ink.svg');

function startHere(f: FolderIdea): string {
  const own = f.files.filter((file) => !kept(file));
  return [
    `# Start here: ${f.name}`,
    '',
    f.desc,
    '',
    'This is an example folder from the Octapse website. Every file in it is plain text that any editor can open.',
    '',
    '## Try this',
    ...tips[f.slug].map((t) => `- ${t}`),
    '',
    '## How to use it',
    '1. Unzip the download.',
    '2. In Octapse, open this folder, or move it into the folder you already use.',
    '3. Change, rename or delete anything. The notes are yours.',
    '',
    '## Good to know',
    '- The dates are examples set in early 2027. Change them to your own.',
    ...(own.length ? [`- Add your own files here too, such as ${own.join(' or ')}. Octapse keeps them next to the notes.`] : []),
    '- Boards, the calendar, sketching, maths and the Eisenhower matrix are optional extras. Switch on the ones you want in the settings.',
    '',
  ].join('\n');
}

// The files of one example folder, under `prefix` (its name, or "<group>/<name>" in the full set).
// Fails the build when a card lists a note or sketch that is missing, or the folder holds one no card lists.
export function sampleEntries(f: FolderIdea, prefix = f.name): ZipEntry[] {
  const dir = join(process.cwd(), 'samples', f.slug);
  const want = f.files.filter(kept).sort();
  const have = readdirSync(dir).sort();
  if (want.join('|') !== have.join('|')) throw new Error(`samples/${f.slug}: card lists [${want}], folder holds [${have}]`);
  if (!tips[f.slug]) throw new Error(`samples/${f.slug}: no tips in src/data/samples.ts`);
  return [
    { path: `${prefix}/Start here.md`, data: Buffer.from(startHere(f), 'utf8') },
    ...f.files.filter(kept).map((file) => ({ path: `${prefix}/${file}`, data: readFileSync(join(dir, file)) })),
  ];
}

// Every example in one download, one subfolder per group.
export const allEntries = (): ZipEntry[] =>
  folders.flatMap((f) => sampleEntries(f, `Octapse examples/${folderGroups.find((g) => g.id === f.group)!.label}/${f.name}`));
