# Gelsons Power Solutions

Responsive business website built with Next.js, React and TypeScript, exported as HTML for Render Static Sites. Includes five solution-family pages, a searchable catalogue with 30 categories and 128 individual product/service listings, service information, company profile, three buying guides, 20 practical blog articles and a phone-first requirement planner. No database is required.

## Run locally

Requires Node.js 22.13+.

```powershell
npm install
npm run dev
```

Open the Local URL printed by the server, normally `http://127.0.0.1:5173/`. Keep the terminal running while using the website; `Ctrl+C` stops the server.

If another project is using port 5173, run `npm run dev -- --port 5181` and open `http://127.0.0.1:5181/` instead.

The development server compiles routes on demand. Production serves prebuilt files without a framework server.

## Build and verify

Stop the development server, then build and preview the exported files:

```powershell
npm run build
npm run preview
```

The build creates `out/` with 212 canonical HTML pages, sitemap.xml, robots.txt, fonts and images. The preview serves those actual files at `http://127.0.0.1:5181/`, including the Render redirects. It does not start a framework server.

Run these checks in a second terminal while the preview is running:

```powershell
npx tsc --noEmit
python scripts/check-site.py http://127.0.0.1:5181
```

For an explicitly indexable production build, set `NEXT_PUBLIC_SITE_URL` and `INDEXING_ENABLED=true` before building, then add `--indexing-enabled` to the verification command. Environment changes require a rebuild because the output is static.

## Deploy to Render

Follow [DEPLOY-RENDER.md](DEPLOY-RENDER.md). Use **New > Blueprint** with this repository so Render applies `render.yaml`, including every legacy URL redirect. The first review deployment should use `INDEXING_ENABLED=false`; enable it when the custom domain is ready. Render publishes `out/` directly and needs no start command.

## Editing

- `lib/content.ts`: contact details, categories, services, FAQs and guides.
- `lib/blog-posts.json`: the 20 long-form articles, related links, concise SEO titles and contextual service/product destinations.
- `lib/blog.ts`: blog topics, source references, publication date and article word counts.
- `blog-research.json`: qualitative search-intent research and plain-language query examples. It does not contain measured search-volume data.
- `app/blog/`: static blog directory and individual article routes, with mobile contents lists, source notes, metadata, BlogPosting and breadcrumb schema.
- `lib/catalogue.json`: complete imported catalogue, specifications, image galleries, indicative prices and source references.
- `lib/catalogue.ts`: catalogue helpers, category descriptions and navigation groups.
- `CATALOGUE-MIGRATION.md`: source inventory, coverage and details requiring confirmation.
- `catalogue-audit.json` and `catalogue-review.json`: source evidence and flagged conflicts.
- `app/catalogue/` and `app/product/`: searchable listing/category pages and individual product/service pages.
- `components/product-menu.tsx`: complete product navigation; mobile categories live in `components/mobile-nav.tsx`.
- `app/page.tsx`: homepage.
- `app/globals.css`: responsive styles and self-hosted fonts.
- `app/refinements.css`: larger typography, responsive catalogue/sidebar, loading and motion.
- `app/experience-polish.css`: transparent-to-white header, rotating search hints, linked service cards and white footer, including mobile layouts and reduced-motion support.
- `app/mobile-experience.css`: compact phone layouts, two-column solution tiles, horizontal catalogue cards, smaller product galleries, touch targets and safe-area spacing. The homepage has six labelled client logo rows, each containing only that sector's organisations; the full client directory retains its filters.
- `app/home-hero.css` and `components/hero-background.tsx`: three generated backgrounds for UPS equipment, inverter batteries and power maintenance, with stable white text, responsive crops and gentle crossfades. Reduced-motion preferences keep the first scene still. Optimized images are in `public/images/hero/`; the built-in imagegen prompts and provenance are recorded in `hero-image-prompts.json`. The imagery is illustrative and does not depict Gelsons premises or specific supplied models.
- `components/catalogue-browser.tsx`: search aligns the input below the sticky header on focus and typing, and realigns when the phone keyboard changes the visual viewport. Existing filter selections remain intact; open filter/category panels collapse to make room for results.
- `components/mobile-contact-bar.tsx`: persistent mobile Call/WhatsApp actions, hidden while the menu or an input is active. Individual product enquiries include the product name in the WhatsApp message.
- `components/catalogue-sidebar.tsx`: category navigation on desktop and phones.
- `lib/catalogue-pagination.ts`: 12 listings per page and crawlable page URLs.
- `app/site-map/page.tsx` and `app/sitemap.ts`: visitor directory and XML/image sitemap.
- `lib/selection-advice.ts`: buying and service guidance for each solution group.
- `components/site.tsx`: shared navigation, footer and sections.
- `components/service-grid.tsx`: shared clickable service cards for the services and products/solutions pages; destinations are in `lib/content.ts`.
- `components/scroll-header.tsx`: changes the header background after scrolling 30% of the viewport height; open navigation menus always use a white surface.
- `components/requirement-builder.tsx`: local call brief tool. It does not submit an enquiry.
- `public/images/`: existing company photos; provenance in `asset-sources.json`.
- `next.config.ts`: static export configuration.
- `render.yaml` and `lib/legacy-redirects.json`: Render deployment and 73 matching permanent redirects.
- `scripts/serve-static.mjs`: local verification server for the exported files.
- `.openai/hosting.json`, `vite.config.ts` and `worker/`: retained configuration from the earlier private Sites preview; the Render build does not use them.

Read [SEO-LAUNCH.md](SEO-LAUNCH.md) before the domain switch. Review builds have indexing disabled by default. No change has been made to the existing website or DNS. Direct email, a WhatsApp link and the official location map are included. No contact form submission or callback service is configured.

## Official company information

The official company site is https://gelsonspower.com/; the .in site is the IndiaMART catalogue source. Calls use +91 85111 27348 and WhatsApp uses +91 85111 27347, confirmed by the client on 28 November 2026. The email and original map embed come from the official contact page. Client logo provenance is in asset-sources.json; official-site-audit.json records unreadable names and the recovered source image. The 54-logo portfolio is available at /our-clients/ and on the homepage.

## Refreshing source data

The audit/import scripts are migration tools, not a live sync. Review changes and URL stability before rerunning against production. `scripts/audit-catalogue.py` requires BeautifulSoup (`python -m pip install beautifulsoup4`). Run the audit, then `scripts/import-catalogue.py` and `node scripts/optimize-catalogue.mjs`. Source snapshots and original downloaded images remain in ignored `.sites-runtime/`; optimised images are saved under `public/images/catalogue/`.

The 92 original brochure URLs return an IndiaMART sign-in page during checks, so the site offers brochure requests by phone. Original URLs remain in the audit data. Ten product video links and 53 minimum-order details are retained. Prices are marked indicative; conflicting topology, phase and brand fields are withheld until confirmed.
