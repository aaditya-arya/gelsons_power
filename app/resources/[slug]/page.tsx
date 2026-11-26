import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides, SITE_URL } from "@/lib/content";
import { Breadcrumbs, SectionLabel, CTA } from "@/components/site";
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  return g
    ? {
        title: g.title,
        description: g.description,
        alternates: { canonical: `/resources/${g.slug}/` },
        openGraph: {
          type: "article",
          title: g.title,
          description: g.description,
          url: `/resources/${g.slug}/`,
        },
      }
    : { title: "Guide not found" };
}
export default async function Guide({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    mainEntityOfPage: `${SITE_URL}/resources/${g.slug}/`,
    author: {
      "@type": "Organization",
      name: "Gelsons Power Solutions",
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#business` },
  };
  return (
    <>
      <div className="wrap article-head">
        <Breadcrumbs
          items={[{ name: "Resources", href: "/resources/" }, { name: g.tag }]}
        />
        <SectionLabel>{g.tag.toUpperCase()}</SectionLabel>
        <h1>{g.title}</h1>
        <p className="intro-copy">{g.description}</p>
        <p className="article-byline">
          By Gelsons Power Solutions · Buying guide
        </p>
      </div>
      <article className="article-body">
        {g.sections.map(([title, text], i) => (
          <section key={title}>
            <span className="mono">0{i + 1}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <aside>
          Every installation is different. This guide is a starting point for
          your enquiry. Final equipment selection and installation should be
          reviewed by a qualified professional.
        </aside>
        <Link prefetch={false} className="button" href="/contact/">
          Discuss your requirement
        </Link>
      </article>
      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
