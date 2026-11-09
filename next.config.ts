import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    const redirects: [string, string][] = [
      ["/index.html", "/"],
      ["/profile.html", "/about/"],
      ["/enquiry.html", "/contact/"],
      ["/products.html", "/products/"],
      ["/sitemap.html", "/products/"],
      ["/online-ups.html", "/products/online-ups/"],
      ["/ups.html", "/products/online-ups/"],
      ["/computer-ups.html", "/products/online-ups/"],
      ["/delta-online-ups.html", "/products/online-ups/"],
      ["/inverter-batteries.html", "/products/ups-inverter-batteries/"],
      ["/ups-battery.html", "/products/ups-inverter-batteries/"],
      ["/smf-battery.html", "/products/ups-inverter-batteries/"],
      ["/tubular-battery.html", "/products/ups-inverter-batteries/"],
      ["/exide-battery.html", "/products/ups-inverter-batteries/"],
      ["/voltage-stabilizer.html", "/products/servo-voltage-stabilizers/"],
      [
        "/servo-voltage-stabilizer.html",
        "/products/servo-voltage-stabilizers/",
      ],
      ["/ups-inverter.html", "/products/inverters/"],
      ["/sine-wave-inverter.html", "/products/inverters/"],
      ["/home-inverter.html", "/products/inverters/"],
      ["/microtek-inverters.html", "/products/inverters/"],
      ["/isolation-transformer.html", "/products/isolation-transformers/"],
      ["/repairing-service.html", "/services/#ups-repair"],
      ["/amc-service.html", "/services/#amc"],
    ];
    return redirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
