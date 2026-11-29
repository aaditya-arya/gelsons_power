"use client";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
import { Search, SlidersHorizontal, LayoutGrid, X } from "lucide-react";
import type { MenuGroup, ProductCardData } from "@/lib/catalogue";

type Option = { slug: string; name: string };

export function CatalogueBrowser({
  items,
  categories,
  groups,
  menuGroups = [],
  activeCategory,
  initialCategory = "all",
  initialFamily = "all",
  heading = "Explore the range",
  basePath,
  initialPage = 1,
}: {
  items: ProductCardData[];
  categories: Option[];
  groups: { id: string; name: string }[];
  menuGroups?: MenuGroup[];
  activeCategory?: string;
  initialCategory?: string;
  initialFamily?: string;
  heading?: string;
  basePath?: string;
  initialPage?: number;
}) {
  const [page, setPage] = useState(initialPage);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [family, setFamily] = useState(initialFamily);
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState("original");
  const [searchHighlighted, setSearchHighlighted] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const filterRef = useRef<HTMLDetailsElement>(null);
  const categoryRef = useRef<HTMLDetailsElement>(null);
  const updateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const alignSearchToTop = useCallback((smooth = false) => {
    const target = searchInputRef.current?.closest("label");
    if (!target) return;
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height || 0;
    const viewportOffset = window.visualViewport?.offsetTop || 0;
    const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - viewportOffset - 8);
    if (Math.abs(top - window.scrollY) < 3) return;
    window.scrollTo({ top, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
  }, []);

  useEffect(() => {
    const realign = () => {
      if (document.activeElement === searchInputRef.current) alignSearchToTop();
    };
    window.visualViewport?.addEventListener("resize", realign);
    window.addEventListener("resize", realign);
    return () => {
      window.visualViewport?.removeEventListener("resize", realign);
      window.removeEventListener("resize", realign);
    };
  }, [alignSearchToTop]);

  const scrollToSearch = useCallback(() => {
    const target = searchBoxRef.current;
    if (!target) return;
    searchInputRef.current?.focus({ preventScroll: true });
    alignSearchToTop(true);
    setSearchHighlighted(true);
    if (highlightTimer.current) clearTimeout(highlightTimer.current);
    highlightTimer.current = setTimeout(() => setSearchHighlighted(false), 1400);
  }, [alignSearchToTop]);

  useEffect(() => {
    if (window.location.hash === "#catalogue-search") {
      requestAnimationFrame(() => scrollToSearch());
    }
    function onHashChange() {
      if (window.location.hash === "#catalogue-search") scrollToSearch();
    }
    function onFocusSearch() {
      scrollToSearch();
    }
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("gelsons:focus-search", onFocusSearch);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("gelsons:focus-search", onFocusSearch);
      if (updateTimer.current) clearTimeout(updateTimer.current);
      if (highlightTimer.current) clearTimeout(highlightTimer.current);
    };
  }, [scrollToSearch]);

  function triggerUpdateFeedback() {
    setIsUpdating(true);
    if (updateTimer.current) clearTimeout(updateTimer.current);
    updateTimer.current = setTimeout(() => setIsUpdating(false), 260);
  }

  const brands = useMemo(
    () =>
      [...new Set(items.map((i) => i.brand).filter(Boolean))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [items],
  );
  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const result = items.filter(
      (i) =>
        (category === "all" || i.categorySlug === category) &&
        (family === "all" || i.family === family) &&
        (brand === "all" || i.brand === brand) &&
        words.every((w) =>
          `${i.name} ${i.variant} ${i.brand} ${i.model} ${i.capacity}`
            .toLowerCase()
            .includes(w),
        ),
    );
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [items, query, category, family, brand, sort]);

  function reset() {
    setPage(1);
    setQuery("");
    setCategory(initialCategory);
    setFamily(initialFamily);
    setBrand("all");
    setSort("original");
    triggerUpdateFeedback();
  }

  const activeFilters = Boolean(
    query.trim() ||
    category !== initialCategory ||
    family !== initialFamily ||
    brand !== "all" ||
    sort !== "original",
  );
  const pages = basePath ? Math.ceil(filtered.length / CATALOGUE_PAGE_SIZE) : 1;
  const currentPage = Math.min(
    activeFilters ? page : initialPage,
    Math.max(1, pages),
  );
  const start = basePath ? (currentPage - 1) * CATALOGUE_PAGE_SIZE : 0;
  const visible = basePath
    ? filtered.slice(start, start + CATALOGUE_PAGE_SIZE)
    : filtered;

  function changeFilter(update: () => void) {
    update();
    setPage(1);
    triggerUpdateFeedback();
  }
  function changeResultsPage(next: number) {
    setPage(next);
    triggerUpdateFeedback();
    document.getElementById("catalogue-results")?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start",
    });
  }

  return (
    <div className="catalogue-browser" id="catalogue-results" data-search-focused={searchFocused}>
      <div className="catalogue-toolbar">
        <div>
          <span className="eyebrow">PRODUCT & SERVICE CATALOGUE</span>
          <h2>{heading}</h2>
        </div>
        <p className="catalogue-results-count" aria-live="polite" aria-atomic="true">
          {isUpdating && <span className="spinner-ring small" aria-hidden="true" />}
          {filtered.length
            ? `${start + 1}–${start + visible.length} of ${filtered.length}`
            : "0"}{" "}
          listings
        </p>
      </div>
      <div
        className="catalogue-controls"
        id="catalogue-search"
        ref={searchBoxRef}
        data-highlighted={searchHighlighted}
      >
        <label className="catalogue-search">
          <span className="sr-only">
            Search by product, brand, capacity or model
          </span>
          <span className="catalogue-search-icon" aria-hidden="true">
            {isUpdating ? (
              <span className="spinner-ring small" />
            ) : (
              <Search size={18} />
            )}
          </span>
          <input
            ref={searchInputRef}
            type="search"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            value={query}
            onFocus={() => {
              setSearchFocused(true);
              if (filterRef.current) filterRef.current.open = false;
              if (categoryRef.current) categoryRef.current.open = false;
              requestAnimationFrame(() => alignSearchToTop(true));
            }}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => {
              changeFilter(() => setQuery(e.target.value));
              requestAnimationFrame(() => alignSearchToTop());
            }}
            placeholder="Search UPS, batteries, brands…"
            onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={() => {
                changeFilter(() => setQuery(""));
                searchInputRef.current?.focus();
              }}
            >
              <X size={16} />
            </button>
          )}
        </label>

        <details className="filter-disclosure" ref={filterRef} onToggle={(e) => { if (e.currentTarget.open && categoryRef.current) categoryRef.current.open = false; }}>
          <summary>
            <span className="disclosure-title">
              <SlidersHorizontal size={16} aria-hidden="true" />
              Filter & sort
            </span>
            <span className="disclosure-hint">
              {activeFilters ? "Filters applied" : "Solution, category, brand"}
            </span>
            <span className="disclosure-plus" aria-hidden="true">+</span>
          </summary>
          <div className="catalogue-filters">
            {initialFamily === "all" && (
              <label>
                Solution
                <select
                  value={family}
                  onChange={(e) =>
                    changeFilter(() => setFamily(e.target.value))
                  }
                >
                  <option value="all">All solutions</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {initialCategory === "all" && (
              <label>
                Category
                <select
                  value={category}
                  onChange={(e) =>
                    changeFilter(() => setCategory(e.target.value))
                  }
                >
                  <option value="all">All categories</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Brand
              <select
                value={brand}
                onChange={(e) => changeFilter(() => setBrand(e.target.value))}
              >
                <option value="all">All brands</option>
                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label>
              Sort
              <select
                value={sort}
                onChange={(e) => changeFilter(() => setSort(e.target.value))}
              >
                <option value="original">Catalogue order</option>
                <option value="name">Name A–Z</option>
              </select>
            </label>
            <button type="button" className="filter-reset" onClick={reset}>
              <X size={14} />
              Reset
            </button>
          </div>
        </details>

        {menuGroups.length > 0 && (
          <details className="mobile-category-panel" ref={categoryRef} onToggle={(e) => { if (e.currentTarget.open && filterRef.current) filterRef.current.open = false; }}>
            <summary>
              <span className="disclosure-title">
                <LayoutGrid size={16} aria-hidden="true" />
                Categories
              </span>
              <span className="disclosure-plus" aria-hidden="true">+</span>
            </summary>
            <nav aria-label="Mobile catalogue categories">
              <Link
                prefetch={false}
                href="/catalogue/"
                aria-current={!activeCategory ? "page" : undefined}
                className="all-categories"
              >
                All products & services
              </Link>
              {menuGroups.map((group) => (
                <div className="sidebar-group" key={group.id}>
                  <h3>{group.name}</h3>
                  {group.categories.map((c) => (
                    <Link
                      prefetch={false}
                      key={c.slug}
                      href={`/catalogue/${c.slug}/`}
                      aria-current={activeCategory === c.slug ? "page" : undefined}
                    >
                      <span>{c.name}</span>
                      <small>{c.count}</small>
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </details>
        )}

        {activeFilters && (
          <button type="button" className="active-filter-reset" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length ? (
        <div className="listing-grid" data-updating={isUpdating} aria-busy={isUpdating}>
          {visible.map((i) => (
            <article key={i.id} className="listing-card" id={i.slug}>
              <Link
                prefetch={false}
                href={`/product/${i.slug}/`}
                className="listing-image"
                aria-label={`View ${i.name}`}
              >
                <img
                  src={i.image}
                  alt={i.name}
                  width="500"
                  height="500"
                  loading={visible.indexOf(i) < 3 ? "eager" : "lazy"}
                />
              </Link>
              <div className="listing-content">
                <p className="listing-brand">
                  {i.kind === "service"
                    ? "SERVICE & RENTAL"
                    : i.brand || "POWER EQUIPMENT"}
                </p>
                <h3>
                  <Link prefetch={false} href={`/product/${i.slug}/`}>
                    {i.name}
                  </Link>
                </h3>
                {i.variant && <p className="listing-variant">{i.variant}</p>}
                <p className="listing-price">
                  {i.price ? (
                    <>
                      Indicative ₹{i.price.amount} <span>/ {i.price.unit}</span>
                    </>
                  ) : (
                    <>Call for current price</>
                  )}
                </p>
                <Link
                  prefetch={false}
                  className="listing-details"
                  href={`/product/${i.slug}/`}
                >
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty">
          <Search size={28} />
          <h3>No matching listings.</h3>
          <p>Try a broader search or reset the filters.</p>
          <button className="button dark" type="button" onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
      {pages > 1 && basePath && (
        <nav
          className="catalogue-pagination"
          aria-label="Product results pages"
        >
          <p>
            Page {currentPage} of {pages}
          </p>
          <div className="pagination-pages">
            {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
              <Fragment key={n}>
              {((n === currentPage - 1 && currentPage > 3) || (n === pages && currentPage < pages - 2)) && <span className="pagination-ellipsis" aria-hidden="true">…</span>}
              {(
              activeFilters ? (
                <button
                  key={n}
                  type="button"
                  aria-label={`Page ${n}`}
                  aria-current={n === currentPage ? "page" : undefined}
                  className={n !== 1 && n !== pages && Math.abs(n - currentPage) > 1 ? "pagination-distant" : undefined}
                  onClick={() => changeResultsPage(n)}
                >
                  {n}
                </button>
              ) : (
                <Link
                  prefetch={false}
                  key={n}
                  href={`${cataloguePageHref(basePath, n)}#catalogue-results`}
                  aria-label={`Page ${n}`}
                  aria-current={n === currentPage ? "page" : undefined}
                  className={n !== 1 && n !== pages && Math.abs(n - currentPage) > 1 ? "pagination-distant" : undefined}
                >
                  {n}
                </Link>
              ))}
              </Fragment>
            ))}
          </div>
          <div className="pagination-directions">
            {currentPage === 1 ? <button type="button" disabled>Previous</button> : activeFilters ? <button type="button" onClick={() => changeResultsPage(currentPage - 1)}>Previous</button> : <Link prefetch={false} href={`${cataloguePageHref(basePath, currentPage - 1)}#catalogue-results`}>Previous</Link>}
            {currentPage === pages ? <button type="button" disabled>Next</button> : activeFilters ? <button type="button" onClick={() => changeResultsPage(currentPage + 1)}>Next</button> : <Link prefetch={false} href={`${cataloguePageHref(basePath, currentPage + 1)}#catalogue-results`}>Next</Link>}
          </div>
        </nav>
      )}
      <p className="catalogue-price-note">
        Indicative catalogue prices are a starting point. Confirm the current
        price, exact configuration, GST, delivery and availability when you
        call. Brand names identify listed products and do not imply authorised
        dealership status.
      </p>
    </div>
  );
}
