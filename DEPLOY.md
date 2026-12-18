# Hosting guide: the Octapse website on Cloudflare

This guide covers how the site gets from this repository to the internet:
- how it was set up;
- how to publish a change;
- how to check, fix or roll back the live site;
- what it costs.

It is written for the owner and for any person or AI model who maintains the site later.

## 0. Where things stand

| | |
|---|---|
| Live address | https://octapse-site.octapse.workers.dev |
| Source | https://github.com/danielkarasani/octapse-site (public), branch `main` |
| Host | Cloudflare Workers with static assets, free plan, Worker name `octapse-site` |
| Cloudflare subdomain | `octapse.workers.dev` (Workers & Pages › Account details) |
| Set up | 17 December 2026, by the owner, following §2 |
| Search engines | Kept out until launch: every page says `noindex`, and `robots.txt` disallows all |
| Own domain | None yet (§6) |

**First live check (17 Dec 2026):** every page answered at desktop (1440px) and phone (390px) widths, in light and dark.
- No errors except the deliberate 404 test.
- No request to another site, no cookie, no storage, no sideways scrolling.
- The accessibility scan (axe-core, WCAG 2.2 AA) found nothing.
- The security headers from `public/_headers` were present.

## 1. How the pieces fit together

```
you edit a file ──► push to main on GitHub
                        │
                        ▼
        Cloudflare Workers Builds (watches main)
          1. npm install
          2. npm run build      → Astro writes the pages to dist/ and checks the budgets
          3. npx wrangler deploy → uploads dist/ as the Worker "octapse-site"
                        │
                        ▼
        live at octapse-site.octapse.workers.dev (about 1–2 minutes after the push)
```

| File | What it does |
|---|---|
| `wrangler.jsonc` | Cloudflare's settings for the site. It serves `dist/` as static files with no server code. Its rules: `html_handling: auto-trailing-slash` serves `/features` from `features.html`, and `not_found_handling: 404-page` serves `404.html` for unknown addresses. |
| `public/_headers` | Copied to `dist/_headers`. Cloudflare sends these headers with every page: a content security policy that allows only the site's own files, plus `nosniff`, `no-referrer`, no framing, and no camera, microphone or location. |
| `.node-version` | Tells Cloudflare's build to use Node 22, which Astro needs. |
| `package.json` → `build` | `astro build` plus `scripts/check-budget.mjs`. If a page breaks a budget, the build fails, and so does the deploy. The live site then stays on the last good version. |

## 2. Tutorial: the one-time setup, step by step

This is how the site was connected on 17 December 2026. Repeat it only if you move the site to a new Cloudflare account. Dashboard labels change from time to time; if one differs, pick the nearest match.

### Step 1: Cloudflare account
1. Sign up at https://dash.cloudflare.com/sign-up. The free plan is enough.
2. Turn on two-factor login: profile icon (top right) › **Profile** › **Authentication**.

### Step 2: Start a new Worker from GitHub
1. In the left menu, open **Build › Compute › Workers & Pages**.
2. Press the blue **Create application** button (top right).
3. Choose **Import a repository** (the option that connects GitHub). Do not choose "Hello World" or a template.

### Step 3: Give Cloudflare access to this repository only
GitHub opens **Install Cloudflare Workers and Pages**.
1. "Where do you want to install": choose **danielkarasani**, your personal account. Do not choose the **Octapse** organization; the site does not live there.
2. Choose **Only select repositories** › **Select repositories** › `danielkarasani/octapse-site`. **Never** add `octapse` (the app).
3. Press **Install & Authorize**.
   - The app asks for *read* access to metadata, and *read and write* access to administration, checks, code, deployments and pull requests. It needs these to report build results; they cover only the selected repository.
   - GitHub's note "Also includes public repositories (read-only)" appears on every app install. Public repositories are readable by anyone anyway; the private app repository stays out of reach.

You can review or revoke this later at https://github.com/settings/installations › **Cloudflare Workers and Pages** › **Configure**.

### Step 4: Pick the repository
Back in Cloudflare, under **Select a repository**:
1. The account is `danielkarasani`.
2. Select `octapse-site` (✓).
3. Press **Next**.

### Step 5: Build settings
Under **Set up your application**:

