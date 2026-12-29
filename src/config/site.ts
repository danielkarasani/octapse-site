// One place for the site's switches. Every gate starts in its safe state; turn one on only when its
// condition in BRIEF.md §3 is met. Download links live in src/data/releases.json, screenshots in src/data/shots.ts.

export const site = {
  name: 'Octapse',
  // The live address, used for canonical and language links, link previews and the sitemap. No own domain yet
  // (owner, 2026-12-19); with one, change only this line.
  url: 'https://octapse-site.octapse.workers.dev',
  // The one switch that makes the site findable: with true, pages carry no "noindex", robots.txt allows crawling and
  // names the sitemap (DEPLOY.md: "Make the site findable"). On since 2026-12-19, before launch, by the owner's
  // decision ("Yes, switch on now"); false hides the whole site from search engines again.
  indexable: true,

  // Owner decisions and slots that stay empty until decided (BRIEF.md §3).
  publisher: 'Daniel Karasani', // O-18: publisher name for the footer, /legal and /privacy (owner, 2026-12-19)
  // EDIT: the publisher's own website. The name in the footer and on /legal links to it; '' shows the name without a link.
  publisherUrl: 'https://danielkarasani.github.io/',
  // EDIT: contact e-mail. Also change public/.well-known/security.txt.
  contactEmail: 'octapse@proton.me', // O-52 (owner, 2026-12-19: Proton Mail): support and legal contact
  // EDIT: registered address. While the next line is commented out, /legal shows the town (Merano). To show a full
  // address instead, in every language: delete the two slashes and write the real address between the quotes.
  // registeredAddress: 'Street and number, 39012 Merano (BZ), Italy',
  vatNumber: '', // VAT number (Partita IVA); shown only when filled
  privacyLastChanged: '2026-12-22', // ISO date of the last privacy text change, e.g. '2026-12-19'; each language formats it
  // O-51 (amended 2026-12-19): the owner's pages on the donation services, used only by /donate.
  // Each button appears once its address is filled in; with all empty, no /donate page and no footer link exist.
  // No IBAN on the page (owner, 2026-12-19): a bank transfer is offered only on request, once contactEmail is set.
  // Filled in by the owner on 2026-12-19 (set up through the e-mail and donations guide session).
  // EDIT: donation links. An empty '' hides that button.
  donate: {
    kofi: 'https://ko-fi.com/octapse', // e.g. 'https://ko-fi.com/<name>'
    stripe: 'https://buy.stripe.com/6oUdRa5JXa1F0ByckR1wY00', // a Stripe Payment Link with "customers choose what to pay", e.g. 'https://buy.stripe.com/<id>'
    githubsponsors: 'https://github.com/sponsors/danielkarasani', // e.g. 'https://github.com/sponsors/<name>'
    buymeacoffee: 'https://buymeacoffee.com/octapse', // e.g. 'https://buymeacoffee.com/<name>'
    paypal: 'https://paypal.me/DanielKarasani', // e.g. 'https://paypal.me/<name>'
    liberapay: 'https://liberapay.com/Octapse', // e.g. 'https://liberapay.com/<name>'
  },
  // Public repository of the app's translations and term lists (MIT): "Help translate Octapse" in the footer and on /support.
  // EDIT: GitHub links.
  translateUrl: 'https://github.com/danielkarasani/octapse-translations',
  // Bug reports and ideas: the Issues tab of the public download repository (owner 2026-12-19), on /contribute.
  issuesUrl: 'https://github.com/danielkarasani/octapse-releases/issues',
};

export const gates = {
  // [G-rel] Windows appears everywhere (sub-line, download card, FAQ) only while the linked release's installer passed its start check.
  windows: true,
  // [G-rel] macOS in the same places, only while the linked release has a Mac app that passed its start check.
  mac: true,
  // [G-O-38] Names of other apps (Obsidian, Logseq, Joplin, UpNote, Bear, Apple Notes, Excalidraw, …),
  // the /migrate app cards and the /guides/coming-from/<app> pages. Off: neutral wording, no guide pages built.
  appNames: false,
  // EDIT: comparison on or off. The page /guides/compare and its card on /guides: Octapse beside other named apps, with
  // sources (src/data/compare.ts). Read the sources again if `checked` there is older than three months.
  comparison: true,
  // [G-rel] Features that ship in v0.1.0 but are not on main's release yet (planner, modules, recurrence).
  // Keep true for previews; before go-live, set false for anything the linked release does not contain.
  releaseFeatures: true,
  // [G-rel: Beta] The sync module, once it is in the linked release.
  syncBeta: false,
  // [G-rel] Download sizes in the proof list, from the release notes after the device pass.
  downloadSizes: false,
  // [G-rel] Link /whats-new in the footer, list it in the sitemap and let search engines index it. Turn on with the
  // first public download (releases.json publicDownloads). Off: the page is still built, for review, and noindex.
  whatsNew: true,
  // [G-rel] The trailer block on the home page (src/data/shots.ts → trailer).
  trailer: false,
  // [G-law] Show the "Draft, not checked by a lawyer" notice on /privacy and /legal. Set false only after the check.
  legalDraft: true,
  // [G-O-51] The /donate page and its footer link (donations live on the website only, never in the app).
  // On by the owner's decision of 2026-12-19: live as soon as one address in site.donate is filled.
  // /support never links to it.
  donate: true,
};

/** The donation services in the order /donate shows them; only those with an address. */
export const donateLinks = (
  [
    ['kofi', 'Ko-fi'],
    ['stripe', 'Stripe'],
    ['paypal', 'PayPal'],
    ['githubsponsors', 'GitHub Sponsors'],
    ['buymeacoffee', 'Buy Me a Coffee'],
    ['liberapay', 'Liberapay'],
  ] as const
)
  .map(([id, name]) => ({ id, name, url: site.donate[id] }))
  .filter((d) => d.url);

/** True when /donate is built and linked from the footer (gate on and at least one address). */
export const donateOn = gates.donate && donateLinks.length > 0;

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
  ...(gates.whatsNew ? [{ href: '/whats-new', label: "What's new" }] : []),
  { href: '/guides', label: 'Guides' },
  { href: '/support', label: 'Support' },
  { href: '/contribute', label: 'Contribute' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/legal', label: 'Legal notice' },
];
