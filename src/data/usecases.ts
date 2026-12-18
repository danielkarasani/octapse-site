// 9 dedicated Areas of Application for AreasShowcase (/).
// Retains every engineering workflow inside the dedicated "Engineering" tab alongside broad everyday,
// academic, literary, artistic, musical, media, business, and software disciplines.
// Zero banned words, zero exclamation marks, zero third-party names, and "folder" instead of "vault".

export type AreaId =
  | 'everyday'
  | 'education'
  | 'literature'
  | 'design'
  | 'music'
  | 'creative'
  | 'business'
  | 'software'
  | 'engineering';

export type ApplicationArea = {
  id: AreaId;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  simpleDesc: string;
  expertNote: string;
  examples: { title: string; desc: string; file: string }[];
  demoLinks: { label: string; href: string }[];
};

export const areas: ApplicationArea[] = [
  {
    id: 'everyday',
    tabLabel: 'Everyday',
    eyebrow: 'Personal life & calm planning',
    headline: 'Keep shopping lists, trip plans, recipes, and daily notes in one quiet folder.',
    simpleDesc: 'Write normal lists, tick things off as you go, and keep photos and recipes offline on your own phone and computer without accounts or ads.',
    expertNote: 'Core Markdown tasks (- [ ] / @due), daily note ## Time log appends, optional Day Queue, and automatic EXIF location stripping on photos.',
    examples: [
      { title: 'Weekly groceries & errands', desc: 'Tick items off on your phone; completed lines stay neat in plain text.', file: 'Weekly-Plan.md' },
      { title: 'Trips & packing lists', desc: 'Store train times, maps, and offline photos in one travel folder.', file: 'Dolomites-Hike.md' },
      { title: 'Recipes & home notes', desc: 'Link favorite recipes, measurements, and renovation reminders.', file: 'Recipes.md' },
    ],
    demoLinks: [{ label: 'Try Everyday notes in demo', href: '/demo#prod' }],
  },
  {
    id: 'education',
    tabLabel: 'Education',
    eyebrow: 'Schools, universities & teaching',
    headline: 'Pair lecture notes, reading summaries, and tablet handwriting beside one another.',
    simpleDesc: 'Ideal for students and teachers: keep every class in its own folder, sketch explanations with a stylus, and prepare clean handouts offline.',
    expertNote: 'Lazy KaTeX math rendering, native Typst .typ previews (Beta), pressure-sensitive .ink.svg notebooks, and planned FSRS-6 flashcards.',
    examples: [
      { title: 'Class & seminar notes', desc: 'Combine typed outlines with hand-drawn diagrams on a tablet.', file: 'Lecture-Notes.md' },
      { title: 'Lesson plans & syllabi', desc: 'Organize term topics, assignment dates, and printable briefs.', file: 'Course-Plan.md' },
      { title: 'Exam revision', desc: 'Collect key formulas, checklists, and quiet study sessions.', file: 'Exam-Prep.md' },
    ],
    demoLinks: [{ label: 'Try Study notes in demo', href: '/demo#study' }],
  },
  {
    id: 'literature',
    tabLabel: 'Literature',
    eyebrow: 'Books, essays & humanities',
    headline: 'Read deeply, save quotes, connect themes, and write long drafts without clutter.',
    simpleDesc: 'Built for literature scholars, writers, and readers: keep chapters, page quotes, and character connections linked together in durable plain text.',
    expertNote: 'Bidirectional [[wikilinks]], unlinked-mention promotion, footnotes, GFM tables, Focus mode, and heading-backed Mind Map outlines.',
    examples: [
      { title: 'Book & paper notes', desc: 'Save exact quotations, page numbers, and reflections side by side.', file: 'Reading-Log.md' },
      { title: 'Essays & manuscripts', desc: 'Hide sidebars in Focus mode to concentrate on a single chapter.', file: 'Book-Outline.md' },
      { title: 'Themes & bibliographies', desc: 'Link authors, motifs, and sources so ideas stay easy to trace.', file: 'Literature-Map.canvas' },
    ],
    demoLinks: [
      { label: 'Open Writing outline', href: '/demo#writing' },
      { label: 'Try Mind map view', href: '/demo#mindmap' },
    ],
  },
  {
    id: 'design',
    tabLabel: 'Design & Art',
    eyebrow: 'Visual thinkers, studios & makers',
    headline: 'Pin references, sketch layouts with a pen, and keep project briefs beside your art.',
    simpleDesc: 'Arrange images, color notes, and rough sketches on open visual boards while keeping client feedback and print specs neatly written down.',
    expertNote: 'Endless .ink.svg stylus canvas (palm rejection, lasso, eraser), .canvas 1.0 boards, offline Whiteboard island, and local photo deduplication.',
    examples: [
      { title: 'Visual moodboards', desc: 'Place sketches, notes, and reference frames together on one board.', file: 'Moodboard.canvas' },
      { title: 'Quick pen thumbnails', desc: 'Draft compositions or logos in open SVG files viewable anywhere.', file: 'Thumbnails.ink.svg' },
      { title: 'Exhibition & studio log', desc: 'Track material costs, framing dimensions, and gallery deadlines.', file: 'Studio-Brief.md' },
    ],
    demoLinks: [
      { label: 'Explore visual boards', href: '/demo#writing' },
      { label: 'Try Whiteboard & ink', href: '/demo#dev' },
    ],
  },
  {
    id: 'music',
    tabLabel: 'Music',
    eyebrow: 'Practice logs, lyrics & songwriting',
    headline: 'Store lyrics, chord sheets, setlists, and calm practice logs offline.',
    simpleDesc: 'Write verses cleanly, annotate tempo or keys in the margin, sketch song structures, and keep rehearsal notes ready on your phone or tablet.',
    expertNote: 'Monospace alignment blocks for chord charts, calm Stopwatch & Pomodoro focus timer, ## Time log lines, and offline PDF export (Beta).',
    examples: [
      { title: 'Songwriting & chords', desc: 'Keep lyrics, verse order, and chord changes legible on stage.', file: 'Song-Draft.md' },
      { title: 'Practice routines', desc: 'Log pieces worked on and tempo goals without noisy streak counters.', file: 'Practice-Log.md' },
      { title: 'Setlists & gigs', desc: 'Order songs, gear checklists, and venue notes in one folder.', file: 'Setlist.md' },
    ],
    demoLinks: [{ label: 'Open Writing & Planner', href: '/demo#prod' }],
  },
  {
    id: 'creative',
    tabLabel: 'Creative & Media',
    eyebrow: 'Content planning, scripts & storytelling',
    headline: 'Plan scripts, photo shoots, editorial calendars, and social posts calmly.',
    simpleDesc: 'Move ideas from rough sparks to published pieces with simple status boards, shot lists, and captions that never disappear into a social platform.',
    expertNote: 'Tag-driven #status/ Kanban boards, calm WIP indicators, Eisenhower 2x2 priority matrix, and .canvas storyboards.',
    examples: [
      { title: 'Editorial calendar', desc: 'Track ideas from draft to scheduled across weekly checklists.', file: 'Content-Plan.md' },
      { title: 'Video & podcast scripts', desc: 'Link research notes, timestamps, and guest questions cleanly.', file: 'Episode-012.md' },
      { title: 'Shoot checklists', desc: 'Keep lighting diagrams, location notes, and caption drafts together.', file: 'Shot-List.md' },
    ],
    demoLinks: [{ label: 'Open Content & Kanban', href: '/demo#writing' }],
  },
  {
    id: 'business',
    tabLabel: 'Business & Careers',
    eyebrow: 'Work notes, finance & job planning',
    headline: 'Organize meetings, client memos, budgets, and career notes in files you keep.',
    simpleDesc: 'Keep meeting actions, quarterly assumptions, portfolio drafts, and interview prep in plain text you can back up and share with anyone.',
    expertNote: 'Cross-linked unit models, Market-BreakEven.ink.svg, Today cockpit, Kanban/Eisenhower task views, and optional WebDAV sync (planned Beta).',
    examples: [
      { title: 'Meetings & follow-ups', desc: 'Write actions inside any meeting note and review them in one queue.', file: 'Client-Notes.md' },
      { title: 'Economics & memos', desc: 'Keep budgets, assumptions, and clear decision summaries linked.', file: 'Unit-Economics.md' },
      { title: 'Careers & portfolios', desc: 'Maintain CV drafts, cover letters, and interview stories over time.', file: 'Career-Notes.md' },
    ],
    demoLinks: [{ label: 'Try Economics & Business', href: '/demo#econ' }],
  },
  {
    id: 'software',
    tabLabel: 'Software & CS',
    eyebrow: 'Developers, architects & researchers',
    headline: 'Keep RFCs, runbooks, architecture boards, and plain-text specs next to your work.',
    simpleDesc: 'Fast keyboard search, clean code blocks, and diagram boards living in ordinary files that work smoothly with Git and any editor.',
    expertNote: 'Native Rust SQLite FTS5 across 100,000 notes, Ctrl+J keyboard hints, atomic temp+rename saves, byte-preserving diffs, and local link graph.',
    examples: [
      { title: 'Architecture & RFCs', desc: 'Version technical decisions as readable Markdown beside diagrams.', file: 'API-Architecture.md' },
      { title: 'Ops runbooks', desc: 'Keep troubleshooting checklists fast and searchable completely offline.', file: 'Runbooks.md' },
      { title: 'Research papers', desc: 'Link benchmarks, algorithms, and system diagrams in one graph.', file: 'System-Board.excalidraw' },
    ],
    demoLinks: [{ label: 'Open Software & Whiteboard', href: '/demo#dev' }],
  },
  {
    id: 'engineering',
    tabLabel: 'Engineering',
    eyebrow: 'Energy, mechanical, industrial & control',
    headline: 'Unite sizing sheets, equations, structural checks, and open vector schematics.',
    simpleDesc: 'Built with full depth for engineers and engineering students: combine calculations, component tables, Kaizen notes, and clear diagrams readable decades later.',
    expertNote: 'Full Tier 1–3 engineering depth: KaTeX + Typst (Beta), .ink.svg vector diagrams, GFM load tables, Kanban/Eisenhower, local graph, and zero-rewrite diffs.',
    examples: [
      { title: 'Energy & microgrids', desc: 'Size solar PV arrays, battery dispatch, and daily load curves together.', file: 'Microgrid-Dispatch.ink.svg' },
      { title: 'Mechanical & structural', desc: 'Document beam shear/bending diagrams beside material checks.', file: 'Beam-SFD-BMD.ink.svg' },
      { title: 'Industrial & control ops', desc: 'Track assembly-line takt balance, VSM maps, and PID tuning loops.', file: 'PID-Loop.ink.svg' },
    ],
    demoLinks: [
      { label: 'Energy Dispatch', href: '/demo#energy' },
      { label: 'Beam SFD & BMD', href: '/demo#mech' },
      { label: 'Line Balance VSM', href: '/demo#ind' },
      { label: 'PID Control Loop', href: '/demo#ctrl' },
    ],
  },
];
