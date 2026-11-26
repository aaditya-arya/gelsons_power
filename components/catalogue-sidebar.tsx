import Link from "next/link";
import { menuGroups } from "@/lib/catalogue";

export function CatalogueSidebar({ active }: { active?: string }) {
  return (
    <aside className="catalogue-sidebar" aria-label="Product categories">
      <div className="desktop-category-panel">
        <h2>Browse categories</h2>
        <nav aria-label="Catalogue categories">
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
        </nav>
      </div>
    </aside>
  );
}
