"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import type { MenuGroup } from "@/lib/catalogue";
import { SearchTrigger } from "./search-trigger";
export function ProductMenu({ groups }: { groups: MenuGroup[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        ref.current.open = false;
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <details
      ref={ref}
      className="product-nav-menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          ref.current!.open = false;
          ref.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Products <ChevronDown size={13} />
      </summary>
      <div className="mega-menu">
        <div className="mega-menu-head">
          <div>
            <span className="eyebrow">THE COMPLETE RANGE</span>
            <h2>Find what powers your next step.</h2>
          </div>
          <SearchTrigger
            className="mega-search-btn"
            label="Search products"
            onAfterClick={() => {
              if (ref.current) ref.current.open = false;
            }}
          />
        </div>
        <div className="mega-groups">
          {groups.map((g) => (
            <div key={g.id}>
              <h3>{g.name}</h3>
              {g.categories.map((c) => (
                <Link
                  prefetch={false}
                  key={c.slug}
                  href={`/catalogue/${c.slug}/`}
                  onClick={() => {
                    if (ref.current) ref.current.open = false;
                  }}
                >
                  {c.name}
                  <span>{c.count}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mega-menu-foot">
          <Link prefetch={false} href="/products/">
            Compare solution families
          </Link>
          <span>Equipment, batteries, power protection & service</span>
        </div>
      </div>
    </details>
  );
}
