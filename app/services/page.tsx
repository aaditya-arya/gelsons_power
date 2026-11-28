import type { Metadata } from "next";
import { PageIntro, CTA } from "@/components/site";
import { ServiceGrid } from "@/components/service-grid";
import { BlogLinks } from "@/components/blog-links";
import { services, SITE_URL } from "@/lib/content";
import { safeJson } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "UPS Servicing, Repair, AMC & Battery Replacement in Ahmedabad",
  description:
    "UPS servicing, fault repairs, annual maintenance contracts, battery replacement and rental enquiries in Ahmedabad. Call Gelsons Power Solutions on +91 85111 27348.",
  alternates: { canonical: "/services/" },
};
export default function Services() {
  return (
    <>
      <PageIntro
        label="Services"
        title="UPS service, repair & maintenance."
        description="Servicing, repairs, AMC, battery replacement and rental enquiries in Ahmedabad. Choose the support your equipment needs."
      />
      <section className="service-overview" aria-label="Our services">
        <div className="wrap"><ServiceGrid /></div>
      </section>
      <BlogLinks title="Questions about repairs, maintenance or replacement?" slugs={[
        "ups-beeping-continuously", "ups-servicing-what-is-checked", "ups-amc-what-is-included", "ups-battery-replacement-signs", "ups-rental-for-office-or-event",
      ]} />
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "UPS services in Ahmedabad",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.text,
                url: `${SITE_URL}${s.href}`,
                provider: { "@id": `${SITE_URL}/#business` },
                areaServed: { "@type": "City", name: "Ahmedabad" },
              },
            })),
          }),
        }}
      />
    </>
  );
}
