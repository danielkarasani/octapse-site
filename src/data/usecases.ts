// Broad 4-category × 3-folder showcase shared by ProjectShowcase (/) and linked to /demo.
// Wording obeys BRIEF.md §4 and DESIGN_SYSTEM.md §8 (no banned words, no exclamation marks,
// no third-party app names, and "folder" instead of "vault").

export type UseCaseCategory = {
  id: 'everyday' | 'study' | 'work' | 'tech';
  tabLabel: string;
  intro: string;
};

export type UseCaseFolder = {
  id: string;
  category: UseCaseCategory['id'];
  title: string;
  desc: string;
  files: string[];
  tools: string;
  demoHash: string;
  icon: string; // SVG inner paths on a 24x24 grid
};

export const useCaseCategories: UseCaseCategory[] = [
  {
    id: 'everyday',
    tabLabel: 'Everyday & Personal',
    intro: 'Plans, trips, recipes, and personal reading kept calm and private on your own devices.',
  },
  {
    id: 'study',
    tabLabel: 'Study & Research',
    intro: 'Lecture notes, maths equations, tablet stylus sketches, thesis outlines, and study sprints.',
  },
  {
    id: 'work',
    tabLabel: 'Work & Writing',
    intro: 'Meeting notes, book chapters, project boards, and financial memos stored as durable text.',
  },
  {
    id: 'tech',
    tabLabel: 'Software & Engineering',
    intro: 'Architecture specs, runbooks, microgrid dispatch, beam loads, and control systems together.',
  },
];

export const useCaseFolders: UseCaseFolder[] = [
  // Everyday & Personal
  {
    id: 'daily-planning',
    category: 'everyday',
    title: 'Daily & Weekly Planning',
    desc: 'Keep weekly goals, shopping checklists, and daily time logs in ordinary text files.',
    files: ['Personal/Weekly-Plan.md', 'Daily/2026-12-18.md', 'Inbox.md'],
    tools: 'Core + Day planner',
    demoHash: '/demo#prod',
    icon: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 10h16"/>',
  },
  {
    id: 'travel-home',
    category: 'everyday',
    title: 'Travel & Home Projects',
    desc: 'Store route plans, renovation tasks, and packing lists with EXIF-cleaned photos offline.',
    files: ['Trips/Dolomites-Hike.md', 'Home-Renovation.md', 'Packing.md'],
    tools: 'Core + Photo privacy',
    demoHash: '/demo#lab-safe',
    icon: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/>',
  },
  {
    id: 'reading-wiki',
    category: 'everyday',
    title: 'Reading List & Personal Wiki',
    desc: 'Build a personal library of book notes, recipes, and linked ideas without lock-in.',
    files: ['Library/Book-Notes.md', 'Quotes.md', 'Recipes.md'],
    tools: 'Core wikilinks & tags',
    demoHash: '/demo#lab-quick',
    icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  },

  // Study & Research
  {
    id: 'lectures-ink',
    category: 'study',
    title: 'Lectures & Tablet Ink',
    desc: 'Combine typed equations with pressure-sensitive tablet ink sketches in open SVG files.',
    files: ['Study/Thermodynamics-L04.md', 'Lecture-Sketch.ink.svg'],
    tools: 'Core + Maths + Stylus ink',
    demoHash: '/demo#study',
    icon: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/>',
  },
  {
    id: 'thesis-review',
    category: 'study',
    title: 'Thesis & Literature Review',
    desc: 'Organise citations on spatial canvas boards and draft clean Typst briefs offline.',
    files: ['Thesis/Outline.md', 'Sources.md', 'Literature-Map.canvas'],
    tools: 'Canvas + Typst PDF (Beta)',
    demoHash: '/demo#lab-typst',
    icon: '<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="6" rx="1.5"/><path d="M6.5 11v2h11v-2"/>',
  },
  {
    id: 'exam-sprints',
    category: 'study',
    title: 'Exam Prep & Study Sprints',
    desc: 'Turn syllabus checklists into focused study sessions with quiet time logs and weekly goals.',
    files: ['Courses/Exam-Sprint.md', 'Formula-Sheet.md', 'Review-Log.md'],
    tools: 'Core + Focus timer',
    demoHash: '/demo#planner',
    icon: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 3h6"/>',
  },

  // Work & Writing
  {
    id: 'projects-meetings',
    category: 'work',
    title: 'Projects & Meeting Notes',
    desc: 'Track meeting actions across notes and move #status/ tasks on Kanban boards.',
    files: ['Work/Product-Launch.md', 'Meetings.md', 'Action-Board.md'],
    tools: 'Core tasks + Kanban',
    demoHash: '/demo#writing',
    icon: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
  },
  {
    id: 'longform-writing',
    category: 'work',
    title: 'Long-Form Writing & Outlines',
    desc: 'Outline articles or books in Mind Map view and switch on Focus mode to write calmly.',
    files: ['Writing/Book-Draft.md', 'Chapters.md', 'Story-Board.canvas'],
    tools: 'Focus mode + Mind maps',
    demoHash: '/demo#mindmap',
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  },
  {
    id: 'business-econ',
    category: 'work',
    title: 'Business & Economics',
    desc: 'Link quarterly unit models, client briefs, and break-even plots in plain files.',
    files: ['Finance/Unit-Economics.md', 'Client-Briefs.md', 'Market-BreakEven.ink.svg'],
    tools: 'Wikilinks + Ranking',
    demoHash: '/demo#econ',
    icon: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 4 2 5-6"/>',
  },

  // Software & Engineering
  {
    id: 'software-dev',
    category: 'tech',
    title: 'Software Docs & Architecture',
    desc: 'Keep RFCs, local runbooks, and architecture boards right inside your project folder.',
    files: ['Dev/API-Architecture.md', 'Runbooks.md', 'RFC-014.md'],
    tools: 'Plain .md + Whiteboard',
    demoHash: '/demo#dev',
    icon: '<path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m13 7-2 10"/>',
  },
  {
    id: 'energy-mech',
    category: 'tech',
    title: 'Energy & Mechanical Systems',
    desc: 'Size solar microgrids and beam loads alongside maths and vector schematics.',
    files: ['Energy/Microgrid-PV.md', 'Microgrid-Dispatch.ink.svg', 'Beam-SFD-BMD.ink.svg'],
    tools: 'Maths + Stylus ink',
    demoHash: '/demo#energy',
    icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  },
  {
    id: 'control-industrial',
    category: 'tech',
    title: 'Control & Industrial Ops',
    desc: 'Document PID tuning equations and assembly line bottlenecks in one folder.',
    files: ['Engineering/PID-Tuning.md', 'PID-Loop.ink.svg', 'Line-Balance-VSM.ink.svg'],
    tools: 'KaTeX + Kanban',
    demoHash: '/demo#ctrl',
    icon: '<path d="M3 12h4l3-6 4 12 3-6h4"/>',
  },
];
