import Link from "next/link";
import type { Metadata } from "next";
import {
  Phone,
  Zap,
  ShieldCheck,
  Settings2,
  BatteryCharging,
  Check,
} from "lucide-react";
import { SectionLabel, ProductGrid, Faq, CTA } from "@/components/site";
import { homeFaqs, services, phone } from "@/lib/content";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Power on. Business on. | Gelsons Power Solutions",
    description: "UPS systems, batteries and power protection in Ahmedabad.",
    url: "/",
  },
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="status-dot" />
              AHMEDABAD, GUJARAT <span className="kicker-divider" /> EST. 2021
            </div>
            <h1>
              Power on.
              <br />
              <span>Business on.</span>
            </h1>
            <p>
              Power cuts shouldn’t call the shots.
              <br />
              Find the right UPS, batteries and power protection to keep your
              essentials moving.
            </p>
            <div className="hero-actions">
              <Link prefetch={false} href="/products/" className="button">
                Explore our solutions
              </Link>
              <a href={phone.href} className="text-link">
                <Phone size={17} /> Talk to our team
              </a>
            </div>
            <div className="hero-note">
              <span className="note-icon">
                <ShieldCheck size={21} />
              </span>
              <span>
                From the right equipment
                <br />
                <strong>to the support that follows.</strong>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-label">
              <span />
              THE POWER BEHIND YOUR EVERYDAY
            </div>
            <img
              className="hero-photo"
              src="/images/battery-installation.jpg"
              alt="UPS equipment and battery rack at Gelsons Power Solutions in Ahmedabad"
              width="900"
              height="1100"
              fetchPriority="high"
            />
            <div className="hero-photo-shade" />
            <span className="visual-index">01 / POWER CONTINUITY</span>
            <div className="hero-caption">
              <span className="hero-caption-icon">
                <Zap size={29} fill="currentColor" />
              </span>
              <span>
                Ready for
                <br />
                <strong>what’s next.</strong>
              </span>
            </div>
            <div className="vertical-text">
              GELSONS POWER SOLUTIONS — AHMEDABAD
            </div>
          </div>
        </div>
        <div className="wrap hero-bottom">
          <span>SUPPLY. PROTECT. MAINTAIN.</span>
          <a href="#solutions">Discover what powers us</a>
        </div>
      </section>
      <div className="capability-strip">
        <div className="wrap">
          <span>
            <Zap size={19} /> UPS SYSTEMS
          </span>
          <span>
            <BatteryCharging size={20} /> BATTERY SOLUTIONS
          </span>
          <span>
            <ShieldCheck size={20} /> VOLTAGE PROTECTION
          </span>
          <span>
            <Settings2 size={20} /> SERVICE & MAINTENANCE
          </span>
        </div>
      </div>
      <section id="solutions" className="section solutions">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <SectionLabel>BUILT AROUND YOUR REQUIREMENT</SectionLabel>
              <h2>
                Different needs.
                <br />
                The right power solution.
              </h2>
            </div>
            <p>
              From everyday backup to business-critical equipment, explore a
              focused range of power solutions.
            </p>
          </div>
          <ProductGrid />
        </div>
      </section>
      <section className="service-section section">
        <div className="wrap service-layout">
          <div>
            <SectionLabel>BEYOND THE EQUIPMENT</SectionLabel>
            <h2>
              Good power needs
              <br />
              good support.
            </h2>
            <p className="section-copy">
              A system is only part of the story. Keep maintenance, repairs and
              battery replacement in the plan.
            </p>
            <Link prefetch={false} href="/services/" className="text-link">
              Explore our services
            </Link>
            <div className="service-mini">
              <Settings2 size={30} />
              <p>
                Buying new or keeping it running.
                <br />
                <strong>Let’s talk through your next step.</strong>
              </p>
            </div>
          </div>
          <div className="service-rows">
            {services.map((s, i) => (
              <Link prefetch={false} href={`/services/#${s.id}`} key={s.id}>
                <span className="mono">0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section about-home">
        <div className="wrap about-layout">
          <div className="about-photo">
            <img
              src="/images/warehouse.jpg"
              alt="Power equipment stored at the Gelsons Power Solutions warehouse"
              width="800"
              height="700"
              loading="lazy"
            />
            <div className="photo-corner">
              <span>ROOTED IN AHMEDABAD</span>
              <strong>Since 2021.</strong>
            </div>
          </div>
          <div className="about-copy">
            <SectionLabel>MEET GELSONS</SectionLabel>
            <h2>
              Power solutions.
              <br />
              People you can talk to.
            </h2>
            <p>
              Established in 2021, Gelsons Power Solutions brings together UPS
              systems, batteries and power protection from our base in Kathwada,
              Ahmedabad.
            </p>
            <p>
              A useful conversation starts with your requirement. What needs to
              stay running? For how long? What’s already installed? Those
              details help shape the right enquiry.
            </p>
            <div className="about-points">
              <span>
                <Check size={16} /> Product supply & export enquiries
              </span>
              <span>
                <Check size={16} /> UPS service & maintenance
              </span>
              <span>
                <Check size={16} /> Battery replacement support
              </span>
            </div>
            <Link prefetch={false} href="/about/" className="text-link">
              Get to know our company
            </Link>
          </div>
        </div>
      </section>
      <section className="industries">
        <div className="wrap">
          <SectionLabel>WHERE CONTINUITY MATTERS</SectionLabel>
          <div className="industry-heading">
            <h2>
              For the work
              <br />
              that can’t wait.
            </h2>
            <p>
              Discuss power requirements for your office, facility or operation.
            </p>
          </div>
          <div className="industry-list">
            {[
              "Corporate offices",
              "Banking",
              "Manufacturing",
              "Pharma & laboratories",
              "Healthcare",
              "Education",
            ].map((n, i) => (
              <span key={n}>
                <small>0{i + 1}</small>
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap reading-block">
          <div>
            <SectionLabel>POWER BACKUP, EXPLAINED</SectionLabel>
            <h2>UPS, batteries and power protection in Ahmedabad.</h2>
          </div>
          <div>
            <p>
              Gelsons Power Solutions brings together equipment supply, battery
              options and service enquiries from Kathwada, Ahmedabad. Our{" "}
              <Link prefetch={false} href="/catalogue/">
                complete product catalogue
              </Link>{" "}
              includes online UPS systems, inverter and industrial batteries,
              servo voltage stabilizers, inverters and isolation transformers,
              with individual pages for listed models and configurations.
            </p>
            <h3>A better starting point for your requirement.</h3>
            <p>
              For a new UPS, share the connected equipment, supply phase and the
              backup time you need. For a replacement battery, keep the existing
              model, voltage, capacity and quantity ready. If voltage
              fluctuations are the concern, explain the supply conditions and
              equipment rating so the requirement can be discussed in context.
            </p>
            <p>
              Compare the published specifications, then confirm the exact
              configuration, current price, warranty and installation scope by
              phone. Our{" "}
              <Link prefetch={false} href="/resources/">
                buying guides
              </Link>{" "}
              explain the questions to consider before you request a quotation.
            </p>
            <h3>Support for the system you already use.</h3>
            <p>
              Explore{" "}
              <Link prefetch={false} href="/services/">
                UPS repair, maintenance and battery replacement enquiries
              </Link>
              , or discuss a rental requirement. Keep the equipment make, model,
              alarm details and site location ready. The team will confirm the
              service scope, availability and commercial terms for your
              requirement.
            </p>
            <Link prefetch={false} href="/contact/" className="button dark">
              Discuss your power requirement
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-layout">
          <div>
            <SectionLabel>A LITTLE CLARITY</SectionLabel>
            <h2>
              Good questions.
              <br />
              Clearer decisions.
            </h2>
            <p className="section-copy">
              Start here, or talk to us about your specific requirement.
            </p>
            <Link prefetch={false} className="text-link" href="/resources/">
              Read our buying guides
            </Link>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>
      <CTA />
    </>
  );
}
