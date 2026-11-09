import type { Metadata } from "next";
import { PageIntro, SectionLabel, CTA } from "@/components/site";
export const metadata: Metadata = {
  title: "About Our Power Solutions Company in Ahmedabad",
  description:
    "Established in 2021, Gelsons Power Solutions is based in Kathwada, Ahmedabad. Learn about our power products, facilities and company registrations.",
  alternates: { canonical: "/about/" },
};
export default function About() {
  return (
    <>
      <PageIntro
        label="About us"
        title="Built around the power you need."
        description="We are Gelsons Power Solutions. An Ahmedabad-based business bringing together backup power, voltage protection and support."
      />
      <section className="section compact-top">
        <div className="wrap about-layout">
          <div className="about-photo">
            <img
              src="/images/facility.jpg"
              alt="Gelsons Power Solutions facility in Kathwada, Ahmedabad"
              width="800"
              height="620"
            />
            <div className="photo-corner">
              <span>OUR HOME BASE</span>
              <strong>Kathwada, Ahmedabad.</strong>
            </div>
          </div>
          <div className="about-copy">
            <SectionLabel>OUR COMPANY</SectionLabel>
            <h2>
              A practical approach.
              <br />A personal conversation.
            </h2>
            <p>
              Established in 2021, Gelsons Power Solutions manufactures, trades
              and exports power equipment, including UPS systems, batteries,
              servo voltage stabilizers, transformers and inverters.
            </p>
            <p>
              Led by Alpesh Jogani, our business brings product supply and
              service enquiries together. We focus on understanding the
              equipment, application and backup requirements behind each
              enquiry.
            </p>
            <p>
              Our goal is straightforward: clear conversations, suitable
              products and transparent business dealings.
            </p>
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap two-column">
          <div>
            <SectionLabel>COMPANY AT A GLANCE</SectionLabel>
            <h2>
              Know who
              <br />
              you’re working with.
            </h2>
            <p className="section-copy">
              Company details drawn from our existing business profile.
            </p>
          </div>
          <dl className="facts">
            {[
              ["Established", "2021"],
              ["Company name", "Gelsons Power Solutions"],
              ["Leadership", "Alpesh Jogani"],
              ["Business structure", "Partnership"],
              ["GST number", "24AAXFG0898B1Z5"],
              ["Import Export Code", "AAXFG0898B"],
              ["Udyam registration", "UDYAM-GJ-01-0099055"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <SectionLabel>BEHIND THE SOLUTIONS</SectionLabel>
              <h2>
                A closer look
                <br />
                at our facilities.
              </h2>
            </div>
            <p>
              Real images from our company profile, showing storage, packaging
              and power equipment.
            </p>
          </div>
          <div className="gallery">
            {[
              ["battery-installation.jpg", "UPS & battery equipment"],
              ["packaging.jpg", "Warehousing & packaging"],
              ["warehouse.jpg", "Product storage"],
            ].map(([src, title]) => (
              <figure key={src}>
                <img
                  src={`/images/${src}`}
                  alt={`${title} at Gelsons Power Solutions`}
                  width="650"
                  height="650"
                  loading="lazy"
                />
                <figcaption>
                  {title}
                  <span>↗</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
