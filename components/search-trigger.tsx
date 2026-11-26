"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

export function focusCatalogueSearch() {
  window.dispatchEvent(new CustomEvent("gelsons:focus-search"));
}

export function SearchTrigger({
  className = "",
  label = "Search",
  iconOnly = false,
  onAfterClick,
}: {
  className?: string;
  label?: string;
  iconOnly?: boolean;
  onAfterClick?: () => void;
}) {
  const pathname = usePathname();
  const isCatalogue = pathname?.startsWith("/catalogue");

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onAfterClick?.();
    if (isCatalogue && document.getElementById("catalogue-search")) {
      event.preventDefault();
      if (window.location.hash !== "#catalogue-search") {
        window.history.replaceState(null, "", "#catalogue-search");
      }
      focusCatalogueSearch();
    }
  }

  return (
    <Link
      prefetch={false}
      href="/catalogue/#catalogue-search"
      className={`search-trigger ${className}`.trim()}
      aria-label={label}
      onClick={handleClick}
    >
      <Search size={iconOnly ? 18 : 16} aria-hidden="true" />
      {!iconOnly && <span>{label}</span>}
    </Link>
  );
}
