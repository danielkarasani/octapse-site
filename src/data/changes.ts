// Versions listed on /whats-new, newest first. Each entry's text, in every language, is in
// src/i18n/strings/whatsnew.ts (English) and src/i18n/data/whatsnew.<lang>.ts, keyed by `tag`.
// Source: the app's release notes (release/REQUEST in the app repository) and the tag dates. Rewritten in plain
// words for visitors: no app names while gates.appNames is off, no Windows while gates.windows is off, and no
// number the release itself does not prove (BRIEF.md §4). m2.1 was never published, so it is not listed.
// Add a release: put its tag and date on top here, then its entry in every language.

export type Change = { tag: string; date: string; test: boolean }; // test: a pre-release for testers

export const changes: Change[] = [
  // EDIT: new version. Copy the next line, delete the two slashes, set tag and date.
  // { tag: 'v0.2.0', date: '2027-01-31', test: false },
  { tag: 'v0.1.1', date: '2026-12-29', test: false },
  { tag: 'v0.1.0-m2.16', date: '2026-12-02', test: true },
  { tag: 'v0.1.0-m2.15', date: '2026-11-23', test: true },
  { tag: 'v0.1.0-m2.14', date: '2026-11-22', test: true },
  { tag: 'v0.1.0-m2.13', date: '2026-11-21', test: true },
  { tag: 'v0.1.0-m2.12', date: '2026-11-21', test: true },
  { tag: 'v0.1.0-m2.11', date: '2026-11-20', test: true },
  { tag: 'v0.1.0-m2.10', date: '2026-11-20', test: true },
  { tag: 'v0.1.0-m2.9', date: '2026-11-20', test: true },
  { tag: 'v0.1.0-m2.8', date: '2026-11-19', test: true },
  { tag: 'v0.1.0-m2.7', date: '2026-11-19', test: true },
  { tag: 'v0.1.0-m2.6', date: '2026-11-14', test: true },
  { tag: 'v0.1.0-m2.5', date: '2026-11-14', test: true },
  { tag: 'v0.1.0-m2.4', date: '2026-11-14', test: true },
  { tag: 'v0.1.0-m2.3', date: '2026-11-14', test: true },
  { tag: 'v0.1.0-m2.2', date: '2026-11-14', test: true },
  { tag: 'v0.1.0-m0.1', date: '2026-11-13', test: true },
];
