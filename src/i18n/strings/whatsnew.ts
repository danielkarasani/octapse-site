// Strings of /whats-new in every language (src/i18n/index.ts). `entries` is keyed by the tag in src/data/changes.ts;
// `s` is the Simple voice (plain words, two or three points), `e` the Expert voice (precise, up to five points).
// German, Italian, Albanian and Chinese live in src/i18n/data/whatsnew.<lang>.ts. Terms: the app's glossary, then
// src/i18n/GLOSSARY.md. Rules for entries: src/data/changes.ts.
import type { Dict } from '../index';
import { whatsNew as whatsNewDe } from '../data/whatsnew.de';
import { whatsNew as whatsNewIt } from '../data/whatsnew.it';
import { whatsNew as whatsNewSq } from '../data/whatsnew.sq';
import { whatsNew as whatsNewZh } from '../data/whatsnew.zh';
import { whatsNew as whatsNew_fr } from '../data/whatsnew.fr';
import { whatsNew as whatsNew_es } from '../data/whatsnew.es';
import { whatsNew as whatsNew_pt } from '../data/whatsnew.pt';
import { whatsNew as whatsNew_pl } from '../data/whatsnew.pl';
import { whatsNew as whatsNew_cs } from '../data/whatsnew.cs';
import { whatsNew as whatsNew_tr } from '../data/whatsnew.tr';
import { whatsNew as whatsNew_ja } from '../data/whatsnew.ja';
import { whatsNew as whatsNew_ru } from '../data/whatsnew.ru';
import { whatsNew as whatsNew_uk } from '../data/whatsnew.uk';
import { whatsNew as whatsNew_sr } from '../data/whatsnew.sr';
import { whatsNew as whatsNew_hr } from '../data/whatsnew.hr';
import { whatsNew as whatsNew_bs } from '../data/whatsnew.bs';
import { whatsNew as whatsNew_gsw } from '../data/whatsnew.gsw';
import { whatsNew as whatsNew_barit } from '../data/whatsnew.bar-it';

export type Entry = { s: string[]; e: string[] };

export type WhatsNew = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  ledeSimple: string;
  ledeExpert: string;
  listLabel: string; // aria-label of the list of versions
  feed: string; // line under the lede; {link} becomes the link to the Atom feed (feed.xml.ts)
  feedLink: string;
  test: string; // pill on a pre-release
  entries: Record<string, Entry>;
  endHeadline: string;
  endSecondary: string;
};

