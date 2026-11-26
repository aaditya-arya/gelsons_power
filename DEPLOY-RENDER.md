# Publish Gelsons Power Solutions on Render

Repository: https://github.com/aaditya-arya/gelsons_power

This is a **Static Site**, with 190 pre-rendered HTML pages. It needs no database, running backend, or start command. Product updates require a Git push and rebuild.

## 1. Deploy the review website

1. Sign in at https://dashboard.render.com with the GitHub account that can access this repository.
2. Choose **New > Blueprint**. Connect GitHub if prompted and select `aaditya-arya/gelsons_power`. If the repository is missing, adjust the Render GitHub app's repository access.
3. Select branch `main` and the root `render.yaml`. Give the Blueprint a name such as `gelsons-power`.
4. When asked for `INDEXING_ENABLED`, enter `false`. This value is deliberately user-managed so later Blueprint syncs do not overwrite your launch choice.
5. Review the service: `runtime: static`, build command `npm ci --include=dev && npm run build`, publish directory `out`. No database should appear.
6. Choose **Deploy Blueprint**. Wait for the static site's deploy status to become **Live**, then open the actual `onrender.com` URL shown by Render. Its hostname depends on availability; do not assume it in advance.

Use a Blueprint so the 67 redirect rules are imported. **New > Static Site** also works, but its manual setup does not automatically import this repository's Blueprint routes.

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Repository | `aaditya-arya/gelsons_power` |
| Branch | `main` |
| Root directory | Leave blank (repository root) |
| Build command | `npm ci --include=dev && npm run build` |
| Publish directory | `out` |
| Start command | None |
| Node version | 22, from `.node-version` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.gelsonspower.in` |
| `INDEXING_ENABLED` | `false` for review, `true` at the public domain launch |

The review site is publicly accessible but asks search engines not to index it. This is not password protection. Canonicals deliberately point to the approved production domain rather than the temporary Render hostname.

## 2. Verify before changing DNS

- Open `/catalogue/`, `/catalogue/page/2/`, `/catalogue/online-ups/page/4/`, a product page and `/contact/` directly. Refresh each URL.
- Try search, filters, product galleries, menu, enquiry planner and call links on desktop and a phone.
- Check `/profile.html` redirects to `/about/` and `/online-ups.html` to `/catalogue/online-ups/`.
- Open `/sitemap.xml` and `/robots.txt`. Review robots must contain `Disallow: /`; rendered pages must contain `noindex`.
- A made-up product URL must return HTTP 404. Do not add a catch-all `/* -> /index.html` rewrite: this site has a separate HTML file per page.
- Confirm the business-owned phone number before launch. The current number, `079 4279 4168`, came from the previous IndiaMART-powered website and may be a routing number. Also confirm the address and flagged product specifications.

## 3. Connect the existing domain

1. Open the Static Site's **Settings > Custom Domains > Add Custom Domain**.
2. Add `www.gelsonspower.in`. Render also adds the root domain and redirects it to `www`.
3. At the client's DNS provider, apply the exact web DNS records shown by Render. Follow the provider-specific instructions rather than guessing the Render hostname or an IP address.
4. Preserve existing email records, including MX and mail-related TXT records. Do not replace all DNS records or change nameservers unnecessarily.
5. Return to Render and verify the domain. Wait for the domain and TLS certificate to be ready, then check HTTPS and the root-to-www redirect.
6. If the old website is managed by IndiaMART, confirm who controls DNS and domain renewal before the change. The GitHub/Render deployment alone does not move the domain.

## 4. Enable search indexing at launch

1. In the Static Site's **Environment**, confirm `NEXT_PUBLIC_SITE_URL=https://www.gelsonspower.in` and change `INDEXING_ENABLED` to `true`.
2. Save and rebuild/deploy. These values are embedded at build time; editing them without rebuilding does not change published HTML.
3. On the live domain, confirm `/robots.txt` allows `/`, page source has `index, follow`, and canonical links and sitemap URLs use the HTTPS www domain. No preview hostname should appear in canonicals.
4. Verify ownership in Google Search Console, submit `https://www.gelsonspower.in/sitemap.xml`, and inspect representative home, category, product and paginated URLs.
5. Run PageSpeed Insights and Google's Rich Results Test on the public site. Align the business name, address and phone with Google Business Profile. Monitor indexing, redirects, 404s and phone enquiries after launch.

## Future updates

Push to `main`; Render builds and deploys the changed source automatically when auto-deploy is enabled. Edit products in `lib/catalogue.json`, text and contact details in `lib/content.ts`, and redirect rules in both `render.yaml` and `lib/legacy-redirects.json` so local QA stays consistent. Keep stable product URLs when editing descriptions.

## If deployment fails

- **Repository missing:** grant Render's GitHub app access to this repository.
- **Publish directory missing:** use `out`, ensure the build command completes, and inspect the first build error.
- **Routes work only after visiting the homepage:** remove SPA catch-all rewrites and verify that the export contains the requested page's `index.html`.
- **Old URLs do not redirect:** verify the Blueprint was applied and the Static Site's Redirects/Rewrites settings contain the rules.
- **Site stays noindex:** set the environment variable to the exact lowercase string `true` and rebuild.
- **Wrong canonical domain:** correct `NEXT_PUBLIC_SITE_URL` and rebuild.

Official documentation: [Render static exports](https://render.com/docs/deploy-nextjs-app), [Blueprints](https://render.com/docs/infrastructure-as-code), [redirects](https://render.com/docs/redirects-rewrites), [custom domains](https://render.com/docs/custom-domains).
