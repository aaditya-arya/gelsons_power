import Link from "next/link";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { PageIntro, SectionLabel, CTA } from "@/components/site";
import { services, phone } from "@/lib/content";
import { catalogueCategories } from "@/lib/catalogue";
export const metadata: Metadata = {
  title: "UPS Repair, AMC & Battery Replacement in Ahmedabad",
  description:
    "Discuss UPS servicing, repairs, annual maintenance contracts and battery replacement in Ahmedabad with Gelsons Power Solutions.",
  alternates: { canonical: "/services/" },
};
export default function Services() {
  return (
    <>
      <PageIntro
        label="Services"
        title="Keep your power plan working."
        description="From a system fault to planned maintenance, start a conversation about the equipment you depend on."
      />
      <section className="section compact-top">
        <div className="wrap service-detail-list">
          {services.map((s, i) => (
            <article id={s.id} key={s.id}>
              <span className="service-number">0{i + 1}</span>
              <div>
                <SectionLabel>SERVICE & SUPPORT</SectionLabel>
                <h2>{s.title}</h2>
                <p className="lead">{s.text}</p>
                <p>{s.detail}</p>
                <a className="text-link" href={phone.href}>
                  <Phone size={17} /> Discuss a service enquiry{" "}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section cream">
        <div className="wrap catalogue-related service-catalogue-links">
          <h2>Explore service & rental listings</h2>
          <div>
            {catalogueCategories
              .filter((c) => c.family === "services")
              .map((c) => (
                <Link
                  prefetch={false}
                  key={c.slug}
                  href={`/catalogue/${c.slug}/`}
                >
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
        <div className="wrap two-column">
          <div>
            <SectionLabel>A BETTER SERVICE ENQUIRY</SectionLabel>
            <h2>
              Help us understand
              <br />
              what’s happening.
            </h2>
          </div>
          <ol className="numbered-list">
            <li>Keep the equipment make, model and rating ready.</li>
            <li>Note the alarm, fault code or change in performance.</li>
            <li>Share the installation location and your requirement.</li>
            <li>Confirm service availability, scope and charges by phone.</li>
          </ol>
        </div>
      </section>
      <CTA />
    </>
  );
}
