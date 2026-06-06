"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { availabilityLabel, availabilityStyle, formatPriceUah } from "@/lib/format";
import type { Product } from "@/lib/types";
import { productGallerySrcs, productMainImageSrc } from "@/lib/product-media";

const badge: Record<ReturnType<typeof availabilityStyle>, string> = {
  ok: "border-emerald-500/30 text-emerald-200/90",
  warn: "border-amber-500/35 text-amber-100/90",
  bad: "border-red-500/30 text-red-200/90",
  pre: "border-sky-500/30 text-sky-100/90",
};

export function ProductDetailView({ product: p }: { product: Product }) {
  const gallery = productGallerySrcs(p);
  const [idx, setIdx] = useState(0);
  const main = gallery[idx] || productMainImageSrc(p);
  const st = availabilityStyle(p.availability);

  return (
    <main className="mx-auto max-w-5xl px-3 py-10 md:px-4 md:py-16">
      <Link
        href="/catalog"
        className="text-xs text-lux-muted transition hover:text-lux-goldHi"
      >
        ← До каталогу
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-lux-border/80 bg-lux-surface ring-1 ring-white/[0.04]">
            {main ? (
              <Image
                src={main}
                alt={p.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : null}
          </div>
          {gallery.length > 1 ? (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {gallery.map((url, i) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`relative h-16 w-14 shrink-0 overflow-hidden rounded-lg ring-1 transition ${
                    i === idx ? "ring-lux-gold" : "ring-white/10 hover:ring-lux-gold/40"
                  }`}
                >
                  <Image src={url} alt="" fill className="object-cover" sizes="56px" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-lux-gold">
            {p.brand}
          </p>
          <h1 className="mt-3 font-display text-3xl font-light text-white md:text-4xl">
            {p.title}
          </h1>
          <p
            className={`mt-4 inline-flex rounded-full border px-3 py-1 text-xs ${badge[st]}`}
          >
            {availabilityLabel(p.availability)}
          </p>
          <p className="price-premium mt-6 text-3xl md:text-4xl">
            {formatPriceUah(p.price_rub)}
          </p>
          {p.description ? (
            <p className="mt-6 text-sm leading-relaxed text-lux-muted md:text-base">
              {p.description}
            </p>
          ) : null}
          <button
            type="button"
            disabled={p.availability === "out_of_stock"}
            onClick={() => addToCart(p.id, 1)}
            className="btn-gold-animated mt-10 w-full max-w-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Додати до кошика
          </button>
        </div>
      </div>
    </main>
  );
}