| Field | Value |
|---|---|
| Project name | `octapse-site` (must equal `name` in `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` (Cloudflare's default; only used for preview builds) |
| Enable Preview builds | Optional. When on, each branch other than `main` gets its own preview address and uses build minutes. Only `main` is used, so off is simpler. |
| Root directory / path | empty (`/`) |
| Variables, API tokens | none |

### Step 6: Deploy
1. Press **Deploy**. The first build takes 1–2 minutes.
2. Open the address Cloudflare shows (`https://octapse-site.<your-subdomain>.workers.dev`).

## 3. Checking the live site

Do this after the first deploy, after a domain change, and after any change to `wrangler.jsonc` or `_headers`.

1. **Pages:**
   - `/`, `/features`, `/download`, `/migrate`, `/roadmap`, `/guides`, `/support`, `/privacy` and `/legal` open;
   - an unknown address (for example `/nope`) shows "`[[this-page]]` does not exist yet." with status 404;
   - `/features.html` redirects to `/features`.
2. **Nothing from elsewhere:** in the browser's developer tools (F12), use the **Network** tab and reload. Every request goes to the site's own address. Under **Application** › Cookies / Local storage there are none.
3. **Headers:** in **Network**, click the page itself › **Headers**. You should see `content-security-policy`, `x-frame-options: DENY`, `referrer-policy: no-referrer` and `x-content-type-options: nosniff`.
4. **Phone:** open the address on your phone. The download button should say "Download for Android".
5. **Both themes:** switch the system between light and dark; the site follows.

With a terminal, check the status codes and headers:

```bash
curl -sI https://octapse-site.octapse.workers.dev/ | grep -i "content-security\|x-frame"
```

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://octapse-site.octapse.workers.dev/nope
```

The first prints the headers; the second prints `404`.

Right after a deploy, Cloudflare can answer "not found" for a page for a few seconds while the new version spreads. Wait a minute and try again before you suspect a fault.

## 4. Everyday work

### Publish a change
1. Edit the files: text in `src/data/` and `src/pages/`, switches in `src/config/site.ts`, links in `src/data/releases.json`. Follow [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) and [BRIEF.md](BRIEF.md).
2. On your computer, run `npm run build`. It must pass.
3. Commit and push to `main`. The live site updates 1–2 minutes later.

To edit on github.com without a computer: open the file › pencil icon › **Commit changes**. Cloudflare still runs the build; if it fails, nothing changes on the live site (see "A build failed").

### See what Cloudflare did
In **Workers & Pages** › **octapse-site** you can see:
- **Deployments**: which version is live, from which commit;
- **Builds** (or the build entry under Deployments): the full build log of each push.

### A build failed
- The live site keeps the last good version.
- Open the failed build's log and read the last 20 lines.
  - `FAIL … JavaScript … > 5 kB`, `HTML + CSS … > 50 kB` or `loads from another host` comes from the budget check (BRIEF.md §4). Undo the change that broke it.
  - Any other error: run `npm run build` locally; it shows the same message.
- Fix it, then push again.

### Roll back to an earlier version
- **Dashboard:** **Workers & Pages** › **octapse-site** › **Deployments**. At an earlier version, choose **Rollback** (or **Deploy this version**).
- **Terminal**, after `npx wrangler login`:

```bash
npx wrangler deployments list
```

```bash
npx wrangler rollback
```

A rollback changes only the live site, not the repository. Fix the repository too, or the next push brings the problem back.

### Archived versions
Each redesign keeps the version before it, so it can be viewed or restored later.

| Version | Git name | Commit | Replaced by |
|---|---|---|---|
| v1 | tag `v1-claude-backup` | `61e356c` | later redesigns |
| v7 | tag `archive/v7` | `63a81c0` | v8 (PR #8) |
| v9 | commit only (tag `archive/v9` still to be created, see below) | `ea0bf4d` | v10 (PR #11, 18 Dec 2026) |

- **Look at an old version** without changing anything: `git checkout ea0bf4d`, then `npm install` and `npm run dev`. Return with `git checkout main`.
- **Name the v9 commit** (an AI session could not push tags): on github.com › **Releases** › **Draft a new release** › *Choose a tag* › type `archive/v9`, target commit `ea0bf4d`; or in a terminal:

```bash
git tag -a archive/v9 ea0bf4d -m "Archive of Octapse website v9 before the v10 redesign"
```

```bash
git push origin archive/v9
```

### Take the site offline for a while
Use **Workers & Pages** › **octapse-site** › **Settings** › **Domains & Routes**, and disable the `workers.dev` address. Re-enable it in the same place.

## 5. Costs: what is free, what is not

| Item | Cost | Note |
|---|---|---|
| Visits to the site | 0 | Static files on the free plan. The dashboard's "requests today / 100,000" counts server code, which this site has none of. |
| Builds | 0 | Workers Builds on the free plan has a monthly allowance of build minutes; one build takes about a minute. |
| `*.workers.dev` address | 0 | |
| Own domain | ~€10–40 a year | Bought from a domain seller, or through Cloudflare Registrar. |
| Paid add-ons | — | Never needed. Keep **Web Analytics**, **Zaraz**, **Rocket Loader** and any "inject script" feature **off**: they would add tracking or outside scripts and break the site's promise (BRIEF.md §4). |

The plan's research (in the app repository, `docs/marketing/WEBSITE.md` §3) was done on 23 November 2026. Check Cloudflare's current limits at https://developers.cloudflare.com/workers/platform/pricing/ before relying on them.

**One point to check for the privacy page:** Cloudflare adds `report-to` and `nel` headers (Network Error Logging) to every answer. With them, a visitor's browser may send a report to `a.nel.cloudflare.com` when a page *fails* to load. Successful loads send nothing (`success_fraction: 0`).
- The privacy page says the site "loads nothing from other sites". That stays true of the page itself, but the lawyer check (gate `legalDraft`) should cover this report.
- Once the site is on its own domain, turn this off if the domain's settings offer it (Network › Network Error Logging).

## 6. Your own domain (later)

1. **Buy the domain.**
   - Through Cloudflare: **Domains** › **Register domains**.
   - Or elsewhere: add it to Cloudflare under **Domains** › **Onboard a domain**, then change its nameservers at the seller to the two Cloudflare shows.
2. In **Workers & Pages** › **octapse-site** › **Settings** › **Domains & Routes**, choose **Add** › **Custom domain**. Enter the domain, for example `octapse.app`, and also `www.octapse.app` if wanted.
3. In this repository, set `url` in `src/config/site.ts` to the new address. That fixes the canonical links and the sitemap. Push.
4. Run §3 again on the new address. Look in the domain's settings for anything that adds scripts or requests, and keep it off.
5. **Launch day** (not before):
   - set `indexable: true` in `src/config/site.ts`;
   - check every gate in BRIEF.md §3;
   - push.

## 7. Security

- **Two-factor login** on both Cloudflare and GitHub.
- **Cloudflare's GitHub app** sees only `octapse-site`. Check at https://github.com/settings/installations.
- **Nobody else** gets Cloudflare account access unless needed. **Manage account** › **Members** shows who has it.
- **No secrets in this repository:**
  - no API tokens in `wrangler.jsonc`, in code or in commits;
  - the site needs no secrets at all.
  - For a manual deploy, `npx wrangler login` signs in through the browser.
- **No server code:** the site has none. If code is ever added (a `main` entry in `wrangler.jsonc`), it needs a review first: it would change the site's privacy and cost picture.

## 8. Troubleshooting

| Symptom | Likely cause | What to do |
|---|---|---|
| Push made, site unchanged | The build failed, or is still running | Check the build log (§4) |
| A page says "not found" right after a deploy | The new version is still spreading | Wait a minute, reload |
| Build error about the Node version | `.node-version` missing or changed | It must say `22` |
| Build error "Missing entry-point" or about `assets` | `wrangler.jsonc` was changed | Compare with this repository's history; the site needs only `name`, `compatibility_date` and `assets` |
| Styles look broken in an old browser | The colours use `light-dark()` (Safari 17.5+, Chrome 123+, Firefox 120+) | Expected for old browsers; the text stays readable |
| A page loads something from another site | A domain feature or a pasted embed | Remove it; `npm run build` fails on embeds in pages |

## 9. Links

Official documentation; not opened from this session on 17 Dec 2026, because Cloudflare's documentation site was blocked there:
- **Workers static assets:** https://developers.cloudflare.com/workers/static-assets/
  - routing (`html_handling`, `not_found_handling`): https://developers.cloudflare.com/workers/static-assets/routing/
  - the `_headers` file: https://developers.cloudflare.com/workers/static-assets/headers/
- **Workers Builds** (Git integration, build and deploy commands): https://developers.cloudflare.com/workers/ci-cd/builds/
- **Custom domains:** https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- **Rollbacks and versions:** https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/
- **Pricing and limits:** https://developers.cloudflare.com/workers/platform/pricing/ · https://developers.cloudflare.com/workers/platform/limits/
- **Wrangler configuration reference:** https://developers.cloudflare.com/workers/wrangler/configuration/
- **Astro on Cloudflare:** https://docs.astro.build/en/guides/deploy/cloudflare/
- **GitHub, reviewing installed apps:** https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps
- **Checking a security policy:** https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy

Checked another way: the settings in `wrangler.jsonc` against the schema shipped with Wrangler 4.175.0 (`wrangler deploy --dry-run`), and the routing, 404 page and headers in `wrangler dev` before the first deploy.
