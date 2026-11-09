# Gelsons Power Solutions

Responsive, server-rendered business website built with React, TypeScript and Vinext. Includes five product category pages, service information, company profile, three buying guides and a phone-first requirement planner.

## Run locally

Requires Node.js 22.13+.

```powershell
npm install
npm run dev
```

Open the Local URL printed by the server, normally `http://localhost:3000`.

```powershell
npx tsc --noEmit
npm run build
python scripts/check-site.py http://127.0.0.1:3000
```

## Editing

- `lib/content.ts`: contact details, categories, services, FAQs and guides.
- `app/page.tsx`: homepage.
- `app/globals.css`: responsive styles and self-hosted fonts.
- `components/site.tsx`: shared navigation, footer and sections.
- `components/requirement-builder.tsx`: local call brief tool. It does not submit an enquiry.
- `public/images/`: existing company photos; provenance in `asset-sources.json`.
- `next.config.ts`: permanent legacy URL redirects.
- `.openai/hosting.json`: private Sites identity and deployment configuration.

Read [SEO-LAUNCH.md](SEO-LAUNCH.md) before the domain switch. The private review copy has indexing disabled. No change has been made to the existing website or DNS. No email, WhatsApp integration or callback service is configured.
