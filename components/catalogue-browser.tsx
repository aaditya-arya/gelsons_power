"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CATALOGUE_PAGE_SIZE,
  cataloguePageHref,
} from "@/lib/catalogue-pagination";
import { Search, X } from "lucide-react";
import type { ProductCardData } from "@/lib/catalogue";
type Option = { slug: string; name: string };
export function CatalogueBrowser({
  items,
  categories,
  groups,
  initialCategory = "all",
  initialFamily = "all",
  heading = "Explore the range",
  basePath,
  initialPage = 1,
}: {
  items: ProductCardData[];
  categories: Option[];
  groups: { id: string; name: string }[];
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
  }
  return (
    <div className="catalogue-browser" id="catalogue-results">
      <div className="catalogue-toolbar">
        <div>
          <span className="eyebrow">PRODUCT & SERVICE CATALOGUE</span>
          <h2>{heading}</h2>
        </div>
        <p aria-live="polite">
          {filtered.length
            ? `${start + 1}–${start + visible.length} of ${filtered.length}`
            : "0"}{" "}
          listings
        </p>
      </div>
      <div className="catalogue-controls">
        <label className="catalogue-search">
          <span className="sr-only">
            Search by product, brand, capacity or model
          </span>
          <Search size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => changeFilter(() => setQuery(e.target.value))}
            placeholder="Search products, brands, models or capacity…"
          />
        </label>
        <details className="filter-disclosure">
          <summary>
            Filter & sort{" "}
            <span>
              {activeFilters ? "Filters applied" : "Solution, category, brand"}
            </span>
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
        {activeFilters && (
          <button type="button" className="active-filter-reset" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>
      {filtered.length ? (
        <div className="listing-grid">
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
          <div>
            {Array.from({ length: pages }, (_, n) => n + 1).map((n) =>
              activeFilters ? (
                <button
                  key={n}
                  type="button"
                  aria-label={`Page ${n}`}
                  aria-current={n === currentPage ? "page" : undefined}
                  onClick={() => {
                    setPage(n);
                    document
                      .getElementById("catalogue-results")
                      ?.scrollIntoView({ block: "start" });
                  }}
                >
                  {n}
                </button>
              ) : (
                <Link
                  prefetch={false}
                  key={n}
                  href={cataloguePageHref(basePath, n)}
                  aria-label={`Page ${n}`}
                  aria-current={n === currentPage ? "page" : undefined}
                >
                  {n}
                </Link>
              ),
            )}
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
