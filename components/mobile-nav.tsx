"use client";
import { useState } from "react";
import type { MenuGroup } from "@/lib/catalogue";
export function MobileNav({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav">
      <button
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile navigation">
          <details className="mobile-products">
            <summary>
              Products <span>+</span>
            </summary>
            <a href="/catalogue/" onClick={() => setOpen(false)}>
              Search the complete catalogue ↗
            </a>
            {groups.map((g) => (
              <details key={g.id}>
                <summary>
                  {g.name}
                  <span>+</span>
                </summary>
                {g.categories.map((c) => (
                  <a
                    href={`/catalogue/${c.slug}/`}
                    key={c.slug}
                    onClick={() => setOpen(false)}
                  >
                    {c.name}
                    <small>{c.count}</small>
                  </a>
                ))}
              </details>
            ))}
            <a href="/products/" onClick={() => setOpen(false)}>
              Compare solution families ↗
            </a>
          </details>
          {[
            ["Services", "/services/"],
            ["About us", "/about/"],
            ["Resources", "/resources/"],
            ["Contact", "/contact/"],
          ].map(([label, url]) => (
            <a href={url} key={url} onClick={() => setOpen(false)}>
              {label}
              <span>↗</span>
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
