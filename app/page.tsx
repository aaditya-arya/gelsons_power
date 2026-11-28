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
import { ClientShowcase } from "@/components/client-portfolio";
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
            <nav className="hero-equipment" aria-label="Explore our power equipment">
              <Link prefetch={false} href="/catalogue/online-ups/">
                <img src="/images/catalogue/5aa612c2e517bce4.webp" alt="Online UPS power backup unit" width="429" height="500" />
                <span>Online UPS</span>
              </Link>
              <Link prefetch={false} href="/products/inverters/">
                <img src="/images/catalogue/6165a31dda82acb9.webp" alt="Microtek inverter for power backup" width="500" height="287" />
                <span>Inverters</span>
              </Link>
            </nav>
            <p>
              UPS, batteries, inverters and repairs in Ahmedabad. Tell us what
              you need to keep running. We’ll help you find the right next step.
            </p>
            <div className="hero-actions">
              <a href={phone.href} className="button">
                <Phone size={17} /> Call {phone.display}
              </a>
            </div>
            <p className="hero-reassurance">No technical brief needed. Just tell us what you need.</p>
            <Link prefetch={false} href="/products/" className="text-link hero-explore">Explore our solutions</Link>
            <nav className="mobile-home-shortcuts" aria-label="Find your solution">
              <Link prefetch={false} href="/catalogue/"><BatteryCharging size={19} aria-hidden="true" /> Browse products</Link>
              <Link prefetch={false} href="/services/"><Settings2 size={19} aria-hidden="true" /> UPS services</Link>
            </nav>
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
              <SectionLabel>PRODUCTS & EQUIPMENT</SectionLabel>
              <h2>Explore UPS, batteries & more.</h2>
            </div>
            <p>
              Pick a category, or call us if you’re not sure where to start.
            </p>
          </div>
          <ProductGrid />
        </div>
      </section>
      <ClientShowcase />
      <section className="service-section section">
        <div className="wrap service-layout">
          <div>
            <SectionLabel>BEYOND THE EQUIPMENT</SectionLabel>
            <h2>UPS repairs, maintenance & battery replacement.</h2>
            <p className="section-copy">
              UPS not working as expected? Battery backup getting shorter?
              Tell us what’s happening. We’ll help you discuss the next step.
            </p>
            <Link prefetch={false} href="/services/" className="text-link">
              Explore our services
            </Link>
            <div className="service-mini">
              <Settings2 size={30} />
              <p>
                Not sure which service you need?
                <br />
                <strong>Tell us what has stopped working.</strong>
              </p>
            </div>
          </div>
          <div className="service-rows">
            {services.map((s, i) => (
              <Link prefetch={false} href={s.href} key={s.id}>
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
              Whether you’re choosing your first UPS or replacing an existing
              system, you can talk to us in plain language. Tell us about your
              equipment and we’ll work through the options with you.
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
            <h3>Not sure what size or type you need?</h3>
            <p>
              Start with the equipment you want to keep running and how long
              you need backup for. If you have a model number or a photo of your
              existing battery, you can share it on WhatsApp. Don’t have those
              details? Call us anyway and we’ll explain what would help.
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
              , or discuss a rental requirement. Tell us the problem and your
              location to get started. The team will confirm service scope,
              availability and pricing for your requirement.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-layout">
          <div>
            <SectionLabel>A LITTLE CLARITY</SectionLabel>
            <h2>Questions before you call?</h2>
            <p className="section-copy">
              These answers may help. You’re also welcome to call and ask us directly.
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
