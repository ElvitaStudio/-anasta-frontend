"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPriceUah } from "@/lib/format";
import { productMainImageSrc } from "@/lib/product-media";
import { useCart } from "@/lib/cart";

export function ProductCard({
  p,
  compact = false,
}: {
  p: Product;
  compact?: boolean;
}) {
  const src = productMainImageSrc(p);
  const padding = compact ? "p-2" : "p-3 md:p-4";
  const { addItem } = useCart();

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden border-2 bg-[#1a1a18] shadow-lux ring-1 ring-white/[0.03] transition duration-300 ${
        compact ? "rounded-xl" : "rounded-2xl"
      }`}
      style={{ borderColor: "#7a5c1e" }}
    >
      <Link
        href={`/product/${p.id}`}
        className="relative aspect-square w-full shrink-0 overflow-hidden bg-lux-surface"
      >
        {src ? (
          <Image
            src={src}
            alt={p.title}
            fill
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes={
              compact
                ? "(max-width: 1024px) 50vw, 33vw"
                : "(max-width: 640px) 50vw, 25vw"
            }
          />
        ) : null}
      </Link>
      <div className={`flex flex-1 flex-col ${padding}`}>
        <p
          className={
            compact
              ? "text-[9px] font-semibold uppercase tracking-[0.18em]"
              : "text-[10px] font-semibold uppercase tracking-[0.22em]"
          }
          style={{
            backgroundImage:
              "linear-gradient(90deg, #7a5c1e, #c9a84c, #7a5c1e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "200% auto",
            animation: "shimmer 3s linear infinite",
          }}
        >
          {p.brand}
        </p>
        <Link
          href={`/product/${p.id}`}
          className={`line-clamp-2 min-h-[2.5rem] flex-1 font-light text-white transition hover:text-white ${
            compact ? "mt-1 text-xs" : "mt-1.5 text-xs md:text-sm"
          }`}
        >
          {p.title}
        </Link>
        <p
          className={`mt-auto font-bold ${
            compact ? "pt-1.5 text-sm" : "pt-2 text-sm md:text-base"
          }`}
          style={{ color: "#c9a84c" }}
        >
          {formatPriceUah(p.price_rub)}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            addItem(p);
          }}
          className="relative mt-2 w-full overflow-hidden rounded-full py-2 text-xs font-bold uppercase tracking-widest text-white transition active:scale-95"
          style={{
            background:
              "linear-gradient(90deg, #5a3e0e, #c9a84c, #8B6914, #c9a84c, #5a3e0e)",
            backgroundSize: "300% auto",
            animation: "shimmer 2.5s linear infinite",
          }}
        >
          В кошик
        </button>
      </div>
    </article>
  );
}
