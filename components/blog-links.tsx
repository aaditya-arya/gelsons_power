import Link from "next/link";
import { blogPosts, blogTopicName } from "@/lib/blog";
import "@/app/blog/blog.css";

export function BlogLinks({ slugs, title = "Practical answers to common power problems" }: { slugs: string[]; title?: string }) {
  return (
    <section className="blog-links-section">
      <div className="wrap">
        <div className="blog-links-heading"><h2>{title}</h2><Link prefetch={false} href="/blog/">All articles</Link></div>
        <div className="blog-card-grid">
          {slugs.map((slug) => blogPosts.find((p) => p.slug === slug)).filter((p) => !!p).map((post) => (
            <Link prefetch={false} href={`/blog/${post.slug}/`} key={post.slug} className="blog-card">
              <span className="blog-topic-label">{blogTopicName(post.topic)}</span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <span className="blog-card-read">Read the article</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
