"use client";

import Link from "next/link";
import { useState } from "react";
import { CATALOG_NAV, catalogHref } from "@/lib/catalog-nav";

/** База — як «Коллекция сезона» (btn-hero-season у globals.css). */
const seasonBtn = "btn-hero-season";

/** Той самий золотий стиль + біла обводка, при hover — чорна. */
const categoryBtn = `${seasonBtn} border-2 border-white hover:border-black`;

export function HomeHeroActions() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div className="flex w-full flex-wrap items-center justify-start gap-3">
      <Link href="/catalog" className={seasonBtn}>
        Коллекция сезона
      </Link>

      {CATALOG_NAV.map((item) =>
        item.children.length === 0 ? (
          <Link
            key={item.slug}
            href={catalogHref(item.slug)}
            className={categoryBtn}
          >
            {item.title}
          </Link>
        ) : (
          <div
            key={item.slug}
            className="group relative shrink-0"
            onMouseEnter={() => setOpenSlug(item.slug)}
            onMouseLeave={() => setOpenSlug(null)}
          >
            <Link href={catalogHref(item.slug)} className={categoryBtn}>
              {item.title}
              <span className="ml-0.5 text-[10px] opacity-80" aria-hidden>
                v
              </span>
            </Link>
            <div
              className={`pointer-events-none absolute left-1/2 top-full z-50 min-w-[10.5rem] -translate-x-1/2 pt-2 transition-all duration-200 ${
                openSlug === item.slug
                  ? "pointer-events-auto visible opacity-100 translate-y-0"
                  : "invisible opacity-0 -translate-y-1 md:group-hover:pointer-events-auto md:group-hover:visible md:group-hover:opacity-100 md:group-hover:translate-y-0"
              }`}
            >
              <div className="overflow-hidden rounded-lg border border-lux-gold/25 bg-lux-bg/95 shadow-xl backdrop-blur-md">
                <div className="h-px w-full bg-gradient-to-r from-lux-gold/60 via-lux-goldHi to-lux-gold/60" />
                <ul className="py-1.5">
                  {item.children.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={catalogHref(item.slug, sub.slug)}
                        className="block px-4 py-2 text-sm text-white/80 transition hover:bg-lux-gold/10 hover:text-lux-gold"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ),
      )}
    </div>
  );
}

export default HomeHeroActions;
