# Gelsons Power Solutions

Responsive, server-rendered business website built with React, TypeScript and Vinext. Includes five solution-family pages, a searchable catalogue with 30 categories and 128 individual product/service listings, service information, company profile, three buying guides and a phone-first requirement planner.

## Run locally

Requires Node.js 22.13+.

```powershell
npm install
npm run dev
```

Open the Local URL printed by the server, normally `http://127.0.0.1:5173/`. Keep the terminal running while using the website; `Ctrl+C` stops the server.

If another project is using port 5173, run `npm run dev -- --port 5181` and open `http://127.0.0.1:5181/` instead.

On startup, Vite may scan and bundle dependencies, especially after a configuration or dependency change. Once the Local URL appears, open it in your browser. The first page request also compiles development modules; subsequent requests are faster. `Sites local sign-in` is the local preview identity and does not require you to sign in.

Run these checks in a second terminal while the development server is running:

```powershell
npx tsc --noEmit
python scripts/check-site.py http://127.0.0.1:5173
```

To create the production build, stop the development server and run `npm run build`.

## Editing

- `lib/content.ts`: contact details, categories, services, FAQs and guides.
- `lib/catalogue.json`: complete imported catalogue, specifications, image galleries, indicative prices and source references.
- `lib/catalogue.ts`: catalogue helpers, category descriptions and navigation groups.
- `CATALOGUE-MIGRATION.md`: source inventory, coverage and details requiring confirmation.
- `catalogue-audit.json` and `catalogue-review.json`: source evidence and flagged conflicts.
- `app/catalogue/` and `app/product/`: searchable listing/category pages and individual product/service pages.
- `components/product-menu.tsx`: complete product navigation; mobile categories live in `components/mobile-nav.tsx`.
- `app/page.tsx`: homepage.
- `app/globals.css`: responsive styles and self-hosted fonts.
- `app/refinements.css`: larger typography, responsive catalogue/sidebar, loading and motion.
- `components/catalogue-sidebar.tsx`: category navigation on desktop and phones.
- `lib/catalogue-pagination.ts`: 12 listings per page and crawlable page URLs.
- `app/site-map/page.tsx` and `app/sitemap.ts`: visitor directory and XML/image sitemap.
- `lib/selection-advice.ts`: buying and service guidance for each solution group.
- `components/site.tsx`: shared navigation, footer and sections.
- `components/requirement-builder.tsx`: local call brief tool. It does not submit an enquiry.
- `public/images/`: existing company photos; provenance in `asset-sources.json`.
- `next.config.ts`: permanent legacy URL redirects.
- `.openai/hosting.json`: private Sites identity and deployment configuration.

Read [SEO-LAUNCH.md](SEO-LAUNCH.md) before the domain switch. The private review copy has indexing disabled. No change has been made to the existing website or DNS. No email, WhatsApp integration or callback service is configured.

## Refreshing source data

The audit/import scripts are migration tools, not a live sync. Review changes and URL stability before rerunning against production. `scripts/audit-catalogue.py` requires BeautifulSoup (`python -m pip install beautifulsoup4`). Run the audit, then `scripts/import-catalogue.py` and `node scripts/optimize-catalogue.mjs`. Source snapshots and original downloaded images remain in ignored `.sites-runtime/`; optimised images are saved under `public/images/catalogue/`.

The 92 original brochure URLs return an IndiaMART sign-in page during checks, so the site offers brochure requests by phone. Original URLs remain in the audit data. Ten product video links and 53 minimum-order details are retained. Prices are marked indicative; conflicting topology, phase and brand fields are withheld until confirmed.
