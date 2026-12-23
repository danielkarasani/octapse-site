// Facts for /guides/compare, one entry per app and question. Shown only with gates.comparison (site.ts).
// Every value comes from the maker's own page: `url` is the page, `quote` the sentence that backs it. `null` = the pages
// read did not say it, which is not a "no". Never fill a gap from memory. After a change, set `checked`.

/** `also`: a second page, when one page does not back the whole value. */
export type Fact = { value: string; quote: string; url: string; also?: string } | null;
export type Question = 'storage' | 'account' | 'offline' | 'sync' | 'platforms' | 'export' | 'handwriting' | 'source';

export const checked = '2026-12-23';

/** Octapse's own column: what the first version will hold. It is not released yet, and the page says so. */
export const octapse: Record<Question, string> = {
  storage: 'Markdown files in a folder you choose',
  account: 'None',
  offline: 'Yes',
  sync: 'Any app that syncs folders, or a WebDAV server of yours (Beta); no end-to-end encryption by Octapse',
  platforms: 'Linux and Android; no web version',
  export: 'The notes are Markdown files already; PDF; a readable HTML copy',
  handwriting: 'Built in, as an optional part',
  source: 'Not published',
};

export const compare: { name: string; facts: Record<Question, Fact> }[] = [
  {
    name: "Obsidian",
    facts: {
      storage: { value: "Markdown files on the device", quote: "Obsidian stores your notes locally as plain text Markdown files.", url: "https://obsidian.md/" },
      account: { value: "Not needed; only for payments and add-on services such as Sync", quote: "You only need an account for payments or add-on services, and you can permanently delete your account at any time.", url: "https://obsidian.md/license" },
      offline: { value: "Yes", quote: "Obsidian is designed to work even without an internet connection.", url: "https://obsidian.md/sync" },
      sync: { value: "Own service (Sync), end-to-end encrypted", quote: "With Obsidian Sync, your data, including file names, is end-to-end encrypted.", url: "https://obsidian.md/privacy" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS", quote: "Seamlessly work across Mac, Windows, Linux, iOS, Android, and even headless on a server.", url: "https://obsidian.md/sync" },
      export: { value: "PDF; other formats not found on the pages read", quote: "You can now export notes to PDF on iOS and Android.", url: "https://obsidian.md/changelog/" },
      handwriting: { value: "On mobile since version 1.16, saved as an image", quote: "Draw with pen, marker, and eraser tools and embed the result as an image", url: "https://obsidian.md/changelog/" },
      source: { value: "Maker’s own licence terms; publication not stated", quote: "OBSIDIAN and any other Services are licensed and not sold to you.", url: "https://obsidian.md/terms" },
    },
  },
  {
    name: "Logseq",
    facts: {
      storage: { value: "Markdown files in a folder; a database version is in beta", quote: "all you have to do is create a new graph and select a directory that contains Markdown files.", url: "https://docs.logseq.com/" },
      account: null,
      offline: null,
      sync: { value: "Own service, end-to-end encrypted, or a folder another service syncs", quote: "Paid feature that provides encrypted synchronization of graphs between devices.", url: "https://docs.logseq.com/" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS; web app in beta", quote: "Desktop environments we support are osx, linux and windows.", url: "https://docs.logseq.com/" },
      export: { value: "Text, HTML, OPML, PNG, EDN, JSON, Markdown", quote: "The Logseq Export feature allows users to export their data in various formats, including text, HTML, OPML, PNG, EDN, JSON, and standard Markdown.", url: "https://docs.logseq.com/" },
      handwriting: { value: "Pencil tool on whiteboards", quote: "Freeform pencil drawings on the canvas", url: "https://docs.logseq.com/" },
      source: { value: "Published, AGPL-3.0", quote: "GNU AFFERO GENERAL PUBLIC LICENSE Version 3, 19 November 2007", url: "https://raw.githubusercontent.com/logseq/logseq/master/LICENSE.md" },
    },
  },
  {
    name: "Joplin",
    facts: {
      storage: { value: "Database on the device; notes in Markdown format", quote: "All applications use a local SQLite database to store notes, settings, cache, etc.", url: "https://joplinapp.org/help/dev/spec/architecture/" },
      account: null,
      offline: { value: "Yes", quote: "Joplin is \"offline first\", which means you always have all your data on your phone or computer.", url: "https://joplinapp.org/help/" },
      sync: { value: "A choice of services or a local folder; end-to-end encryption supported", quote: "Currently, synchronisation is possible with Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive or the local filesystem.", url: "https://joplinapp.org/help/apps/sync/" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS; web app", quote: "The application is available for Windows, Linux, macOS, Android and iOS.", url: "https://joplinapp.org/help/" },
      export: { value: "JEX, RAW, HTML, PDF and other formats", quote: "Joplin is also capable of exporting to a number of other formats including HTML and PDF", url: "https://joplinapp.org/help/apps/import_export/" },
      handwriting: { value: "Built in on mobile; through a plugin on desktop", quote: "On mobile, this is built in. On desktop, this is supported through the Freehand Drawing plugin.", url: "https://joplinapp.org/help/apps/drawing_tool/" },
      source: { value: "Published, AGPL-3.0", quote: "Joplin is switching to the GNU Affero General Public License v3 (AGPL-3.0) for the desktop, mobile and CLI applications, as well as the web clipper.", url: "https://joplinapp.org/news/20221221-agpl/" },
    },
  },
  {
    name: "UpNote",
    facts: {
      storage: { value: "On the device; with an account also on the maker’s server", quote: "If you prefer not to sign in, all notes stay locally on your device.", url: "https://help.getupnote.com/resources/frequently-asked-questions.md" },
      account: { value: "Only for sync", quote: "UpNote works smoothly even without an account.", url: "https://help.getupnote.com/resources/frequently-asked-questions.md" },
      offline: { value: "Yes", quote: "You can read and write notes without an Internet connection.", url: "https://help.getupnote.com/resources/frequently-asked-questions.md" },
      sync: { value: "Own service; the maker says no end-to-end encryption at this time", quote: "UpNote uses Firebase (a Google service) to store and sync your data.", url: "https://help.getupnote.com/resources/frequently-asked-questions.md" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS", quote: "Available on Mac, Windows, Linux, iOS and Android", url: "https://getupnote.com" },
      export: { value: "Text, PDF, HTML, Markdown", quote: "Export your notes to Text, PDF, HTML or Markdown.", url: "https://getupnote.com" },
      handwriting: { value: "On iPhone and iPad", quote: "You can insert drawing and handwriting on iPhone and iPad apps.", url: "https://help.getupnote.com/write-and-edit/add-content-to-your-notes/drawing-and-handwriting.md" },
      source: null,
    },
  },
  {
    name: "Bear",
    facts: {
      storage: { value: "Database on the device", quote: "On both iOS and macOS, Bear’s notes are stored in a SQLite database.", url: "https://bear.app/faq/where-are-bears-notes-located/" },
      account: { value: "No registration; sync uses the device’s iCloud account", quote: "CloudKit doesn’t require any registration or login to work; it relies on your iCloud credentials already stored in your devices.", url: "https://bear.app/faq/syncing-privacy/" },
      offline: { value: "Yes", quote: "Fast, native apps that keep pace with your imagination, online and off", url: "https://bear.app" },
      sync: { value: "iCloud, with a subscription; end-to-end encryption with Apple’s optional Advanced Data Protection, except titles and tag names", quote: "That’s why Bear relies on Apple’s CloudKit technology to sync your notes.", url: "https://bear.app/faq/syncing-privacy/" },
      platforms: { value: "macOS, iOS, iPadOS; web version with a subscription", quote: "Markdown notes you’ll love on Mac, iPhone, iPad and now in your Browser", url: "https://bear.app" },
      export: { value: "Text, Markdown, TextBundle, RTF, PDF, JPG, HTML, DOCX, ePub; some need a subscription", quote: "The free and Pro version of Bear can export one or multiple notes to a variety of formats.", url: "https://bear.app/faq/export-your-notes/" },
      handwriting: { value: "Sketches on iPad and iPhone", quote: "Bear has strong support for sketching in notes on an iPad or iPhone.", url: "https://bear.app/faq/how-to-sketch-in-bear/" },
      source: null,
    },
  },
  {
    name: "Apple Notes",
    facts: {
      storage: { value: "In iCloud, or only on the Mac", quote: "When you set up iCloud for Notes, your notes are stored in the cloud, which frees up space on your device.", url: "https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-notes-mm2d069f7097/icloud" },
      account: { value: "Not needed on the Mac; an Apple Account for iCloud notes", quote: "If you don’t keep notes in an internet account, you can still store notes only on your Mac.", url: "https://support.apple.com/guide/notes/add-or-remove-notes-accounts-not85d6f7b58/mac" },
      offline: null,
      sync: { value: "iCloud; end-to-end encryption with the optional Advanced Data Protection", quote: "With Advanced Data Protection, the number of data categories that use end-to-end encryption rises to 25 and includes your iCloud Backup, Photos, Notes, and more.", url: "https://support.apple.com/en-us/102651" },
      platforms: { value: "iPhone, iPad, Mac; web browser through iCloud.com", quote: "You can see them on any device that’s set up for iCloud and Notes, including your iPhone, iPad, and Mac.", url: "https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-notes-mm2d069f7097/icloud" },
      export: { value: "PDF, Markdown (on Mac)", quote: "You can export notes as PDF or Markdown files.", url: "https://support.apple.com/guide/notes/import-export-and-print-notes-not201900c07/mac" },
      handwriting: { value: "Built in on iPhone and iPad", quote: "Use the Notes app to draw a sketch or jot a handwritten note with your finger.", url: "https://support.apple.com/guide/iphone/add-drawings-and-handwriting-iphd939f0a1c/ios", also: "https://support.apple.com/guide/ipad/add-drawings-and-handwriting-ipada87a6078/ipados" },
      source: null,
    },
  },
  {
    name: "Notion",
    facts: {
      storage: { value: "In the maker’s cloud; chosen pages downloaded for offline use", quote: "Everything is stored in the cloud, and we keep per-minute backups of your page content on our server.", url: "https://www.notion.com/help/export-your-content" },
      account: { value: "Log-in in the browser; for the apps not stated on the pages read", quote: "To use Notion in your browser, go to www.notion.com and click Log in at the top right corner.", url: "https://www.notion.com/help/notion-for-web" },
      offline: { value: "Downloaded pages, in the desktop and mobile apps", quote: "To use Notion pages offline in Notion, you’ll need to download individual pages for offline use.", url: "https://www.notion.com/help/use-pages-offline" },
      sync: { value: "Own cloud service, encrypted in transit and at rest; end-to-end not stated", quote: "As long as you're connected to the web, all of your content syncs automatically.", url: "https://www.notion.com/help/notion-for-web" },
      platforms: { value: "Windows, macOS, Android, iOS, web; no Linux app", quote: "We don’t have a Linux app at the moment.", url: "https://www.notion.com/help/notion-for-desktop" },
      export: { value: "PDF, HTML, Markdown; CSV for databases", quote: "You can export all your pages as HTML, Markdown, or CSV (for databases), along with any files you've uploaded, too.", url: "https://www.notion.com/help/export-your-content" },
      handwriting: null,
      source: null,
    },
  },
  {
    name: "Standard Notes",
    facts: {
      storage: { value: "Encrypted database on the device; with an account also on the maker’s server", quote: "You'll always have an offline copy of your data, so you can access your notes and files even without an internet connection.", url: "https://standardnotes.com" },
      account: { value: "Only for sync", quote: "Standard Notes can be used totally offline without an account, and without an internet connection.", url: "https://standardnotes.com/help/59/can-i-use-standard-notes-totally-offline" },
      offline: { value: "Yes", quote: "Any changes you make to notes while offline will be saved to the device.", url: "https://standardnotes.com/help/59/can-i-use-standard-notes-totally-offline" },
      sync: { value: "Own service or self-hosted server; end-to-end encrypted", quote: "Standard Notes is a free, secure note-taking app with powerful end-to-end encryption, unparalleled privacy features, and seamless cross-platform syncing on unlimited devices.", url: "https://standardnotes.com" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS, web", quote: "Standard Notes for Windows", url: "https://standardnotes.com/download" },
      export: { value: "Encrypted backup file, or zip with plain text files", quote: "as well as a folder containing each of your notes in individual plain text files.", url: "https://standardnotes.com/help/14/how-do-i-create-and-import-backups-of-my-standard-notes-data" },
      handwriting: null,
      source: { value: "Published, AGPL-3.0", quote: "GNU AFFERO GENERAL PUBLIC LICENSE Version 3, 19 November 2007", url: "https://raw.githubusercontent.com/standardnotes/app/main/LICENSE" },
    },
  },
  {
    name: "Anytype",
    facts: {
      storage: { value: "Encrypted database on the device", quote: "Anytype uses SQLite databases to store your spaces locally.", url: "https://doc.anytype.io/anytype/data/sync-and-backup.md" },
      account: { value: "A key made on the device, no e-mail", quote: "Anytype accounts are permissionless and created using a seed phrase—no email required.", url: "https://doc.anytype.io/anytype/data/privacy-and-encryption.md" },
      offline: { value: "Yes", quote: "the app always works without an internet connection", url: "https://doc.anytype.io/anytype/data/sync-and-backup.md" },
      sync: { value: "Own network, self-hosted, or local peer-to-peer; end-to-end encrypted", quote: "Before any data leaves your device, it's encrypted so that only your key can unlock it.", url: "https://doc.anytype.io/anytype/data/sync-and-backup.md" },
      platforms: { value: "Windows, macOS, Linux, Android, iOS", quote: "It is available on macOS, Windows, Linux, iOS, and Android.", url: "https://doc.anytype.io/anytype/getting-started/install.md" },
      export: { value: "Markdown, Any-Block (JSON or Protobuf), PDF, HTML", quote: "PDF — a contained and shareable file.", url: "https://doc.anytype.io/anytype/data/import-and-export.md" },
      handwriting: null,
      source: { value: "Apps: source-available licence; protocols: MIT", quote: "Our applications, on the other hand, are distributed under a source available license.", url: "https://anytype.io/faq/" },
    },
  },
];
