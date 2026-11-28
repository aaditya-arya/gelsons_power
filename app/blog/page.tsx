import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site";
import { blogPosts, blogTopics, blogWordCount } from "@/lib/blog";
import { SITE_URL } from "@/lib/content";
import { safeJson } from "@/lib/catalogue";
import "./blog.css";

export const metadata: Metadata = {
  title: { absolute: "Inverter & UPS Help Blog | Gelsons Power Solutions" },
  description: "Inverter not working? UPS beeping? Battery not charging? Find simple answers to 20 everyday power backup questions, plus service and buying advice.",
  alternates: { canonical: "/blog/" },
  openGraph: { title: "Simple answers to inverter, UPS and battery questions", url: "/blog/" },
};
export default function Blog() {
  return (
    <>
      <PageIntro label="Blog" title="Inverter not working? UPS beeping? Start here."
        description="Simple answers to everyday power backup problems. Choose your question, understand what may be happening, and find the right product or service to ask about." />
      <div className="wrap blog-index">
        <nav className="blog-topic-nav" aria-label="Blog topics">
          {blogTopics.map((topic) => <a href={`#${topic.id}`} key={topic.id}>{topic.name}</a>)}
        </nav>
        {blogTopics.map((topic) => (
          <section key={topic.id} id={topic.id} className="blog-topic-section" aria-labelledby={`${topic.id}-title`}>
            <h2 id={`${topic.id}-title`}>{topic.name}</h2>
            <div className="blog-card-grid">
              {blogPosts.filter((post) => post.topic === topic.id).map((post) => (
                <Link prefetch={false} className="blog-card" href={`/blog/${post.slug}/`} key={post.slug}>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span className="blog-card-read">Read the article <span>· {Math.ceil(blogWordCount(post) / 200)} min read</span></span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="blog-index-help">Prefer to talk it through? <Link prefetch={false} href="/services/">Explore UPS servicing, repairs, AMC, battery replacement and rental enquiries.</Link></p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson({
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Gelsons Power backup blog", url: `${SITE_URL}/blog/`,
        mainEntity: { "@type": "ItemList", numberOfItems: blogPosts.length, itemListElement: blogPosts.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${SITE_URL}/blog/${p.slug}/` })) },
      }) }} />
    </>
  );
}
