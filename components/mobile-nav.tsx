"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Boxes, Wrench } from "lucide-react";
import type { MenuGroup } from "@/lib/catalogue";
import { SearchTrigger } from "./search-trigger";

export function MobileNav({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function close(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = Array.from(ref.current?.querySelectorAll<HTMLElement>("a[href], button, summary") || [])
          .filter((element) => element.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first?.focus();
        }
      }
    }
    function resize() {
      if (window.innerWidth > 1150) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.body.style.overflow = previousOverflow;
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
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      {open && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => { setOpen(false); button.current?.focus(); }}
          />
          <nav id="mobile-menu" aria-label="Mobile navigation">
            <SearchTrigger
              className="mobile-drawer-search"
              label="Search products & catalogue"
              rotating
              onAfterClick={() => setOpen(false)}
            />
            <div className="mobile-menu-shortcuts">
              <Link prefetch={false} href="/catalogue/" onClick={() => setOpen(false)}><Boxes size={21} aria-hidden="true" /><span>All products</span></Link>
              <Link prefetch={false} href="/services/" onClick={() => setOpen(false)}><Wrench size={21} aria-hidden="true" /><span>UPS services</span></Link>
            </div>
            <details className="mobile-products">
              <summary>
                Browse product categories{" "}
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
