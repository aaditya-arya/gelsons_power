import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, SectionLabel, CTA } from "@/components/site";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { CatalogueSidebar } from "@/components/catalogue-sidebar";
import { SelectionAdvice } from "@/components/selection-advice";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePage,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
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
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = catalogueCategories.find((c) => c.slug === slug);
  const page =
    cataloguePage(
      (await searchParams).page,
      getCategoryProducts(slug).length,
    ) || 1;
  return c
    ? {
        title: `${c.name} Catalogue in Ahmedabad${page > 1 ? ` – Page ${page}` : ""}`,
        description:
          categoryDescriptions[c.slug] +
          (page > 1 ? ` Catalogue page ${page}.` : ""),
        alternates: {
          canonical: cataloguePageHref(`/catalogue/${c.slug}/`, page),
        },
        openGraph: {
          title: `${c.name} | Gelsons Power Solutions`,
          description: categoryDescriptions[c.slug],
          url: cataloguePageHref(`/catalogue/${c.slug}/`, page),
        },
      }
    : { title: "Category not found" };
}
export default async function Category({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { slug } = await params;
  const c = catalogueCategories.find((c) => c.slug === slug);
  if (!c) notFound();
  const products = getCategoryProducts(slug);
  const page = cataloguePage((await searchParams).page, products.length);
  if (!page) notFound();
  const shown = products.slice(
    (page - 1) * CATALOGUE_PAGE_SIZE,
    page * CATALOGUE_PAGE_SIZE,
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.name,
    url: SITE_URL + cataloguePageHref(`/catalogue/${c.slug}/`, page),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: shown.length,
      itemListElement: shown.map((p, i) => ({
        "@type": "ListItem",
        position: (page - 1) * CATALOGUE_PAGE_SIZE + i + 1,
        name: p.name,
        url: `${SITE_URL}/product/${p.slug}/`,
      })),
    },
  };
  return (
    <>
      <section className="catalogue-heading">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Catalogue", href: "/catalogue/" },
              { name: c.name },
            ]}
          />
          <SectionLabel>THE COMPLETE RANGE</SectionLabel>
          <h1>
            {c.name} <span className="catalogue-location">in Ahmedabad.</span>
          </h1>
          <p className="intro-copy">{categoryDescriptions[c.slug]}</p>
          <p className="catalogue-count">
            {products.length} product{products.length === 1 ? "" : "s"} &
            service listings
          </p>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="wrap catalogue-layout">
          <CatalogueSidebar active={c.slug} />
          <div className="catalogue-main">
            <CatalogueBrowser
              key={`${c.slug}:${page}`}
              items={productCards(products)}
              categories={catalogueCategories}
              groups={catalogueGroups}
              initialCategory={c.slug}
              initialPage={page}
              basePath={`/catalogue/${c.slug}/`}
              heading={c.name}
            />
            <div className="catalogue-related">
              <h2>Related categories</h2>
              <div>
                {catalogueCategories
                  .filter((a) => a.family === c.family && a.slug !== c.slug)
                  .map((a) => (
                    <Link
                      prefetch={false}
                      key={a.slug}
                      href={`/catalogue/${a.slug}/`}
                    >
                      {a.name}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <SelectionAdvice family={c.family} />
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
