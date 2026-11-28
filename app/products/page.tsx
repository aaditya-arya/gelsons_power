import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro, ProductGrid, CTA } from "@/components/site";
import { catalogueProducts, catalogueCategories } from "@/lib/catalogue";
export const metadata: Metadata = {
  title: "UPS, Batteries, Stabilizers & Inverters in Ahmedabad",
  description:
    "Explore online UPS systems, SMF and tubular batteries, servo voltage stabilizers, inverters and isolation transformers from Gelsons Power Solutions.",
  alternates: { canonical: "/products/" },
};
export default function Products() {
  return (
    <>
      <PageIntro
        label="Products"
        title="UPS, batteries & power protection."
        description="Explore backup power and protection by category. Start with your equipment, connected load and the problem you need to solve."
      />
      <section className="section compact-top">
        <div className="wrap">
          <ProductGrid />
          <div className="catalogue-teaser">
            <div>
              <span className="eyebrow">THE FULL PICTURE</span>
              <h2>
                {catalogueProducts.length} listings.
                <br />
                {catalogueCategories.length} categories.
              </h2>
              <p>
                Explore the full product and service range, with individual
                specifications, photos and available brochures.
              </p>
            </div>
            <Link prefetch={false} className="button dark" href="/catalogue/">
              Browse the complete catalogue
            </Link>
          </div>
          <p className="fineprint">
            Product models, specifications, availability and warranty terms are
            confirmed during your enquiry. Images show products from the
            existing company catalogue.
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
