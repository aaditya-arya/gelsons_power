import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/site";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { RequirementBuilder } from "@/components/requirement-builder";
import { catalogueProducts, catalogueCategories } from "@/lib/catalogue";
import { phone, email, address, mapUrl, mapEmbedUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Gelsons Power Solutions | Kathwada, Ahmedabad",
  description:
    "Call +91 85111 27348, WhatsApp +91 85111 27347 or email gelsonspower.ahm@gmail.com. Find Gelsons Power Solutions at Gopal Charan Industrial Globe, Kathwada, Ahmedabad.",
  alternates: { canonical: "/contact/" },
};
export default function Contact() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Contact Gelsons Power Solutions."
        description="Talk to us about UPS systems, batteries, power protection or service. Find our team in Kathwada, Ahmedabad."
      />
      <section className="contact-direct-section">
        <div className="wrap contact-direct-grid">
          <div className="contact-direct-card">
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Phone size={22} />
              </span>
              <div>
                <h2>Call our team</h2>
                <a className="contact-primary-number" href={phone.href}>
                  {phone.display}
                </a>
                <p>Product, service and quotation enquiries.</p>
              </div>
            </div>
            <div className="contact-detail">
              <span
                className="contact-detail-icon contact-whatsapp-icon"
                aria-hidden="true"
              >
                <Phone size={22} />
              </span>
              <div>
                <h2>Message on WhatsApp</h2>
                <WhatsAppLink />
                <p>Share your equipment details or requirement.</p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Mail size={22} />
              </span>
              <div>
                <h2>Email</h2>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MapPin size={22} />
              </span>
              <div>
                <h2>Visit us in Kathwada</h2>
                <address>{address}</address>
                <a
                  className="text-link"
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
                <p>Please call before visiting.</p>
              </div>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src={mapEmbedUrl}
              title="Gelsons Power Solutions location at Gopal Charan Industrial Globe, Kathwada, Ahmedabad"
              width="640"
              height="480"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div>
              <span>
                <MapPin size={17} /> Gopal Charan Industrial Globe, Road No. 5
              </span>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="optional-planner-section">
        <div className="wrap">
          <details className="optional-planner">
            <summary>
              Prepare a call brief{" "}
              <span>Optional tool. Your entries stay in your browser.</span>
            </summary>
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
          </details>
        </div>
      </section>
    </>
  );
}
