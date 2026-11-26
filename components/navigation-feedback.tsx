"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationFeedback() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [pending, setPending] = useState(false);
  const pendingSince = useRef<number>(0);

  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-heading, .reading-block, .about-layout, .selection-advice, .listing-card",
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.05 },
    );
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.reveal = "waiting";
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      elements.forEach((element) => delete element.dataset.reveal);
    };
  }, [pathname, search]);

  useEffect(() => {
    const elapsed = Date.now() - pendingSince.current;
    const delay = pending && elapsed < 220 ? 220 - elapsed : 0;
    const timer = setTimeout(() => setPending(false), delay);
    return () => clearTimeout(timer);
  }, [pathname, search, pending]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    function finish() {
      setPending(false);
      clearTimeout(timeout);
    }
    function navigate(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const hrefAttr = link.getAttribute("href") || "";
      if (hrefAttr.startsWith("tel:") || hrefAttr.startsWith("mailto:") || hrefAttr.startsWith("#"))
        return;
      const target = new URL(link.href, location.href);
      if (
        target.origin !== location.origin ||
        target.pathname + target.search === location.pathname + location.search
      )
        return;
      pendingSince.current = Date.now();
      setPending(true);
      clearTimeout(timeout);
      timeout = setTimeout(finish, 12000);
    }
    document.addEventListener("click", navigate, true);
    window.addEventListener("pageshow", finish);
    window.addEventListener("popstate", finish);
    return () => {
      document.removeEventListener("click", navigate, true);
      window.removeEventListener("pageshow", finish);
      window.removeEventListener("popstate", finish);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <div
        className="navigation-progress"
        data-active={pending}
        aria-hidden="true"
      >
        <span />
      </div>
      <div
        className="navigation-spinner"
        data-active={pending}
        role="status"
        aria-live="polite"
      >
        <span className="spinner-ring" aria-hidden="true" />
        <span>Loading…</span>
      </div>
    </>
  );
}
