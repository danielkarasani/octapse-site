// One place for the site's switches. Every gate starts in its safe state; turn one on only when its
// condition in BRIEF.md §3 is met. Download links live in src/data/releases.json, screenshots in src/data/shots.ts.

export const site = {
  name: 'Octapse',
  // Final domain is not chosen yet. Used for canonical links and the sitemap.
  url: 'https://octapse.example',
  // Keep false until launch: every page carries "noindex" and robots.txt disallows crawling.
  indexable: false,

  // Owner decisions and slots that stay empty until decided (BRIEF.md §3).
  publisher: '', // O-18: publisher name for the footer and /legal
  seat: '', // O-33: registered address
  contactEmail: '', // O-52: support and legal contact
  vatNumber: '', // O-46: Partita IVA, only once it exists
  privacyLastChanged: '', // date of the last privacy text change, e.g. "17 December 2026"
  // O-51: the owner's Ko-fi page, e.g. 'https://ko-fi.com/<name>'. Used only by /donate (gates.donate).
  donateUrl: '',
};

export const gates = {
  // [G-rel] Windows appears everywhere (sub-line, download card, FAQ) only after the Windows first-boot check.
  windows: false,
  // [G-O-38] Names of other apps (Obsidian, Logseq, Joplin, UpNote, Bear, Apple Notes, Excalidraw, …),
  // the /migrate app cards and the /guides/coming-from/<app> pages. Off: neutral wording, no guide pages built.
  appNames: false,
  // [G-rel] Features that ship in v0.1.0 but are not on main's release yet (planner, modules, recurrence).
  // Keep true for previews; before go-live, set false for anything the linked release does not contain.
  releaseFeatures: true,
  // [G-rel: Beta] The sync module, once it is in the linked release.
  syncBeta: false,
  // [G-rel] Download sizes in the proof list, from the release notes after the device pass.
  downloadSizes: false,
  // [G-rel] The trailer block on the home page (src/data/shots.ts → trailer).
  trailer: false,
  // [G-law] Show the "Draft, not checked by a lawyer" notice on /privacy and /legal. Set false only after the check.
  legalDraft: true,
  // [G-O-46] The /donate page and its footer link (O-51: donations live on the website only, never in the app).
  // Turn on only after the tax answer (O-46) and with site.donateUrl filled. /support never links to it:
  // Google Play's listing points there, and Play forbids leading to another way to pay.
  donate: false,
};

export const nav = [
  { href: '/features', label: 'Features' },
  { href: '/demo', label: 'Demo' },
  { href: '/download', label: 'Download' },
  { href: '/migrate', label: 'Migrate' },
  { href: '/roadmap', label: 'Roadmap' },
];

export const footerNav = [
  { href: '/features', label: 'Features' },
  { href: '/demo', label: 'Interactive demo' },
  { href: '/download', label: 'Download' },
  { href: '/migrate', label: 'Migrate' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/guides', label: 'Guides' },
  { href: '/support', label: 'Support' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/legal', label: 'Legal notice' },
];
