import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Phone, FileText } from "lucide-react";
import { Breadcrumbs, SectionLabel, CTA } from "@/components/site";
import { ProductGallery } from "@/components/product-gallery";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  catalogueProducts,
  catalogueCategories,
  itemTitle,
  itemDescription,
  safeJson,
  catalogueBreadcrumb,
} from "@/lib/catalogue";
import { phone, SITE_URL } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return catalogueProducts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = catalogueProducts.find((p) => p.slug === slug);
  return p
    ? {
        title: itemTitle(p),
        description: itemDescription(p),
        alternates: { canonical: `/product/${p.slug}/` },
        openGraph: {
          title: itemTitle(p),
          description: itemDescription(p),
          url: `/product/${p.slug}/`,
          images: p.images[0]
            ? [{ url: p.images[0].src, alt: p.name }]
            : undefined,
        },
      }
    : { title: "Product not found" };
}
export default async function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = catalogueProducts.find((p) => p.slug === slug);
  if (!p) notFound();
  const category = catalogueCategories.find((c) => c.slug === p.categorySlug)!;
  const schema = {
    "@context": "https://schema.org",
    "@type": p.kind === "service" ? "Service" : "Product",
    name: p.name,
    description: itemDescription(p),
    url: `${SITE_URL}/product/${p.slug}/`,
    image: p.images.map((i) => SITE_URL + i.src),
    ...(p.kind === "service"
      ? { provider: { "@id": `${SITE_URL}/#business` } }
      : {
          ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
          ...(p.model ? { model: p.model } : {}),
          additionalProperty: p.specifications.map((s) => ({
            "@type": "PropertyValue",
            name: s.label,
            value: s.value,
          })),
        }),
  };
  const related = catalogueProducts
    .filter((a) => a.categorySlug === p.categorySlug && a.id !== p.id)
    .slice(0, 4);
  return (
    <>
      <section className="detail-section">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Catalogue", href: "/catalogue/" },
              { name: category.name, href: `/catalogue/${category.slug}/` },
              { name: p.name },
            ]}
          />
          <div className="detail-layout">
            <div className="detail-heading">
              <SectionLabel>
                {p.kind === "service"
                  ? "SERVICE & RENTAL"
                  : category.name.toUpperCase()}
              </SectionLabel>
              <h1>{p.name}</h1>
              {p.variant && <p className="detail-variant">{p.variant}</p>}
            </div>
            <ProductGallery name={p.name} images={p.images} />
            <div className="detail-copy">
              <div className="detail-price">
                {p.price ? (
                  <>
                    <span>INDICATIVE CATALOGUE PRICE</span>
                    <strong>
                      ₹{p.price.amount}
                      <small> / {p.price.unit}</small>
                    </strong>
                  </>
                ) : (
                  <strong>Call for current price</strong>
                )}
                {p.minimumOrder && (
                  <p>Listed minimum order: {p.minimumOrder}</p>
                )}
                <p>
                  Confirm the current price, GST, configuration and availability
                  by phone.
                </p>
              </div>
              {p.confirmations.length > 0 && (
                <div className="detail-confirm">
                  <strong>Confirm before selection</strong>
                  <p>
                    Please confirm {p.confirmations.join(", ")} for the exact
                    model and configuration you need.
                  </p>
                </div>
              )}
              <div className="detail-actions">
                <a className="button" href={phone.href}>
                  <Phone size={17} />
                  Call {phone.display}
                </a>
                <WhatsAppLink label="Ask on WhatsApp" message={`Hi Gelsons Power, I would like to ask about ${p.name}.`} />
              </div>
              <nav className="detail-shortcuts" aria-label="Product information">
                <a href="#product-specifications">{p.kind === "service" ? "Service details" : "Specifications"}</a>
                <Link prefetch={false} href={`/catalogue/${category.slug}/`}>More in this category</Link>
              </nav>
              <p className="detail-description">
                {p.kind === "service"
                  ? `Discuss ${p.name.toLowerCase()} with Gelsons Power Solutions in Ahmedabad. Share your equipment, site location and service requirements to confirm the scope and arrangements.`
                  : `Explore ${p.name} from Gelsons Power Solutions in Ahmedabad. Review the listed details below and confirm the exact configuration for your application.`}
              </p>
              {p.brochureUrl && (
                <a className="brochure-link" href={phone.href}>
                  <FileText size={17} />
                  Request brochure by phone
                </a>
              )}
              {p.videoUrl && (
                <a
                  className="brochure-link product-video-link"
                  href={p.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch product video on YouTube
                </a>
              )}
              <p className="detail-small">
                Final model, warranty, delivery and service terms are confirmed
                during your enquiry.
              </p>
            </div>
          </div>
          <div className="detail-spec-layout" id="product-specifications">
            <div>
              <SectionLabel>
                {p.kind === "service"
                  ? "SERVICE INFORMATION"
                  : "PRODUCT INFORMATION"}
              </SectionLabel>
              <h2>
                {p.kind === "service"
                  ? "Listed service details."
                  : "Listed specifications."}
              </h2>
              <p>
                Compare the details, then confirm suitability for your equipment
                and installation.
              </p>
            </div>
            <div>
              <dl className="spec-table">
                {p.specifications.map((s, i) => (
                  <div key={`${s.label}-${i}`}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="detail-small">
                These details describe the published catalogue listing. Backup
                time varies with the connected load, battery bank and operating
                conditions. Ask for the exact model datasheet before ordering.
              </p>
            </div>
          </div>
          {related.length > 0 && (
            <div className="catalogue-related">
              <h2>More in {category.name}</h2>
              <div>
                {related.map((a) => (
                  <Link
                    prefetch={false}
                    key={a.id}
                    href={`/product/${a.slug}/`}
                  >
                    {a.name}
                    {a.variant ? " · " + a.variant : ""}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJson(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJson(
            catalogueBreadcrumb([
              { name: "Home", url: SITE_URL + "/" },
              { name: "Catalogue", url: SITE_URL + "/catalogue/" },
              {
                name: category.name,
                url: `${SITE_URL}/catalogue/${category.slug}/`,
              },
              { name: p.name, url: `${SITE_URL}/product/${p.slug}/` },
            ]),
          ),
        }}
      />
    </>
  );
}
