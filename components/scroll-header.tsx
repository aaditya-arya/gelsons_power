"use client";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export function ScrollHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > window.innerHeight * 0.3);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return <header className="header" data-scrolled={scrolled}>{children}</header>;
}
