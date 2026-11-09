import type { Metadata } from "next";
import { Phone, ArrowUpRight, MapPin } from "lucide-react";
import { PageIntro, SectionLabel } from "@/components/site";
import { RequirementBuilder } from "@/components/requirement-builder";
import { catalogueProducts, catalogueCategories } from "@/lib/catalogue";
import { phone, address, mapUrl } from "@/lib/content";
export const metadata: Metadata = {
  title: "Contact Gelsons Power Solutions in Ahmedabad",
  description:
    "Call 079 4279 4168 for UPS, battery, stabilizer and service enquiries. Find Gelsons Power Solutions in Kathwada, Ahmedabad.",
  alternates: { canonical: "/contact/" },
};
export default function Contact() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Let’s talk power."
        description="A new system, a replacement battery or equipment that needs attention. Start with a direct conversation."
      />
      <section className="section compact-top">
        <div className="wrap contact-layout">
          <div>
            <div className="call-panel">
              <span className="round-icon">
                <Phone size={24} />
              </span>
              <SectionLabel>CALL GELSONS</SectionLabel>
              <h2>
                Real questions.
                <br />A direct conversation.
              </h2>
              <p>
                Speak with our team about your product or service requirement.
              </p>
              <a className="contact-number" href={phone.href}>
                {phone.display}
                <ArrowUpRight size={25} />
              </a>
              <p className="fineprint">
                Tap to call on your phone, or dial the number above.
              </p>
            </div>
            <div className="address-panel">
              <MapPin size={24} />
              <h3>Find us in Ahmedabad.</h3>
              <p>{address}</p>
              <a
                className="text-link"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
              <p className="fineprint">Please call to confirm a visit.</p>
            </div>
          </div>
          <RequirementBuilder
            itemOptions={catalogueProducts.map((p) => ({
              slug: p.slug,
              name: p.name,
              variant: p.variant,
            }))}
            categoryOptions={catalogueCategories.map((c) => ({
              slug: c.slug,
              name: c.name,
            }))}
          />
        </div>
      </section>
    </>
  );
}
