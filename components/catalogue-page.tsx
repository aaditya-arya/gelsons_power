import type { Metadata } from "next";
import { Breadcrumbs, SectionLabel, CTA, Faq } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { CatalogueSidebar } from "@/components/catalogue-sidebar";
import { SelectionAdvice } from "@/components/selection-advice";
import {
  catalogueCategories,
  catalogueGroups,
  catalogueProducts,
  menuGroups,
  productCards,
  safeJson,
  catalogueBreadcrumb,
} from "@/lib/catalogue";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
import { SITE_URL } from "@/lib/content";
export function catalogueMetadata(page: number): Metadata {
  return {
    title: `UPS, Battery & Power Equipment Catalogue${page > 1 ? ` - Page ${page}` : ""}`,
    description: `Browse UPS systems, batteries, inverters, stabilizers and transformers from Gelsons Power Solutions in Ahmedabad.${page > 1 ? ` Catalogue page ${page}.` : " Compare models and specifications."}`,
    alternates: { canonical: cataloguePageHref("/catalogue/", page) },
  };
}
export function CataloguePage({ page = 1 }: { page?: number }) {
  const shown = catalogueProducts.slice(
    (page - 1) * CATALOGUE_PAGE_SIZE,
    page * CATALOGUE_PAGE_SIZE,
  );
  const url = SITE_URL + cataloguePageHref("/catalogue/", page);
  return (
    <>
      <section className="catalogue-heading compact-catalogue-heading">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Product catalogue" }]} />
          <div className="catalogue-heading-row">
            <h1>Product catalogue</h1>
            <p>
              {catalogueProducts.length} products & services across{" "}
              {catalogueCategories.length} categories
            </p>
          </div>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="wrap catalogue-layout">
          <CatalogueSidebar />
          <div className="catalogue-main">
            <CatalogueBrowser
              key={page}
              items={productCards(catalogueProducts)}
              categories={catalogueCategories}
              groups={catalogueGroups}
              menuGroups={menuGroups}
              initialPage={page}
              basePath="/catalogue/"
              heading="Products & services"
            />
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <SelectionAdvice />
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-layout">
          <div>
            <SectionLabel>BEFORE YOU CALL</SectionLabel>
            <h2>Product questions, answered.</h2>
            <p className="section-copy">
              Use the catalogue to compare the published details, then confirm
              the exact configuration with our team.
            </p>
          </div>
          <Faq
            items={[
              {
                q: "How do I choose between UPS, batteries and voltage protection?",
                a: "Start with the problem you want to solve: power backup, a battery replacement or voltage regulation. A UPS or inverter enquiry needs your load and runtime requirement. A battery enquiry needs system compatibility details. For voltage protection, share the supply conditions and equipment rating.",
              },
              {
                q: "Are the catalogue prices current quotations?",
                a: "Listed prices are indicative. Call to confirm the exact model and configuration, applicable taxes, delivery, installation and availability. A different battery bank or service scope can change the quotation.",
              },
              {
                q: "Can I discuss repairs, maintenance or a UPS rental?",
                a: "Yes. The catalogue includes repair, AMC and rental listings. Keep your equipment make, model, site location and requirement ready. Confirm availability, service scope, timing and charges by phone.",
              },
              {
                q: "Where is Gelsons Power Solutions based?",
                a: "Gelsons Power Solutions is based in Kathwada, Ahmedabad, Gujarat. Call before visiting to confirm the location and discuss the equipment or service you need.",
              },
            ]}
          />
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `Power equipment catalogue${page > 1 ? ` - Page ${page}` : ""}`,
            url,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: shown.length,
              itemListElement: shown.map((p, i) => ({
                "@type": "ListItem",
                position: (page - 1) * CATALOGUE_PAGE_SIZE + i + 1,
                name: p.name,
                url: `${SITE_URL}/product/${p.slug}/`,
              })),
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson(
            catalogueBreadcrumb([
              { name: "Home", url: SITE_URL + "/" },
              { name: "Catalogue", url },
            ]),
          ),
        }}
      />
    </>
  );
}
