import type { MetadataRoute } from "next";
import { SITE_URL, categories, guides } from "@/lib/content";
import { catalogueCategories, catalogueProducts } from "@/lib/catalogue";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "products/",
    "catalogue/",
    "services/",
    "about/",
    "contact/",
    "resources/",
    "privacy/",
    ...categories.map((c) => `products/${c.slug}/`),
    ...guides.map((g) => `resources/${g.slug}/`),
    ...catalogueCategories.map((c) => `catalogue/${c.slug}/`),
    ...catalogueProducts.map((p) => `product/${p.slug}/`),
  ].map((path) => ({ url: `${SITE_URL}/${path}` }));
}
