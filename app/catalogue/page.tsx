import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, SectionLabel, CTA, Faq } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { CatalogueSidebar } from "@/components/catalogue-sidebar";
import { SelectionAdvice } from "@/components/selection-advice";
import {
  catalogueCategories,
  catalogueGroups,
  catalogueProducts,
  productCards,
  safeJson,
  catalogueBreadcrumb,
} from "@/lib/catalogue";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePage,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
import { SITE_URL } from "@/lib/content";
type Props = { searchParams: Promise<{ page?: string | string[] }> };
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const page = cataloguePage(
    (await searchParams).page,
    catalogueProducts.length,
  );
  return {
    title: `UPS, Battery & Power Equipment Catalogue${page && page > 1 ? ` - Page ${page}` : ""}`,
    description: `Browse UPS systems, batteries, inverters, stabilizers and transformers from Gelsons Power Solutions in Ahmedabad.${page && page > 1 ? ` Catalogue page ${page}.` : " Compare models and specifications."}`,
    alternates: { canonical: cataloguePageHref("/catalogue/", page || 1) },
  };
}
export default async function Catalogue({ searchParams }: Props) {
  const page = cataloguePage(
    (await searchParams).page,
    catalogueProducts.length,
  );
  if (!page) notFound();
  const shown = catalogueProducts.slice(
    (page - 1) * CATALOGUE_PAGE_SIZE,
    page * CATALOGUE_PAGE_SIZE,
  );
  const url = SITE_URL + cataloguePageHref("/catalogue/", page);
  return (
    <>
      <section className="catalogue-heading">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Product catalogue" }]} />
          <SectionLabel>POWER SOLUTIONS IN AHMEDABAD</SectionLabel>
          <h1>Find the power solution you need.</h1>
          <p>
            Compare {catalogueProducts.length} product and service listings
            across {catalogueCategories.length} categories. Search by brand,
            model or capacity, or choose a category to narrow your options.
          </p>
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
