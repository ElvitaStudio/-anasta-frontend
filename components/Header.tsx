"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { HeaderBrandSearch } from "@/components/HeaderBrandSearch";

const staticLinks = [
  { href: "/", label: "Головна" },
  { href: "/catalog", label: "Каталог" },
  { href: "/cart", label: "Корзина" },
];

export function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, searchParams]);

  function isCatalogActive(): boolean {
    return pathname === "/catalog" || pathname.startsWith("/catalog");
  }

  function isStaticActive(href: string): boolean {
    if (href === "/catalog") return isCatalogActive();
    return pathname === href;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-lux-gold/15 bg-lux-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-3 py-3 md:px-4 md:py-4">
        <Link
          href="/"
          className="flex flex-col leading-tight transition-opacity hover:opacity-90"
        >
          <span className="text-xs tracking-widest text-white/80">ANASTA</span>
          <span className="text-sm font-semibold tracking-widest text-lux-gold">
            LUXE BUYER
          </span>
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-md border border-lux-gold/20 text-lux-gold md:hidden"
          aria-label={mobileOpen ? "Закрити меню" : "Відкрити меню"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-5 origin-center bg-current transition ${
              mobileOpen ? "translate-y-[5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition ${
              mobileOpen ? "scale-x-0 opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 origin-center bg-current transition ${
              mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </button>

        <div className="hidden flex-1 items-center justify-end gap-4 md:flex lg:gap-6">
          <HeaderBrandSearch />
          <nav className="flex items-center gap-1 md:gap-2 lg:gap-3">
            {staticLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-2 py-1 text-sm tracking-wide transition ${
                  isStaticActive(l.href)
                    ? "text-lux-gold after:absolute after:bottom-0 after:left-2 after:right-2 after:h-px after:bg-lux-gold"
                    : "text-white/75 hover:text-lux-gold"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-lux-gold/15 bg-lux-bg/98 px-3 pb-4 pt-2 md:hidden">
          <HeaderBrandSearch className="mb-3" fullWidth />
          <div className="flex flex-col gap-1">
            {staticLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-3 py-2.5 text-sm ${
                  isStaticActive(l.href)
                    ? "bg-lux-gold/15 text-lux-gold"
                    : "text-white/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
