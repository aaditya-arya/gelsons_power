import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, CTA } from "@/components/site";
import { guides } from "@/lib/content";
export const metadata: Metadata = {
  title: "UPS, Battery & Power Protection Buying Guides",
  description:
    "Prepare a better power equipment enquiry with practical guides on UPS selection, battery replacement and voltage stabilizers.",
  alternates: { canonical: "/resources/" },
};
export default function Resources() {
  return (
    <>
      <PageIntro
        label="Resources"
        title="A little knowledge. A better decision."
        description="Practical starting points for understanding your power requirements, preparing an enquiry and asking useful questions."
      />
      <section className="section compact-top">
        <div className="wrap resource-grid">
          {guides.map((g, i) => (
            <a
              key={g.slug}
              href={`/resources/${g.slug}/`}
              className="resource-card"
            >
              <div className={`resource-art art-${i}`} aria-hidden="true">
                <span>0{i + 1}</span>
                <div className="diagram-line" />
                <span className="art-symbol">{["↯", "+ −", "≈"][i]}</span>
              </div>
              <div className="resource-content">
                <span className="eyebrow">{g.tag}</span>
                <h2>{g.title}</h2>
                <p>{g.description}</p>
                <span className="text-link">
                  Read the guide <ArrowUpRight size={17} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
