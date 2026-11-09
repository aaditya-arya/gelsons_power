import type { NextConfig } from "next";
import catalogue from "./lib/catalogue.json";
const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/profile.html", destination: "/about/", permanent: true },
      { source: "/enquiry.html", destination: "/contact/", permanent: true },
      { source: "/products.html", destination: "/catalogue/", permanent: true },
      { source: "/sitemap.html", destination: "/catalogue/", permanent: true },
      {
        source:
          "/hitachi-hirel-ups-apc-ups-exide-battery-microtek-invertor.html",
        destination: "/catalogue/",
        permanent: true,
      },
      ...catalogue.categories.map((c) => ({
        source: c.legacyPath,
        destination: `/catalogue/${c.slug}/`,
        permanent: true,
      })),
    ];
  },
};
export default nextConfig;
