import type { Metadata } from "next";
import { PageIntro, CTA } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import {
  catalogueCategories,
  catalogueGroups,
  catalogueProducts,
  productCards,
} from "@/lib/catalogue";
export const metadata: Metadata = {
  title: "Complete UPS, Battery & Power Equipment Catalogue",
  description:
    "Browse the complete Gelsons Power Solutions catalogue: UPS, inverter and industrial batteries, stabilizers, inverters, transformers, capacitors, repairs and rental.",
  alternates: { canonical: "/catalogue/" },
};
export default function Catalogue() {
  return (
    <>
      <PageIntro
        label="Complete catalogue"
        title="Every requirement. A place to start."
        description={`Browse ${catalogueProducts.length} product and service listings across ${catalogueCategories.length} categories. Search by brand, model or capacity, then explore the details before calling.`}
      />
      <section className="section compact-top">
        <div className="wrap">
          <div className="catalogue-category-directory">
            <h2>Browse by category</h2>
            <div>
              {catalogueCategories.map((c) => (
                <a key={c.slug} href={`/catalogue/${c.slug}/`}>
                  {c.name}
                  <span>{c.productIds.length}</span>
                </a>
              ))}
            </div>
          </div>
          <CatalogueBrowser
            items={productCards(catalogueProducts)}
            categories={catalogueCategories}
            groups={catalogueGroups}
          />
        </div>
      </section>
      <CTA />
    </>
  );
}
