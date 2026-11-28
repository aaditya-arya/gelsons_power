import type { Metadata } from "next";
import { PageIntro, CTA } from "@/components/site";
import { ClientDirectory } from "@/components/client-portfolio";
import { clients, clientSectors } from "@/lib/clients";
import { SITE_URL } from "@/lib/content";
import { safeJson } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Our Clients | Corporate, Banking, Government, Pharma & Healthcare",
  description:
    "Explore Gelsons Power Solutions' client portfolio across corporate, banking, government, pharma, hospitals and education. UPS and power solutions from Ahmedabad.",
  alternates: { canonical: "/our-clients/" },
  openGraph: {
    title: "Our client portfolio | Gelsons Power Solutions",
    url: "/our-clients/",
  },
};
export default function OurClients() {
  const identified = clients.filter((client) => client.name);
  return (
    <>
      <PageIntro
        label="Our clients"
        title="Our clients, across industries."
        description="Corporate offices, financial institutions, public-sector organisations, pharmaceutical companies, hospitals and education. Explore our client portfolio by sector."
      />
      <section className="client-directory-section">
        <div className="wrap">
          <ClientDirectory />
        </div>
      </section>
      <section className="client-sector-context">
        <div className="wrap">
          <h2>Power requirements vary. Continuity matters in every sector.</h2>
          <div>
            {clientSectors.map((sector) => (
              <article key={sector.id}>
                <h3>{sector.name}</h3>
                <p>{sector.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Gelsons Power Solutions client portfolio",
            url: `${SITE_URL}/our-clients/`,
            about: { "@id": `${SITE_URL}/#business` },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: identified.length,
              itemListElement: identified.map((client, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Organization",
                  name: client.name,
                  logo: SITE_URL + client.src,
                },
              })),
            },
          }),
        }}
      />
    </>
  );
}
