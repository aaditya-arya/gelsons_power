import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro, ProductGrid, CTA } from "@/components/site";
import { catalogueProducts, catalogueCategories } from "@/lib/catalogue";
import { ServiceGrid } from "@/components/service-grid";
import { BlogLinks } from "@/components/blog-links";
export const metadata: Metadata = {
  title: "Power Products, UPS Repair & Maintenance in Ahmedabad",
  description:
    "Explore UPS systems, batteries, stabilizers and inverters, alongside UPS servicing, repairs, AMC, battery replacement and rental enquiries in Ahmedabad.",
  alternates: { canonical: "/products/" },
};
export default function Products() {
  return (
    <>
      <PageIntro
        label="Products"
        title="Power products & UPS services."
        description="Find equipment for a new installation or support for the system you already use. Explore products, servicing, repairs, AMC, battery replacement and rentals."
      />
      <section className="section compact-top">
        <div className="wrap">
          <nav className="solutions-shortcuts" aria-label="Explore solutions">
            <a href="#power-products">Browse power products</a>
            <a href="#power-services">Browse UPS services</a>
            <Link prefetch={false} href="/catalogue/">View the complete catalogue</Link>
          </nav>
          <h2 id="power-products" className="solutions-subheading">UPS, batteries & power protection</h2>
          <ProductGrid />
          <div className="solutions-services" id="power-services">
            <h2 className="solutions-subheading">Service for the system you depend on</h2>
            <p className="solutions-service-intro">Choose a service to see the details, or call us to talk through the problem.</p>
            <ServiceGrid headingLevel={3} />
          </div>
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
      <BlogLinks title="Not sure what to choose? Start with your question." slugs={[
        "how-much-ups-backup-do-i-need", "stabilizer-or-ups-for-power-cuts", "inverter-battery-backup-low",
      ]} />
      <CTA />
    </>
  );
}
