"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiBase } from "@/lib/api";
import type { Product } from "@/lib/types";

const inputClass =
  "w-full min-w-0 border-0 border-b border-lux-gold/40 bg-transparent py-1.5 pl-6 pr-7 text-sm text-white outline-none transition-colors duration-200 placeholder:text-lux-muted/70 focus:border-lux-gold";

export function HeaderBrandSearch({
  className = "",
  fullWidth = false,
}: {
  className?: string;
  fullWidth?: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const [brands, setBrands] = useState<string[]>([]);
  const [query, setQuery] = useState(() => searchParams.get("brand") || "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get("brand") || "");
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiBase()}/api/products`);
        if (!res.ok) return;
        const data = (await res.json()) as unknown;
        if (!cancelled && Array.isArray(data)) {
          const unique = Array.from(
            new Set(
              (data as Product[])
                .map((p) => (p.brand || "").trim())
                .filter(Boolean),
            ),
          ).sort((a, b) => a.localeCompare(b, "uk"));
          setBrands(unique);
        }
      } catch {
        /* API недоступний */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter((b) => b.toLowerCase().includes(q));
  }, [brands, query]);

  function goToBrand(brand: string) {
    const trimmed = brand.trim();
    setQuery(trimmed);
    setOpen(false);
    const q = new URLSearchParams();
    if (trimmed) q.set("brand", trimmed);
    const cat = searchParams.get("category");
    const sub = searchParams.get("subcategory");
    if (cat) q.set("category", cat);
    if (sub) q.set("subcategory", sub);
    const qs = q.toString();
    router.push(qs ? `/catalog?${qs}` : "/catalog");
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <label
        className={`relative block ${fullWidth ? "w-full" : "w-36 lg:w-44"}`}
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-lux-gold/90">
          <svg
            className="h-4 w-4"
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
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          placeholder="Пошук за брендом..."
          className={inputClass}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={open ? "Згорнути список брендів" : "Розгорнути список брендів"}
          className="absolute inset-y-0 right-0 flex items-center text-lux-gold/70"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            className={`h-4 w-4 transition-transform duration-200 ${
              open ? "rotate-180" : "rotate-0"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </label>

      {open && brands.length > 0 ? (
        <ul
          className={`absolute left-0 right-0 top-full z-[60] mt-1 max-h-56 overflow-y-auto rounded-lg border border-lux-gold/20 bg-lux-bg/95 py-1 shadow-xl backdrop-blur-md transition-all duration-200 ${
            open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1"
          }`}
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-2 text-sm text-lux-muted">Нічого не знайдено</li>
          ) : (
            filtered.map((brand) => (
              <li key={brand}>
                <button
                  type="button"
                  className="w-full px-4 py-2 text-left text-sm text-white/80 transition-colors duration-200 hover:bg-lux-gold/10 hover:text-lux-gold"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => goToBrand(brand)}
                >
                  {brand}
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
