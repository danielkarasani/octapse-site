# Deploying to Cloudflare

The site deploys as a **Cloudflare Worker with static assets**: no server code, only the files in `dist/`.
- `wrangler.jsonc` holds the settings.
- `public/_headers` holds the security headers.
- `.node-version` pins Node 22 for the build.

Once connected, every push to `main` rebuilds and redeploys the site.

The steps below follow Cloudflare's dashboard as of late 2026. If a label differs, look for the nearest match.

## 1. One-time setup (about 10 minutes)

1. **Create a Cloudflare account** at dash.cloudflare.com, and turn on two-factor login (Profile › Authentication).
2. Open **Workers & Pages**, choose **Create**, then **Import a repository** (on the Workers tab; it may read "Connect to Git").
3. **Connect GitHub.**
   - Cloudflare asks to install its GitHub app.
   - Choose **Only select repositories** and pick `danielkarasani/octapse-site` only.
   - Never give it the app repository.
4. **Pick `octapse-site`** and fill in:

   | Field | Value |
   |---|---|
   | Project name | `octapse-site` (must match `name` in `wrangler.jsonc`) |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory | leave empty (`/`) |

5. **Press Deploy.** After about a minute, the site is live at `https://octapse-site.<your-account-subdomain>.workers.dev`.

## 2. Check the live site

- Open `/`, `/features`, `/download` and an unknown path. The unknown path shows the `[[this-page]]` page.
- In the browser's developer tools (Network tab):
  - every request goes to the site's own address;
  - no cookies are set.
- The site stays hidden from search engines until launch: every page says `noindex` and `robots.txt` disallows crawling. Change `indexable` in `src/config/site.ts` on launch day.

## 3. Your own domain (later)

1. Add the domain to Cloudflare (Websites › Add a domain) and switch its nameservers as Cloudflare shows.
2. In **Workers & Pages › octapse-site › Settings › Domains & Routes**, choose **Add › Custom domain** and enter it.
3. Put the domain in `src/config/site.ts` → `url`, so canonical links and the sitemap use it. Push.
4. Check again (step 2) on the new domain. Domain settings can add requests, for example analytics or "Rocket Loader". Keep those off.

## 4. What costs money

- Nothing on the free plan:
  - requests to static assets are free;
  - Workers Builds includes free build minutes each month (WEBSITE.md §3 in the app repository).
- Never turn on Cloudflare **Web Analytics**, Zaraz or any script injection. The site promises no tracking (BRIEF.md §4).

## 5. Deploy by hand (optional)

From a computer with Node 22:

```bash
npm install
npm run build
npx wrangler login
npx wrangler deploy
```
