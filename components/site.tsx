import Link from "next/link";
import { Phone, Zap } from "lucide-react";
import { categories, phone, address, mapUrl, email } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";
import { MobileNav } from "./mobile-nav";
import { ProductMenu } from "./product-menu";
import { SearchTrigger } from "./search-trigger";
import { ScrollHeader } from "./scroll-header";
import { menuGroups } from "@/lib/catalogue";
function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      prefetch={false}
      className={`brand${footer ? " brand-footer" : ""}`}
      href="/"
      aria-label="Gelsons Power Solutions home"
    >
      <img
        className="brand-logo"
        src="/images/gelsons-power-logo.webp"
        srcSet="/images/gelsons-power-logo.webp 500w, /images/gelsons-power-logo@2x.webp 1000w"
        sizes="(max-width: 540px) 140px, (max-width: 800px) 155px, 178px"
        alt="Gelsons Power"
        width="1000"
        height="402"
        loading={footer ? "lazy" : "eager"}
      />
    </Link>
  );
}
export function Header() {
  return (
    <ScrollHeader>
      <div className="wrap nav">
        <BrandLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <ProductMenu groups={menuGroups} />
          <Link prefetch={false} href="/services/">
            Services
          </Link>
          <Link prefetch={false} href="/about/">
            About us
          </Link>
          <Link prefetch={false} href="/resources/">
            Resources
          </Link>
          <Link prefetch={false} href="/contact/">
            Contact
          </Link>
        </nav>
        <div className="header-actions">
          <SearchTrigger className="header-search-btn" label="Search products" rotating />
          <a href={phone.href} className="button small nav-cta">
            <Phone size={16} /> {phone.display}
          </a>
        </div>
        <MobileNav groups={menuGroups} />
      </div>
    </ScrollHeader>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <BrandLogo footer />
          <p>
            Need a UPS, a battery or a repair?
            <br />
            Call us. We’re happy to help.
          </p>
          <a className="footer-phone" href={phone.href}>
            {phone.display}
          </a>
        </div>
        <div className="footer-grid">
          <div>
            <span className="eyebrow">FIND US</span>
            <p>{address}</p>
            <a href={mapUrl} target="_blank" rel="noreferrer">
              Get directions
            </a>
            <a href={`mailto:${email}`}>{email}</a>
            <WhatsAppLink />
          </div>
          <div>
            <span className="eyebrow">SOLUTIONS</span>
            <Link prefetch={false} href="/catalogue/">
              Complete product catalogue
            </Link>
            {categories.map((c) => (
              <Link prefetch={false} href={`/products/${c.slug}/`} key={c.slug}>
                {c.short}
              </Link>
            ))}
          </div>
          <div>
            <span className="eyebrow">GELSONS</span>
            <Link prefetch={false} href="/about/">
              Our company
            </Link>
            <Link prefetch={false} href="/services/">
              Service & maintenance
            </Link>
            <Link prefetch={false} href="/our-clients/">
              Our clients
            </Link>
            <Link prefetch={false} href="/resources/">
              Buying guides
            </Link>
            <Link prefetch={false} href="/blog/">
              Power backup blog
            </Link>
            <Link prefetch={false} href="/contact/">
              Contact us
            </Link>
            <Link prefetch={false} href="/privacy/">
              Privacy
            </Link>
            <Link prefetch={false} href="/site-map/">
              Sitemap
            </Link>
          </div>
          <div>
            <span className="eyebrow">COMPANY DETAILS</span>
            <p>
              Established in 2021
              <br />
              Ahmedabad, Gujarat, India
            </p>
            <p>
              GST: 24AAXFG0898B1Z5
              <br />
              UDYAM-GJ-01-0099055
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Gelsons Power Solutions.</span>
          <span>Built around your power needs.</span>
          <a href="#top">Back to top </a>
        </div>
      </div>
    </footer>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link prefetch={false} href="/">
        Home
      </Link>
      {items.map((i, n) => (
        <span key={n}>
          <span aria-hidden="true">/</span>
          {i.href ? (
            <Link prefetch={false} href={i.href}>
              {i.name}
            </Link>
          ) : (
            <span aria-current="page">{i.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow section-label">
      <span />
      {children}
    </p>
  );
}
export function ProductGrid() {
  return (
    <div className="product-grid">
      {categories.map((c, i) => (
        <Link
          prefetch={false}
          className="product-card"
          href={`/products/${c.slug}/`}
          key={c.slug}
        >
          <div className="product-top">
            <span className="mono">0{i + 1}</span>
          </div>
          <div className="product-image">
            <img
              src={`/images/${c.image}`}
              alt={c.name}
              width="280"
              height="240"
              loading="lazy"
            />
          </div>
          <div>
            <p className="product-label">{c.label}</p>
            <h3>{c.name}</h3>
            <p className="product-link">Explore solutions</p>
          </div>
        </Link>
      ))}
      <div className="product-card help-card">
        <span className="round-icon">
          <Zap size={25} />
        </span>
        <h3>
          Not sure where
          <br />
          to start?
        </h3>
        <p>
          Tell us what needs to keep running. Let’s work out the right next
          step.
        </p>
        <WhatsAppLink label="WhatsApp us" message="Hi Gelsons Power, I need help choosing a UPS, inverter or battery." />
      </div>
    </div>
  );
}
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
        <details key={f.q}>
          <summary>
            <span className="mono">0{i + 1}</span>
            {f.q}
            <span className="faq-plus" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <div>
          <SectionLabel>TALK TO GELSONS POWER</SectionLabel>
          <h2>Need help choosing?<br />Just give us a call.</h2>
        </div>
        <div>
          <p>
            Tell us what you need to keep running, or what has stopped working.
            You can start with a call or a simple hi on WhatsApp.
          </p>
          <div className="cta-actions">
            <a href={phone.href} className="button white">
              <Phone size={18} /> Call us
            </a>
            <WhatsAppLink label="Message on WhatsApp" message="Hi Gelsons Power, I need help choosing a UPS, inverter or battery." />
          </div>
        </div>
      </div>
    </section>
  );
}
export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro compact-intro" aria-label={label}>
      <div className="wrap">
        <h1>{title}</h1>
        <p className="intro-copy">{description}</p>
      </div>
    </section>
  );
}
