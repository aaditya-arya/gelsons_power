import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { categories, phone, SITE_URL } from "@/lib/content";
import { Breadcrumbs, SectionLabel, Faq, CTA } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
export const dynamicParams = false;
import {
  catalogueCategories,
  catalogueGroups,
  familyForOverview,
  getFamilyProducts,
  productCards,
} from "@/lib/catalogue";
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = categories.find((c) => c.slug === slug);
  return c
    ? {
        title: `${c.name} in Ahmedabad`,
        description: `Explore ${c.name.toLowerCase()} in Ahmedabad. Discuss selection, compatibility and requirements with Gelsons Power Solutions.`,
        alternates: { canonical: `/products/${c.slug}/` },
        openGraph: {
          title: `${c.name} in Ahmedabad`,
          url: `/products/${c.slug}/`,
          images: [{ url: `/images/${c.image}`, alt: c.name }],
        },
      }
    : { title: "Product not found" };
}
export default async function Category({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = categories.find((c) => c.slug === slug);
  if (!c) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: SITE_URL + "/products/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: c.name,
        item: `${SITE_URL}/products/${c.slug}/`,
      },
    ],
  };
  return (
    <>
      <section className="category-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Products", href: "/products/" },
              { name: c.short },
            ]}
          />
          <div className="category-grid">
            <div>
              <SectionLabel>{c.label.toUpperCase()}</SectionLabel>
              <h1>
                {c.name}
                <span className="location-line">in Ahmedabad.</span>
              </h1>
              <p className="intro-copy">{c.intro}</p>
              <div className="category-actions">
                <a className="button" href="#family-products">Browse products</a>
                <a className="text-link" href={phone.href}>Call for help</a>
              </div>
              <p className="micro-copy">
                Product selection starts with your application.
              </p>
            </div>
            <div className="category-image">
              <img
                src={`/images/${c.image}`}
                alt={c.name}
                width="650"
                height="580"
                fetchPriority="high"
              />
              <span>GELSONS / {c.short.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section family-catalogue" id="family-products">
        <div className="wrap">
          <CatalogueBrowser
            items={productCards(getFamilyProducts(familyForOverview[c.slug]))}
            categories={catalogueCategories}
            groups={catalogueGroups}
            initialFamily={familyForOverview[c.slug]}
            heading={`Explore ${c.short.toLowerCase()}`}
          />
        </div>
      </section>
      <section className="section">
        <div className="wrap two-column">
          <div>
            <SectionLabel>EXPLORE YOUR OPTIONS</SectionLabel>
            <h2>
              Start with
              <br />
              the right category.
            </h2>
            <p className="section-copy">
              Talk through the available options and confirm the exact model,
              rating and configuration before ordering.
            </p>
            <ul className="option-list">
              {c.options.map((o) => (
                <li key={o}>
                  <Check size={17} />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <aside className="checklist">
            <span className="eyebrow">YOUR ENQUIRY CHECKLIST</span>
            <h3>
              A few details make
              <br />a better starting point.
            </h3>
            <ol>
              {c.checklist.map((v, i) => (
                <li key={v}>
                  <span className="mono">0{i + 1}</span>
                  {v}
                </li>
              ))}
            </ol>
            <a href={phone.href} className="text-link">
              <Phone size={17} />
              {phone.display}
            </a>
          </aside>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap faq-layout">
          <div>
            <SectionLabel>BEFORE YOU CHOOSE</SectionLabel>
            <h2>
              Make an
              <br />
              informed start.
            </h2>
          </div>
          <Faq
            items={[
              { q: c.question, a: c.answer },
              {
                q: "How do I request a quote?",
                a: "Call with your application, equipment details, load and site location. Our team will discuss the requirement and confirm product specifications, pricing and availability.",
              },
            ]}
          />
        </div>
      </section>
      <section className="related wrap">
        <h2>Explore other solutions</h2>
        <div>
          {categories
            .filter((a) => a.slug !== c.slug)
            .map((a) => (
              <Link prefetch={false} key={a.slug} href={`/products/${a.slug}/`}>
                {a.short}
              </Link>
            ))}
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
