import Link from "next/link";
import { menuGroups } from "@/lib/catalogue";
export function CatalogueSidebar({ active }: { active?: string }) {
  const links = (
    <>
      <Link
        prefetch={false}
        href="/catalogue/"
        aria-current={!active ? "page" : undefined}
        className="all-categories"
      >
        All products & services
      </Link>
      {menuGroups.map((group) => (
        <div className="sidebar-group" key={group.id}>
          <h2>{group.name}</h2>
          {group.categories.map((c) => (
            <Link
              prefetch={false}
              key={c.slug}
              href={`/catalogue/${c.slug}/`}
              aria-current={active === c.slug ? "page" : undefined}
            >
              <span>{c.name}</span>
              <small>{c.count}</small>
            </Link>
          ))}
        </div>
      ))}
    </>
  );
  return (
    <aside className="catalogue-sidebar" aria-label="Product categories">
      <div className="desktop-category-panel">
        <h2>Browse categories</h2>
        <nav aria-label="Catalogue categories">{links}</nav>
      </div>
      <details className="mobile-category-panel">
        <summary>
          Browse categories <span aria-hidden="true">+</span>
        </summary>
        <nav aria-label="Mobile catalogue categories">{links}</nav>
      </details>
    </aside>
  );
}