const en: WhatsNew = {
  title: "What's new | Octapse",
  description: 'What changed in each version of Octapse, in plain words.',
  kicker: "What's new",
  h1: 'What changed, version by version.',
  ledeSimple: 'Every version of Octapse in a few plain sentences, newest first. Switch to Expert at the top for the details.',
  ledeExpert: 'Release notes per version, newest first. Test versions are pre-releases for testers; the first public version is v0.1.1.',
  listLabel: 'Versions',
  feed: 'Follow new versions in any feed reader with the {link}.',
  feedLink: 'feed address',
  test: 'Test version',
  entries: {
    'v0.1.1': {
      s: [
        'The first public version: for Linux, Android, Windows and Mac.',
        'New since the last test version: locked notes, version history, calendar and reminders, drawings and mind maps.',
        'Not every device has been tried yet. If something looks wrong, please write to us.',
      ],
      e: [
        'First public release: Android app signed with the release key, .deb, .rpm and .AppImage for Linux, an installer for Windows, a Mac app for Apple silicon and Intel.',
        'Locked notes, version history, backups you can restore, canvas, drawings, mind maps, calendar, planner, reminders, plots and more export formats.',
        'Checked by automatic tests and on test machines, not yet on a real phone, a real Windows PC or at a first start on a private Mac.',
        'Not on the Mac yet: reminders, sound recording, the app lock, and opening a note from the Finder.',
      ],
    },
    'v0.1.0-m2.16': {
      s: [
        'Search finds a word whatever its accents or capitals: "cafe" finds "Café", in many languages and alphabets.',
        'A date that is not a real date gets a small mark instead of landing on your Today list.',
        'Saving keeps the tags and comments your file manager added to a file.',
      ],
      e: [
        'One folding rule for search, quick open, [[ suggestions and find in note: accents, case and letter variants across scripts.',
        'Words are found inside Chinese, Japanese, Thai, Lao, Khmer and Myanmar sentences; two letters start a prefix search.',
        'A rename or delete cut short by a crash offers its undo the next time the folder opens.',
        'An invalid @due(…) date is marked "not a date" and left out of Today and Upcoming.',
        'Network folders rescan when the window gets focus; extended file attributes survive a save.',
      ],
    },
    'v0.1.0-m2.15': {
      s: [
        'A formatting toolbar on computers too: bold, headings, lists, tables, pictures and more, each with a keyboard shortcut.',
        'A maths keyboard writes formulas for you, with Greek letters, arrows and symbols in tabs.',
        'Coloured note boxes and highlights look the way you wrote them.',
      ],
      e: [
        'Desktop formatting toolbar with an Insert menu; shortcuts such as Ctrl+B, Ctrl+K, Ctrl+1–6 and Alt+F10 into the toolbar.',
        'Maths row (∑ or Alt+=): six tabs that insert $…$ templates; Tab jumps to the next blank.',
        'Callouts with icon and fold arrow, %%comments%%, ==highlights== and $$ blocks across blank lines render.',
        'Line endings (LF, CRLF or mixed) stay exactly as they were when a note is edited.',
      ],
    },
    'v0.1.0-m2.14': {
      s: [
        'Drag tabs into the order you like.',
        'Easier to read and to use without a mouse: darker text, a clear focus ring, taller rows with large system text.',
        'Screen readers name every button and announce problems right away.',
      ],
      e: [
        'Tab reordering by drag, long press or Ctrl+Shift+PageUp/PageDown.',
        'Phones: "Open a note by name", "All commands" and search limited to one folder.',
        'Quick open and [[ suggestions also match a note\'s aliases.',
        'Accessibility pass: contrast, full keyboard use with visible focus, scalable rows, names and live regions for screen readers.',
        'A library for web addresses updated after a security advisory.',
      ],
    },
    'v0.1.0-m2.13': {
      s: [
        'Adding pictures works on Android.',
        'Photos need much less memory.',
        'Any file can go into a note, and tapping it opens it in the right app.',
      ],
      e: [
        'Fixes picture import on Android (m2.12 refused the file).',
        'Pictures are shown from a screen-sized copy in the app cache; the original file is never changed.',
        '![[name.png]] finds a picture in any folder; other files show as chips with name and size and open in the system app. Programs and scripts are never opened.',
        'Scripts and javascript: links in notes are shown as text and never run.',
      ],
    },
    'v0.1.0-m2.12': {
      s: [
        'Pictures in notes: paste, drop or pick a photo, and it shows right away.',
        'The small dot next to a note tells you whether it saved, and why not.',
        'Starts faster when the folder holds many notes.',
      ],
      e: [
        'Paste, drop or the photo picker copies the file unchanged into an attachments folder and writes a Markdown link.',
        'Existing pictures show, from Markdown image links and ![[…]]; web addresses are never loaded.',
        'The save-status dot explains itself on tap or hold.',
        'Faster start on an already indexed folder.',
      ],
    },
    'v0.1.0-m2.11': {
      s: [
        'Search shows every match with its line and opens the note right at that word.',
        'Find in a note with Ctrl+F, or in the ⋯ menu on phones.',
        'On tablets and computers, two notes side by side.',
      ],
      e: [
        'One row per match with counts; a row opens the note with the match selected; going back keeps your place.',
        'Find in note ignores accents and capitals, marks every match and counts them, with ↑/↓.',
        'Split panes side by side or stacked (Ctrl+Alt+\\ and Ctrl+Alt+-), restored after a restart.',
      ],
    },
    'v0.1.0-m2.10': {
      s: [
        'See which notes a note links to, not only which notes link to it.',
        'A line with a date shows up under Upcoming and Today, even without a checkbox.',
        'Help explains every part of the app.',
      ],
      e: [
        'Outgoing links next to backlinks, each once with its count; links to notes that do not exist yet come last.',
        'Dated lines without a checkbox appear in Upcoming before their day and in Today on it.',
        'Search can unfold every matching line of a note, step by step.',
        'Help covers the home screen, notes, tasks and dates, today\'s note and Settings.',
      ],
    },
    'v0.1.0-m2.9': {
      s: [
        'Notes look formatted while you write; the line you are on shows the plain text.',
        'Formulas are drawn as real maths.',
        'Tabs on tablets and computers, and your open notes come back after a restart.',
      ],
      e: [
        'Live preview: headings, bold, links and code without their marks; tappable checkboxes; the cursor line shows Markdown.',
        '$…$ is rendered with KaTeX, loaded only when a note contains maths; Markdown source per note with Ctrl+E.',
        'Tab bar (Ctrl+Tab, Ctrl+W), restored after a restart; frontmatter titles in the note list.',
        'Backlinks, Tasks and Settings show the index state; Settings can rebuild it.',
      ],
    },
    'v0.1.0-m2.8': {
      s: [
        "Today's note: one tap opens today's page and creates it the first time.",
        'Choose when your day starts, for late evenings.',
      ],
      e: [
        'Daily note from the calendar button, Ctrl+D or the command palette; folder, name format and template in Settings; never overwrites a note.',
        '"Day starts at" (00:00–06:00) for Today, the date buttons and the daily note.',
        'Header text is never cut off, and buttons keep their full touch size on tablets.',
      ],
    },
    'v0.1.0-m2.7': {
      s: [
        'A Tasks tab with Today and Upcoming lists; tick tasks off right there.',
        'A new app icon.',
        'Lighter and quicker, even in very long notes.',
      ],
      e: [
        'Today (due or overdue) and Upcoming; ticking off changes only the checkbox character (also Ctrl+L in the editor).',
        'New app icon from a vector drawing, sharp at every size.',
        'Smaller editor code, fewer index events, less memory on large folders, fast typing in very long paragraphs.',
      ],
    },
    'v0.1.0-m2.6': {
      s: [
        'Warm new colours, and Settings for theme, accent colour and text size.',
        'Search shows how often a word appears in each note.',
      ],
      e: [
        'Settings: theme, accent colour, text size.',
        'Search shows per-note match counts and matching lines; help outlines the topic you are on.',
      ],
    },
    'v0.1.0-m2.5': {
      s: ['Buttons show their name when you point at them or hold them.'],
      e: [
        'Tooltips on hover and keyboard focus (with the shortcut) and on long press, without pressing the button.',
        'The touch toolbar acts when the finger lifts.',
      ],
    },
    'v0.1.0-m2.4': {
      s: [
        'Rename a note and every link to it follows; deleted notes go to a trash folder. Both can be undone.',
        'Help inside the app.',
      ],
      e: [
        'Rename with link update and delete to .trash/, both with Undo; menu by long press, right-click or ⋯.',
        'In-app help (? and F1); backlinks explain themselves and open at the line.',
        'm2.4.1: the help topic row is no longer squeezed on phones.',
      ],
    },
    'v0.1.0-m2.3': {
      s: [
        'Type [[ to link to another note, and follow a link with a tap.',
        'A bottom bar on phones, and the app icon on every platform.',
      ],
      e: [
        '[[ link suggestions, link styling and follow-link.',
        'Phone bottom navigation; toolbar for lists, maths, today\'s date and due dates.',
      ],
    },
    'v0.1.0-m2.2': {
      s: [
        'Search, links between notes and tags arrive.',
        'The app adapts to phones, tablets and computers.',
      ],
      e: [
        'Index and navigation: search, backlinks, tags, quick switcher and command palette.',
        'Three layout size classes, hideable sidebar, touch editing toolbar; rescan shows its progress.',
      ],
    },
    'v0.1.0-m0.1': {
      s: ['The very first test: open a folder, see your notes, write, and every change saves by itself.'],
      e: ['First slice: open a folder, list, edit, autosave and conflict handling.'],
    },
  },
  endHeadline: 'See what it can do today.',
  endSecondary: 'Try the interactive demo',
};

export const whatsNew: Dict<WhatsNew> = { en, de: whatsNewDe, it: whatsNewIt, sq: whatsNewSq, zh: whatsNewZh, fr: whatsNew_fr, es: whatsNew_es, pt: whatsNew_pt, pl: whatsNew_pl, cs: whatsNew_cs, tr: whatsNew_tr, ja: whatsNew_ja, ru: whatsNew_ru, uk: whatsNew_uk, sr: whatsNew_sr, hr: whatsNew_hr, bs: whatsNew_bs, gsw: whatsNew_gsw, 'bar-it': whatsNew_barit };
