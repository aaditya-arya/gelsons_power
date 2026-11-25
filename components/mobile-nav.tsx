"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import type { MenuGroup } from "@/lib/catalogue";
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
      if (window.innerWidth > 800) setOpen(false);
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
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile navigation">
          <details className="mobile-products">
            <summary>
              Products <span>+</span>
            </summary>
            <Link
              prefetch={false}
              href="/catalogue/"
              onClick={() => setOpen(false)}
            >
              Search the complete catalogue
            </Link>
            {groups.map((g) => (
              <details key={g.id}>
                <summary>
                  {g.name}
                  <span>+</span>
                </summary>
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
              </details>
            ))}
            <Link
              prefetch={false}
              href="/products/"
              onClick={() => setOpen(false)}
            >
              Compare solution families
            </Link>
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
              onClick={() => setOpen(false)}
            >
              {label}
              <span></span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
