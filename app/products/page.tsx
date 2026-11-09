import type { Metadata } from "next";
import { PageIntro, ProductGrid, CTA } from "@/components/site";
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
        title="The right power. For your purpose."
        description="Explore backup power and protection by category. Start with your equipment, connected load and the problem you need to solve."
      />
      <section className="section compact-top">
        <div className="wrap">
          <ProductGrid />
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
