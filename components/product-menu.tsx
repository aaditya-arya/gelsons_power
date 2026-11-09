"use client";
import { useEffect, useRef } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import type { MenuGroup } from "@/lib/catalogue";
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
          <a
            href="/catalogue/"
            onClick={() => {
              if (ref.current) ref.current.open = false;
            }}
          >
            Search all products <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="mega-groups">
          {groups.map((g) => (
            <div key={g.id}>
              <h3>{g.name}</h3>
              {g.categories.map((c) => (
                <a
                  key={c.slug}
                  href={`/catalogue/${c.slug}/`}
                  onClick={() => {
                    if (ref.current) ref.current.open = false;
                  }}
                >
                  {c.name}
                  <span>{c.count}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="mega-menu-foot">
          <a href="/products/">Compare solution families ↗</a>
          <span>Equipment, batteries, power protection & service</span>
        </div>
      </div>
    </details>
  );
}
