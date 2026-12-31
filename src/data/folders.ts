// Example notes folders for the homepage "Folder ideas" band (<FolderIdeas />).
// Shows people from every walk of life what one Octapse folder could hold.
// Rules: plain English, card text at most 25 words, no third-party names, no banned words,
// no exclamation marks, only file kinds Octapse keeps (.md notes, .ink.svg sketches, attachments).
// `tool` names the optional Octapse feature the card leans on; it is shown in the fold-out "Technical details".
// Each card has a downloadable example folder: its notes and sketches live in samples/<slug>/ (see src/data/samples.ts).

export type FolderGroup = 'life' | 'study' | 'work' | 'creative' | 'technical';

export type FolderIdea = {
  group: FolderGroup;
  name: string; // the folder's name as a person might type it
  slug: string; // its example download: samples/<slug>/ in this repository, served as /samples/<slug>.zip
  who: string; // who would keep it, in a few words
  desc: string; // what it does for them, at most 25 words
  files: string[]; // three or four example files inside
  tool: string; // optional feature it leans on (shown in the fold-out)
};

export const folderGroups: { id: FolderGroup; label: string }[] = [
  { id: 'life', label: 'Home & life' },
  { id: 'study', label: 'Study & teaching' },
  { id: 'work', label: 'Work & business' },
  { id: 'creative', label: 'Creative' },
  { id: 'technical', label: 'Science & tech' },
];

