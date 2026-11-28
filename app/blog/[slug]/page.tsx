import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { Breadcrumbs, Faq } from "@/components/site";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { BlogLinks } from "@/components/blog-links";
import { blogPosts, blogSources, blogDate, blogTopicName, blogWordCount } from "@/lib/blog";
import { phone, SITE_URL } from "@/lib/content";
import { safeJson } from "@/lib/catalogue";
import "../blog.css";

export const dynamicParams = false;
export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return post ? {
    title: { absolute: `${post.seoTitle} | Gelsons` }, description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { type: "article", title: post.title, description: post.description, url: `/blog/${post.slug}/`, publishedTime: blogDate, modifiedTime: blogDate },
  } : { title: "Article not found" };
}
export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const sourceKeys = [...new Set(post.sections.flatMap((s) => s.sources))];
  const contents = <ol>{post.sections.map((section, i) => <li key={section.heading}><a href={`#section-${i + 1}`}>{section.heading}</a></li>)}<li><a href="#common-questions">Common questions</a></li></ol>;
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${SITE_URL}/blog/${post.slug}/#article`,
    headline: post.title, description: post.description, mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
    datePublished: blogDate, dateModified: blogDate, inLanguage: "en-IN", articleSection: blogTopicName(post.topic),
    author: { "@type": "Organization", name: "Gelsons Power Solutions", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` }, wordCount: blogWordCount(post), isAccessibleForFree: true,
    citation: sourceKeys.map((key) => blogSources[key].url),
  };
  return (
    <>
      <div className="wrap blog-article-head">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: blogTopicName(post.topic) }]} />
        <p className="blog-topic-label">{blogTopicName(post.topic)}</p>
        <h1>{post.title}</h1>
        <p className="blog-byline">By Gelsons Power Solutions <span>·</span> <time dateTime={blogDate}>28 November 2026</time> <span>·</span> {Math.ceil(blogWordCount(post) / 200)} min read</p>
      </div>
      <div className="wrap blog-article-layout">
        <article id="blog-content" className="blog-content">
          <div className="blog-short-answer"><h2>The short answer</h2><p>{post.answer}</p></div>
          <details className="blog-mobile-contents"><summary>In this article</summary><nav aria-label="Article contents">{contents}</nav></details>
          {post.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {post.sections.map((section, i) => (
            <section id={`section-${i + 1}`} key={section.heading} className="blog-prose-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.checks.length > 0 && <ul>{section.checks.map((check) => <li key={check}>{check}</li>)}</ul>}
              {section.sources.length > 0 && <p className="blog-inline-sources">Manufacturer reference: {section.sources.map((key, n) => <span key={key}>{n > 0 && "; "}<a href={blogSources[key].url} target="_blank" rel="noopener noreferrer">{blogSources[key].title}</a></span>)}</p>}
              {i === 2 && <aside className="blog-relevant-link"><strong>{post.action.title}</strong><p>{post.action.text}</p><Link prefetch={false} href={post.action.href}>{post.action.label}</Link></aside>}
            </section>
          ))}
          <section id="common-questions" className="blog-prose-section"><h2>Common questions</h2><Faq items={post.faqs} /></section>
          <section className="blog-contact-panel" aria-label="Talk to Gelsons Power">
            <h2>Still unsure? You can just call.</h2>
            <p>Tell Gelsons Power Solutions in Kathwada, Ahmedabad what is happening. A model number or a photo helps if you have one. You do not need a technical explanation to start a conversation.</p>
            <div className="blog-contact-actions"><a className="button" href={phone.href}><Phone size={18} /> Call {phone.display}</a><WhatsAppLink label="Say hi on WhatsApp" greeting /></div>
            <p className="blog-service-links"><Link prefetch={false} href="/services/">View all services</Link><Link prefetch={false} href={post.product.href}>{post.product.label}</Link></p>
          </section>
          <section className="blog-source-notes" aria-label="Sources and model notes">
            <h2>Sources & model notes</h2>
            <p>This article explains possible causes and enquiry questions. It does not diagnose your equipment. Use the manual for your exact model; electrical work and internal checks belong with a qualified technician. Availability and service scope are confirmed when you enquire.</p>
            <ul>{sourceKeys.map((key) => <li key={key}><a href={blogSources[key].url} target="_blank" rel="noopener noreferrer">{blogSources[key].title}</a><p>{blogSources[key].note}</p></li>)}</ul>
          </section>
        </article>
        <aside className="blog-sidebar">
          <nav aria-label="Article contents"><h2>In this article</h2>{contents}</nav>
          <div className="blog-sidebar-help"><h2>Need a hand?</h2><p>Tell us what your equipment is doing. We can discuss the relevant product or service.</p><a href={phone.href}>{phone.display}</a><Link prefetch={false} href={post.action.href}>{post.action.label}</Link><Link prefetch={false} href="/services/">All services</Link></div>
        </aside>
      </div>
      <BlogLinks slugs={post.related} title="You may also find these useful" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson({
        "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog/" },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}/` },
        ],
      }) }} />
    </>
  );
}
