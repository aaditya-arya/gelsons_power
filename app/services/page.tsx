import Link from "next/link";
import type { Metadata } from "next";
import {
  BatteryCharging,
  CalendarCheck,
  Phone,
  Settings2,
  Wrench,
  Zap,
} from "lucide-react";
import { PageIntro, CTA } from "@/components/site";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { services, phone, SITE_URL } from "@/lib/content";
import { catalogueCategories, safeJson } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "UPS Servicing, Repair, AMC & Battery Replacement in Ahmedabad",
  description:
    "UPS servicing, fault repairs, annual maintenance contracts, battery replacement and rental enquiries in Ahmedabad. Call Gelsons Power Solutions on +91 85111 27348.",
  alternates: { canonical: "/services/" },
};
const icons = [Settings2, Wrench, CalendarCheck, BatteryCharging, Zap];
export default function Services() {
  return (
    <>
      <PageIntro
        label="Services"
        title="UPS service, repair & maintenance."
        description="Servicing, repairs, AMC, battery replacement and rental enquiries in Ahmedabad. Choose the support your equipment needs."
      />
      <section className="service-overview" aria-label="Our services">
        <div className="wrap service-offer-grid">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <article className="service-offer" key={s.id} id={s.id}>
                <span className="service-offer-icon">
                  <Icon size={26} strokeWidth={1.6} />
                </span>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <details className="service-scope">
                  <summary>What to discuss</summary>
                  <p>{s.detail}</p>
                </details>
                <a href={phone.href} className="service-call">
                  <Phone size={16} /> Discuss this service
                </a>
              </article>
            );
          })}
          <aside className="service-offer service-offer-contact">
            <span className="eyebrow">LET'S WORK IT OUT</span>
            <h2>Tell us what needs attention.</h2>
            <p>
              Keep the UPS make, model, capacity and site location ready. We
              will help you discuss the next step.
            </p>
            <a href={phone.href} className="button dark">
              <Phone size={17} /> {phone.display}
            </a>
            <WhatsAppLink />
          </aside>
        </div>
      </section>
      <section className="service-next-steps">
        <div className="wrap service-next-grid">
          <div>
            <h2>A useful service enquiry starts here.</h2>
            <p>
              Tell us which equipment is installed, the fault or maintenance
              requirement, and where the system is located. For battery
              replacement, share the voltage, Ah rating, quantity and
              approximate battery age. For rentals, include the connected load
              and the period of use.
            </p>
            <p>
              Confirm the service scope, availability, parts, warranty terms and
              charges directly with the team before booking.
            </p>
          </div>
          <div className="service-browse">
            <h3>Explore service & rental listings</h3>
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
            <Link prefetch={false} href="/our-clients/">
              Explore our client portfolio
            </Link>
          </div>
        </div>
      </section>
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
                url: `${SITE_URL}/services/#${s.id}`,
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
