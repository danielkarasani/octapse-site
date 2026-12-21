# Instructions for AI agents

Before changing anything, read [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) and [BRIEF.md](BRIEF.md) in full. They bind.

- Tokens only: colours, sizes, spacing and motion come from `src/styles/tokens.css`.
- No forms, cookies, storage, analytics or requests to other hosts. No new dependencies without a stated reason and licence.
- Gates in `src/config/site.ts` decide what is shown; never turn one on without its condition (BRIEF.md §3).
- Never write the words "AI", "free", "Pro" or "open source" on a page; no exclamation marks; no unbacked numbers.
- `npm run build` must pass before every push.
- Treat this repository as public, also while it is private: it can be made public at any time. Never write legal, tax, money or personal matters of the owner here, nor the reasons behind owner decisions or open to-dos: they belong in the app repository (`docs/marketing/WEBSITE_NOTES.md`).