export const folders: FolderIdea[] = [
  // Home & life
  { group: 'life', name: 'Home & Family', slug: 'home-family', who: 'Households', desc: 'Shared shopping list, chores, school dates, and the warranty notes you can never find.', files: ['Shopping.md', 'Chores.md', 'School-Dates.md', 'Boiler-Warranty.pdf'], tool: 'Tasks with @due dates' },
  { group: 'life', name: 'Trip to Lisbon', slug: 'trip-to-lisbon', who: 'Travellers', desc: 'Packing list, tickets, a day-by-day plan, and a sketch of the route, readable offline on the plane.', files: ['Packing.md', 'Day-by-Day.md', 'Tickets.pdf', 'Route.ink.svg'], tool: 'Offline attachments' },
  { group: 'life', name: 'Recipes', slug: 'recipes', who: 'Home cooks', desc: 'Favourite dishes linked to a weekly meal plan; unticked items gather in the task list.', files: ['Lasagne.md', 'Meal-Plan.md', 'Pantry.md'], tool: 'Links and backlinks' },
  { group: 'life', name: 'Health & Fitness', slug: 'health-fitness', who: 'Anyone', desc: 'Training log, doctor questions, and medication reminders that stay on your own device.', files: ['Training-Log.md', 'Doctor-Questions.md', 'Reminders.md'], tool: 'Daily notes' },
  { group: 'life', name: 'Money', slug: 'money', who: 'Anyone', desc: 'A monthly budget, subscriptions to cancel, and tax papers, private and offline.', files: ['Budget-2027.md', 'Subscriptions.md', 'Tax-Papers.md'], tool: 'Tables in plain text' },
  { group: 'life', name: 'Wedding', slug: 'wedding', who: 'Event planners', desc: 'Guest list, venue ideas, a seating sketch, and a to-do board from now to the big day.', files: ['Guests.md', 'Venues.md', 'Seating.ink.svg', 'Board.md'], tool: 'Kanban board' },
  // Study & teaching
  { group: 'study', name: 'Semester', slug: 'semester', who: 'Students', desc: 'One note per lecture, exam dates on one list, and quick sketches of what the board showed.', files: ['Lecture-01.md', 'Exams.md', 'Board-Sketch.ink.svg'], tool: 'Calendar month grid' },
  { group: 'study', name: 'Thesis', slug: 'thesis', who: 'Students & researchers', desc: 'Chapters, reading notes linked to sources, and a timeline that keeps the deadline in view.', files: ['Chapter-1.md', 'Sources.md', 'Timeline.md'], tool: 'Export to PDF' },
  { group: 'study', name: 'Learning Spanish', slug: 'learning-spanish', who: 'Language learners', desc: 'New words, grammar notes, and a daily practice checklist, all searchable in a moment.', files: ['Vocabulary.md', 'Grammar.md', 'Practice.md'], tool: 'Full-text search' },
  { group: 'study', name: 'Lesson Plans', slug: 'lesson-plans', who: 'Teachers', desc: 'Plans per class, handouts as PDFs, and a list of what to prepare before Monday.', files: ['Class-7B.md', 'Handout.pdf', 'Prep-Monday.md'], tool: 'Daily planner' },
  // Work & business
  { group: 'work', name: 'Job Search', slug: 'job-search', who: 'Career changers', desc: 'Applications as cards that move from sent to interview, with notes for every conversation.', files: ['Applications.md', 'Interview-Notes.md', 'CV.pdf'], tool: 'Kanban status columns' },
  { group: 'work', name: 'Small Shop', slug: 'small-shop', who: 'Shop owners', desc: 'Suppliers, orders to place, opening-hours changes, and ideas for the window display.', files: ['Suppliers.md', 'Orders.md', 'Window-Ideas.ink.svg'], tool: 'Tasks across notes' },
  { group: 'work', name: 'Clients', slug: 'clients', who: 'Freelancers', desc: 'One note per client, meeting minutes, and invoices due, sorted by what matters today.', files: ['Client-Rossi.md', 'Minutes.md', 'Invoices.md'], tool: 'Eisenhower matrix' },
  { group: 'work', name: 'Meetings', slug: 'meetings', who: 'Teams & managers', desc: 'Agendas and decisions in plain text; action items turn into tasks without copying.', files: ['2027-01-12.md', 'Decisions.md', 'Actions.md'], tool: 'Day Queue' },
  // Creative
  { group: 'creative', name: 'Novel', slug: 'novel', who: 'Writers', desc: 'Chapters, characters, and a plot outline you can rearrange; focus mode hides everything else.', files: ['Chapter-03.md', 'Characters.md', 'Plot.md'], tool: 'Focus mode and outline' },
  { group: 'creative', name: 'Songwriting', slug: 'songwriting', who: 'Musicians', desc: 'Lyrics, chord sheets, set lists, and voice-memo attachments side by side.', files: ['Lyrics-Night-Train.md', 'Chords.md', 'Setlist.md', 'Demo.m4a'], tool: 'Attachments' },
  { group: 'creative', name: 'Design Portfolio', slug: 'design-portfolio', who: 'Designers & artists', desc: 'Project write-ups, mood sketches drawn with a stylus, and feedback from every round.', files: ['Poster-Series.md', 'Moodboard.ink.svg', 'Feedback.md'], tool: 'Stylus sketches' },
  { group: 'creative', name: 'Content Calendar', slug: 'content-calendar', who: 'Creators', desc: 'Video ideas, scripts, and a weekly posting plan on one board, from idea to published.', files: ['Ideas.md', 'Script-Ep12.md', 'Posting-Plan.md'], tool: 'Kanban and calendar' },
  // Science & tech
  { group: 'technical', name: 'Lab Notebook', slug: 'lab-notebook', who: 'Scientists', desc: 'Dated experiment entries, formulas, and results tables in files that outlast any app.', files: ['2027-02-03.md', 'Protocol.md', 'Results.md'], tool: 'Maths with KaTeX' },
  { group: 'technical', name: 'Bridge Project', slug: 'bridge-project', who: 'Engineers', desc: 'Load calculations, hand sketches, specs, and a task board for the design review.', files: ['Loads.md', 'Beam.ink.svg', 'Spec.md', 'Review.md'], tool: 'Maths toolbar and Typst' },
  { group: 'technical', name: 'Side Project', slug: 'side-project', who: 'Developers', desc: 'Architecture notes, code snippets, a bug list, and a release checklist under version control.', files: ['Architecture.md', 'Bugs.md', 'Release.md'], tool: 'Plain files in git' },
];
