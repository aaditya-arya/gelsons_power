"use client";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { ProductCardData } from "@/lib/catalogue";
type Option = { slug: string; name: string };
export function CatalogueBrowser({
  items,
  categories,
  groups,
  initialCategory = "all",
  initialFamily = "all",
  heading = "Explore the range",
}: {
  items: ProductCardData[];
  categories: Option[];
  groups: { id: string; name: string }[];
  initialCategory?: string;
  initialFamily?: string;
  heading?: string;
}) {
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
    setQuery("");
    setCategory(initialCategory);
    setFamily(initialFamily);
    setBrand("all");
    setSort("original");
  }
  return (
    <div className="catalogue-browser">
      <div className="catalogue-toolbar">
        <div>
          <span className="eyebrow">PRODUCT & SERVICE CATALOGUE</span>
          <h2>{heading}</h2>
        </div>
        <p aria-live="polite">
          {filtered.length} of {items.length} listings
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, models or capacity…"
          />
        </label>
        <div className="catalogue-filters">
          {initialFamily === "all" && (
            <label>
              Solution
              <select
                value={family}
                onChange={(e) => setFamily(e.target.value)}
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
                onChange={(e) => setCategory(e.target.value)}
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
            <select value={brand} onChange={(e) => setBrand(e.target.value)}>
              <option value="all">All brands</option>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="original">Catalogue order</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
          <button type="button" className="filter-reset" onClick={reset}>
            <X size={14} />
            Reset
          </button>
        </div>
      </div>
      {filtered.length ? (
        <div className="listing-grid">
          {filtered.map((i) => (
            <article key={i.id} className="listing-card" id={i.slug}>
              <a
                href={`/product/${i.slug}/`}
                className="listing-image"
                aria-label={`View ${i.name}`}
              >
                <img
                  src={i.image}
                  alt={i.name}
                  width="500"
                  height="500"
                  loading="lazy"
                />
                <ArrowUpRight size={19} />
              </a>
              <div className="listing-content">
                <p className="listing-brand">
                  {i.kind === "service"
                    ? "SERVICE & RENTAL"
                    : i.brand || "POWER EQUIPMENT"}
                </p>
                <h3>
                  <a href={`/product/${i.slug}/`}>{i.name}</a>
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
                <a className="listing-details" href={`/product/${i.slug}/`}>
                  View details <ArrowUpRight size={15} />
                </a>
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
      <p className="catalogue-price-note">
        Indicative catalogue prices are a starting point. Confirm the current
        price, exact configuration, GST, delivery and availability when you
        call. Brand names identify listed products and do not imply authorised
        dealership status.
      </p>
    </div>
  );
}
