import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site";
import { categories, guides } from "@/lib/content";
import {
  catalogueCategories,
  catalogueProducts,
  itemTitle,
} from "@/lib/catalogue";
export const metadata: Metadata = {
  title: "Website Sitemap – Products, Services & Buying Guides",
  description:
    "Find every Gelsons Power Solutions product category, individual listing, service and buying guide in one organised website directory.",
  alternates: { canonical: "/site-map/" },
};
export default function SiteMap() {
  return (
    <>
      <PageIntro
        label="Sitemap"
        title="Website sitemap."
        description="Browse the complete website: power solutions, product specifications, services and practical buying guides. Every product and service listing is linked below."
      />
      <section className="section compact-top">
        <div className="wrap">
          <div className="sitemap-groups">
            <div>
              <h2>Company & services</h2>
              {[
                ["Home", "/"],
                ["Product catalogue", "/catalogue/"],
                ["Services & maintenance", "/services/"],
                ["About Gelsons", "/about/"],
                ["Our clients", "/our-clients/"],
                ["Contact & enquiries", "/contact/"],
                ["Resources", "/resources/"],
                ["Privacy", "/privacy/"],
              ].map(([name, href]) => (
                <Link prefetch={false} key={href} href={href}>
                  {name}
                </Link>
              ))}
              <a href="/sitemap.xml">XML sitemap</a>
            </div>
            <div>
              <h2>Power solutions</h2>
              {categories.map((c) => (
                <Link
                  prefetch={false}
                  key={c.slug}
                  href={`/products/${c.slug}/`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
            <div>
              <h2>Buying guides</h2>
              {guides.map((g) => (
                <Link
                  prefetch={false}
                  key={g.slug}
                  href={`/resources/${g.slug}/`}
                >
                  {g.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="sitemap-products">
            <h2>All product & service listings</h2>
            {catalogueCategories.map((c) => (
              <details key={c.slug}>
                <summary>
                  {c.name} ({c.productIds.length})
                </summary>
                <div>
                  <Link prefetch={false} href={`/catalogue/${c.slug}/`}>
                    Browse {c.name}
                  </Link>
                  {catalogueProducts
                    .filter((p) => p.categorySlug === c.slug)
                    .map((p) => (
                      <Link
                        prefetch={false}
                        key={p.id}
                        href={`/product/${p.slug}/`}
                      >
                        {itemTitle(p)}
                      </Link>
                    ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
