"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import type { MenuGroup } from "@/lib/catalogue";
import { SearchTrigger } from "./search-trigger";

export function MobileNav({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function resize() {
      if (window.innerWidth > 1150) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  return (
    <div className="mobile-nav" ref={ref}>
      <div className="mobile-nav-bar">
        <SearchTrigger
          className="mobile-header-search"
          label="Search catalogue"
          iconOnly
          onAfterClick={() => setOpen(false)}
        />
        <button
          ref={button}
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <nav id="mobile-menu" aria-label="Mobile navigation">
            <SearchTrigger
              className="mobile-drawer-search"
              label="Search products & catalogue"
              rotating
              onAfterClick={() => setOpen(false)}
            />
            <details className="mobile-products">
              <summary>
                Products{" "}
                <span className="disclosure-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="mobile-products-body">
                <Link prefetch={false} href="/catalogue/" className="mobile-view-all" onClick={() => setOpen(false)}>
                  View all products
                </Link>
                {groups.map((g) => (
                  <details key={g.id}>
                    <summary>
                      {g.name}
                      <span className="disclosure-plus" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="mobile-sub-links">
                      {g.categories.map((c) => (
                        <Link
                          prefetch={false}
                          href={`/catalogue/${c.slug}/`}
                          key={c.slug}
                          onClick={() => setOpen(false)}
                        >
                          {c.name}
                          <small>{c.count}</small>
                        </Link>
                      ))}
                    </div>
                  </details>
                ))}
                <Link
                  prefetch={false}
                  href="/products/"
                  className="mobile-compare-link"
                  onClick={() => setOpen(false)}
                >
                  Explore products & services
                </Link>
              </div>
            </details>
            {[
              ["Services", "/services/"],
              ["About us", "/about/"],
              ["Resources", "/resources/"],
              ["Contact", "/contact/"],
            ].map(([label, url]) => (
              <Link
                prefetch={false}
                href={url}
                key={url}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}
