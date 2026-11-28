import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro, CTA } from "@/components/site";
import { guides } from "@/lib/content";
import { BlogLinks } from "@/components/blog-links";
export const metadata: Metadata = {
  title: "UPS & Inverter Help, Battery Articles & Buying Guides",
  description:
    "Find simple answers to inverter and UPS problems, battery questions and maintenance needs, alongside practical power equipment buying guides.",
  alternates: { canonical: "/resources/" },
};
export default function Resources() {
  return (
    <>
      <PageIntro
        label="Resources"
        title="Power backup guides & everyday answers."
        description="Understand a problem with your inverter or UPS, explore maintenance questions, or choose a buying guide for your next system."
      />
      <div className="wrap resource-blog-intro"><Link prefetch={false} href="/blog/" className="button dark">Browse all 20 practical articles</Link></div>
      <section className="section compact-top">
        <div className="wrap resource-grid">
          {guides.map((g, i) => (
            <Link
              prefetch={false}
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
                <span className="text-link">Read the guide</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <BlogLinks title="Is something not working? Find your question." slugs={[
        "inverter-not-turning-on", "ups-beeping-continuously", "inverter-battery-not-charging",
      ]} />
      <CTA />
    </>
  );
}
