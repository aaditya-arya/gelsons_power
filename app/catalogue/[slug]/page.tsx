import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, SectionLabel, CTA } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import {
  catalogueCategories,
  catalogueGroups,
  categoryDescriptions,
  getCategoryProducts,
  productCards,
  safeJson,
  catalogueBreadcrumb,
} from "@/lib/catalogue";
import { SITE_URL } from "@/lib/content";
export function generateStaticParams() {
  return catalogueCategories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = catalogueCategories.find((c) => c.slug === slug);
  return c
    ? {
        title: `${c.name} Catalogue in Ahmedabad`,
        description: categoryDescriptions[c.slug],
        alternates: { canonical: `/catalogue/${c.slug}/` },
        openGraph: {
          title: `${c.name} | Gelsons Power Solutions`,
          description: categoryDescriptions[c.slug],
          url: `/catalogue/${c.slug}/`,
        },
      }
    : { title: "Category not found" };
}
export default async function Category({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = catalogueCategories.find((c) => c.slug === slug);
  if (!c) notFound();
  const products = getCategoryProducts(slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.name,
    url: `${SITE_URL}/catalogue/${c.slug}/`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/product/${p.slug}/`,
      })),
    },
  };
  return (
    <>
      <section className="page-intro catalogue-intro">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Catalogue", href: "/catalogue/" },
              { name: c.name },
            ]}
          />
          <SectionLabel>THE COMPLETE RANGE</SectionLabel>
          <h1>
            {c.name}
            <span className="location-line">in Ahmedabad.</span>
          </h1>
          <p className="intro-copy">{categoryDescriptions[c.slug]}</p>
          <p className="catalogue-count">
            {products.length} product{products.length === 1 ? "" : "s"} &
            service listings
          </p>
        </div>
      </section>
      <section className="section compact-top">
        <div className="wrap">
          <CatalogueBrowser
            items={productCards(products)}
            categories={catalogueCategories}
            groups={catalogueGroups}
            initialCategory={c.slug}
            heading={c.name}
          />
          <div className="catalogue-related">
            <h2>Related categories</h2>
            <div>
              {catalogueCategories
                .filter((a) => a.family === c.family && a.slug !== c.slug)
                .map((a) => (
                  <a key={a.slug} href={`/catalogue/${a.slug}/`}>
                    {a.name} ↗
                  </a>
                ))}
            </div>
          </div>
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
              { name: c.name, url: `${SITE_URL}/catalogue/${c.slug}/` },
            ]),
          ),
        }}
      />
    </>
  );
}
