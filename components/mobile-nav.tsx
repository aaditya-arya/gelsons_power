"use client";
import { useState } from "react";
export function MobileNav() {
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
          {[
            ["Products", "/products/"],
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
