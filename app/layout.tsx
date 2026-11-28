import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { NavigationFeedback } from "@/components/navigation-feedback";
import { Header, Footer } from "@/components/site";
import {
  SITE_URL,
  INDEXING_ENABLED,
  phone,
  email,
  mapUrl,
} from "@/lib/content";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import "./globals.css";
import "./catalogue/catalogue.css";
import "./refinements.css";
import "./official-updates.css";
import "./experience-polish.css";
import "./mobile-experience.css";
import "./home-hero.css";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UPS, Batteries & Power Solutions in Ahmedabad | Gelsons",
    template: "%s | Gelsons Power Solutions",
  },
  description:
    "Explore UPS systems, inverter batteries, servo voltage stabilizers and isolation transformers in Ahmedabad. Call Gelsons Power Solutions for product and service enquiries.",
  robots: INDEXING_ENABLED
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Gelsons Power Solutions",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gelsons Power Solutions — Power on. Business on.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "Gelsons Power Solutions",
    url: SITE_URL,
    telephone: phone.e164,
    email,
    hasMap: mapUrl,
    foundingDate: "2021",
    image: `${SITE_URL}/images/facility.jpg`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/gelsons-power-logo.png`,
      width: 1000,
      height: 402,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shed No. 56, Gopal Charan Industrial Globe, near Kathwada G.I.D.C. Road No. 5",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382430",
      addressCountry: "IN",
    },
    areaServed: { "@type": "City", name: "Ahmedabad" },
    taxID: "24AAXFG0898B1Z5",
  };
  return (
    <html lang="en-IN">
      <body id="top">
        <Suspense fallback={null}>
          <NavigationFeedback />
        </Suspense>
        <noscript>
          <style>{`.site-loader { display: none !important; }`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppLink floating />
        <MobileContactBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Gelsons Power Solutions",
              url: SITE_URL + "/",
              inLanguage: "en-IN",
              publisher: { "@id": `${SITE_URL}/#business` },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
