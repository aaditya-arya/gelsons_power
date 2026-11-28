# SEO and launch notes

## Implemented

- 212 pre-rendered canonical HTML pages: the original 15-page structure, full catalogue index, 30 category pages, 128 individual product/service pages, a visitor sitemap, the client portfolio, 15 additional catalogue pagination URLs, a blog directory and 20 long-form articles. Each has titles, descriptions, canonical URLs, one H1 and descriptive internal links.
- LocalBusiness schema using the supplied company name, facility address, logo and phone. BreadcrumbList schema on product/category pages; Product or Service schema on individual listings; CollectionPage/ItemList on catalogue categories; Article schema on guides. No invented offers, stock status or reviews.
- Generated sitemap.xml, including product image URLs, and robots.txt. The visitor sitemap at `/site-map/` links every listing in the server-rendered HTML. Catalogue pagination uses real `/page/n/` links and self-referencing canonicals; search/filter state stays local. Useful content is present in HTML before client JavaScript runs.
- Added equipment selection guidance, service enquiry checklists and contextual internal links. Product cards appear beside a desktop category sidebar, with a collapsed category picker on smaller screens. Twelve listings per page avoid an excessively long results page.
- Render permanent redirects for all 30 audited category URLs and six principal legacy URLs, plus 31 page-one aliases and six official .com legacy paths. The source-page category structure is preserved under `/catalogue/`. A full Search Console inventory of indexed aliases and inbound links is still required before switching domains.
- Responsive layout, keyboard focus, skip link, labelled controls, native FAQ disclosures and reduced-motion support.
- Larger navigation/footer and product text, client-side internal links, a hydration loading screen, navigation progress and route/content transitions. Loading feedback adds no artificial delay; the site remains usable without JavaScript.
- Local images and fonts, explicit image dimensions, lazy-loaded images below the fold, high-priority hero image and social sharing artwork.
- Official contact information, an embedded location map, a floating WhatsApp link and a six-sector client portfolio with source-backed logos. No invented reviews or ratings.
- Twenty distinct articles answer ordinary inverter, UPS, battery, stabilizer, servicing, AMC and rental questions. They contain original explanations, manufacturer references, contextual product/service links, related articles and BlogPosting metadata. The blog directory, resources, services, footer and HTML/XML sitemaps provide crawlable entry points. Query research is qualitative; no search volume or ranking promise is implied.
- Phone-first enquiries. The requirement planner stays in the browser and does not collect or transmit personal information.

## Production launch checklist

Review builds deliberately use `noindex, nofollow` and disallow crawling. The new Render website is separate from the existing `.in` site. Keep indexing disabled while reviewing it; a custom domain is optional.

1. Leave `NEXT_PUBLIC_SITE_URL` unset to use the site's own `RENDER_EXTERNAL_URL`, or set it to a new approved custom domain. Do not point it to the existing `.in` site for this separate deployment. Set `INDEXING_ENABLED=true` when ready for indexing. Rebuild and deploy; inspect actual rendered canonicals, robots metadata, sitemap and robots.txt.
2. Calls use +91 85111 27348 and WhatsApp uses +91 85111 27347, confirmed by the client on 28 November 2026. The official email is gelsonspower.ahm@gmail.com. Keep these consistent with Google Business Profile.
3. Confirm the facility address, founding year, registrations and service availability with the client. The site uses the facility address rather than the residential registered office. Dealership authorisations, customer logos, prices and model specifications need current evidence before adding them.
4. If an eventual migration of the old website is requested, inventory indexed and inbound-linked old URLs using Search Console and the existing sitemap. Add exact permanent redirects to matching pages. The current separate deployment does not move the old domain. If the new build later replaces gelsonspower.com, preserve its indexed /our-clients URL and apply the official .com redirect rules before launch.
5. Use Render's HTTPS address, or optionally connect a new custom domain. For a custom domain, pick a www/non-www canonical origin, redirect the other and retain existing email DNS records.
6. Verify Google Search Console ownership, submit the canonical sitemap and inspect representative pages. Align the name, address and phone with Google Business Profile. Monitor crawl errors and redirects after launch.
7. Test the final public site on phones, keyboard navigation and actual call links. Run Lighthouse/Core Web Vitals and Google's Rich Results Test. This build makes no claim of a measured Lighthouse score or guaranteed ranking.
8. Replace or confirm flagged catalogue specifications, supply current brochures and confirm pricing, availability and warranty terms. The source audit and review files retain the original evidence.

## Sources

- Official company website: https://gelsonspower.com/
- Official client portfolio: https://gelsonspower.com/our-clients
- Official contact details and map: https://gelsonspower.com/contact


- Existing profile and supplied screenshots: https://www.gelsonspower.in/profile.html
- Existing contact page: https://www.gelsonspower.in/enquiry.html
- Photos and product catalogue: `asset-sources.json`, `scripts/fetch-assets.py`.
- UPS selection reference: https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/ups-sizing-guide.html
- Battery safety reference: https://www.se.com/us/en/faqs/FA415454/

No fabricated ratings, testimonials, statistics, certifications, response times or customer endorsements have been added.

## Verification

`npx tsc --noEmit` checks types. `npm run build` exports the production HTML, assets, sitemap and robots.txt to out/. With npm run preview running, `python scripts/check-site.py http://127.0.0.1:5181` checks rendered pages, metadata, headings, schema, local assets, internal links, sitemap, preview indexing guard, 404 and representative legacy redirects. The script expects preview indexing to be disabled; pass --indexing-enabled when checking the final production configuration. See DEPLOY-RENDER.md for deployment and DNS instructions.
