"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { resolveCatalogFilters } from "@/lib/catalog-nav";
import type { Product } from "@/lib/types";

type Props = {
  products: Product[];
  categorySlug: string | null;
  subcategorySlug: string | null;
  brandQuery: string | null;
};

function matchesFilters(
  p: Product,
  category: string | null,
  subcategory: string | null,
  brandQ: string,
): boolean {
  if (brandQ) {
    const b = (p.brand || "").toLowerCase();
    if (!b.includes(brandQ.toLowerCase())) return false;
  }
  if (category) {
    if ((p.category || "").trim() !== category) return false;
  }
  if (subcategory) {
    if ((p.subcategory || "").trim() !== subcategory) return false;
  }
  return true;
}

export function CatalogClient({
  products,
  categorySlug,
  subcategorySlug,
  brandQuery,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [brandQ, setBrandQ] = useState(brandQuery || "");

  useEffect(() => {
    setBrandQ(searchParams.get("brand") || brandQuery || "");
  }, [searchParams, brandQuery]);

  function updateBrandInUrl(value: string) {
    const q = new URLSearchParams(searchParams.toString());
    const trimmed = value.trim();
    if (trimmed) q.set("brand", trimmed);
    else q.delete("brand");
    const qs = q.toString();
    router.replace(qs ? `/catalog?${qs}` : "/catalog");
  }

  const { category, subcategory } = useMemo(
    () => resolveCatalogFilters(categorySlug, subcategorySlug),
    [categorySlug, subcategorySlug],
  );

  const filtered = useMemo(
    () =>
      products.filter((p) =>
        matchesFilters(p, category, subcategory, brandQ.trim()),
      ),
    [products, category, subcategory, brandQ],
  );

  return (
    <>
      <div className="mx-auto mt-8 max-w-md md:mt-10">
        <label className="relative block">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-lux-gold">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20L16.5 16.5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="search"
            value={brandQ}
            onChange={(e) => {
              const v = e.target.value;
              setBrandQ(v);
              updateBrandInUrl(v);
            }}
            placeholder="Пошук за брендом..."
            className="w-full border-0 border-b border-lux-gold/30 bg-transparent py-2.5 pl-8 pr-2 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-lux-muted/60 focus:border-lux-gold"
            autoComplete="off"
          />
        </label>
      </div>

      <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-lux-gold/35 to-transparent md:my-12" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-6">
        {filtered.map((p) => (
          <div
            key={`${p.id}-${brandQ}-${category ?? ""}-${subcategory ?? ""}`}
            className="h-full opacity-0 animate-catalog-card-in"
          >
            <ProductCard p={p} compact />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-sm text-lux-muted">
          Нічого не знайдено за цими фільтрами.
        </p>
      )}
    </>
  );
}
