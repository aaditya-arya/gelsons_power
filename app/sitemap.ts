import type { MetadataRoute } from "next";
import { SITE_URL, categories, guides } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "products/",
    "services/",
    "about/",
    "contact/",
    "resources/",
    "privacy/",
    ...categories.map((c) => `products/${c.slug}/`),
    ...guides.map((g) => `resources/${g.slug}/`),
  ].map((path) => ({ url: `${SITE_URL}/${path}` }));
}
