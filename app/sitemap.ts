import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { SITE_URL, categories, guides } from "@/lib/content";
import { catalogueCategories, catalogueProducts } from "@/lib/catalogue";
import { clients } from "@/lib/clients";
import { blogPosts, blogDate } from "@/lib/blog";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "products/",
    "catalogue/",
    "services/",
    "about/",
    "our-clients/",
    "contact/",
    "resources/",
    "blog/",
    "privacy/",
    "site-map/",
    ...categories.map((c) => `products/${c.slug}/`),
    ...guides.map((g) => `resources/${g.slug}/`),
    ...blogPosts.map((p) => `blog/${p.slug}/`),
    ...catalogueCategories.map((c) => `catalogue/${c.slug}/`),
    ...catalogueProducts.map((p) => `product/${p.slug}/`),
  ];
  for (const [base, total] of [
    ["/catalogue/", catalogueProducts.length],
    ...catalogueCategories.map(
      (c) => [`/catalogue/${c.slug}/`, c.productIds.length] as const,
    ),
  ] as const) {
    for (let page = 2; page <= Math.ceil(total / CATALOGUE_PAGE_SIZE); page++)
      paths.push(cataloguePageHref(base, page).slice(1));
  }
  return paths.map((path) => {
    const product = path.startsWith("product/")
      ? catalogueProducts.find((p) => `product/${p.slug}/` === path)
      : undefined;
    return {
      url: `${SITE_URL}/${path}`,
      ...(path.startsWith("blog/") ? { lastModified: blogDate } : {}),
      ...(path === "our-clients/" ? { images: clients.map((client) => SITE_URL + client.src) } : {}),
      ...(product
        ? { images: product.images.map((i) => SITE_URL + i.src) }
        : {}),
    };
  });
}
