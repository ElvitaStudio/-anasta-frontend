"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiBase } from "@/lib/api";
import { cartCount, getCart, removeFromCart, updateQty } from "@/lib/cart";
import { formatPriceUah } from "@/lib/format";
import type { Product } from "@/lib/types";
import { productMainImageSrc } from "@/lib/product-media";

export default function CartPage() {
  const [lines, setLines] = useState(() => getCart());
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const sync = () => setLines(getCart());
    window.addEventListener("anasta-cart", sync);
    return () => window.removeEventListener("anasta-cart", sync);
  }, []);

  useEffect(() => {
    if (lines.length === 0) {
      setProducts([]);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiBase()}/api/products`);
        if (!res.ok) return;
        const all = (await res.json()) as unknown;
        if (!cancelled && Array.isArray(all))
          setProducts(all as Product[]);
      } catch {
        /* API недоступен — остаёмся без карточек, разметка корзины не падает */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lines]);

  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const total = lines.reduce(
    (s, l) => s + (byId[l.productId]?.price_rub || 0) * l.quantity,
    0,
  );

  if (lines.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-center md:py-28">
        <p className="text-[10px] uppercase tracking-[0.4em] text-lux-gold">
          cart
        </p>
        <h1 className="mt-4 font-display text-3xl font-light text-white">
          Корзина пуста
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-lux-muted">
          Выберите сумку в каталоге — премиальная витрина и плавные анимации уже
          настроены.
        </p>
        <Link
          href="/catalog"
          className="btn-gold-animated mt-10 inline-flex justify-center"
        >
          Перейти в каталог
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-3 pb-28 pt-10 md:px-4 md:pb-32 md:pt-14">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-lux-gold">
            shopping bag
          </p>
          <h1 className="mt-1 font-display text-3xl font-light text-white md:text-4xl">
            Корзина
          </h1>
          <p className="mt-2 text-sm text-lux-muted">
            {cartCount()} {cartCount() === 1 ? "позиция" : "позиций"} · проверьте
            состав перед оплатой
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-4 md:space-y-5">
          {lines.map((l) => {
            const p = byId[l.productId];
            if (!p) return null;
            const lineTotal = p.price_rub * l.quantity;
            return (
              <li
                key={l.productId}
                className="flex gap-4 rounded-2xl border border-lux-border/80 bg-lux-card/70 p-4 shadow-lux transition hover:border-lux-gold/20 md:gap-5 md:p-5"
              >
                <Link
                  href={`/product/${p.id}`}
                  className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-lux-surface ring-1 ring-white/5 transition hover:ring-lux-gold/30 md:h-32 md:w-28"
                >
                  <Image
                    src={productMainImageSrc(p)}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lux-gold">
                    {p.brand}
                  </p>
                  <Link
                    href={`/product/${p.id}`}
                    className="mt-1 font-light text-lux-text transition hover:text-white"
                  >
                    {p.title}
                  </Link>
                  <p className="mt-2 text-xs text-lux-muted">
                    {formatPriceUah(p.price_rub)} за шт.
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    <div className="flex items-center gap-2 rounded-full border border-lux-border bg-lux-deep/50 p-1">
                      <button
                        type="button"
                        aria-label="Меньше"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-lux-muted transition hover:bg-lux-card hover:text-white"
                        onClick={() => updateQty(l.productId, l.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="min-w-[2rem] text-center text-sm tabular-nums text-lux-text">
                        {l.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Больше"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-lux-muted transition hover:bg-lux-card hover:text-white"
                        onClick={() => updateQty(l.productId, l.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="text-xs uppercase tracking-wider text-red-300/80 transition hover:text-red-200"
                      onClick={() => removeFromCart(l.productId)}
                    >
                      Удалить
                    </button>
                  </div>
                  <p className="mt-3 text-right price-premium text-lg sm:hidden">
                    {formatPriceUah(lineTotal)}
                  </p>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <p className="text-xs uppercase tracking-wider text-lux-muted">
                    Сумма
                  </p>
                  <p className="price-premium mt-1 text-xl">{formatPriceUah(lineTotal)}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-lux-gold/25 bg-gradient-to-b from-lux-card/95 to-lux-deep/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)_inset] ring-1 ring-white/[0.06] backdrop-blur-md md:p-7">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-lux-gold">
              итого
            </p>
            <p className="price-premium mt-3 text-3xl md:text-4xl">
              {formatPriceUah(total)}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-lux-muted">
              Включая все позиции. Доставка и комиссии — по согласованию с
              консьержем.
            </p>
            <Link
              href="/checkout"
              className="btn-gold-checkout mt-8 flex w-full justify-center text-center"
            >
              Оформить заказ
            </Link>
            <Link
              href="/catalog"
              className="mt-4 block text-center text-xs text-lux-muted underline-offset-4 hover:text-lux-goldHi"
            >
              Продолжить покупки
            </Link>
          </div>
        </aside>
      </div>

      {/* mobile: плавающий блок итога (Mini App + safe area) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="pointer-events-auto mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-2xl border border-lux-gold/20 bg-lux-bg/92 px-4 py-3.5 shadow-[0_-12px_48px_rgba(0,0,0,0.45),0_0_40px_rgba(201,162,39,0.08)] backdrop-blur-xl ring-1 ring-white/[0.05]">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-lux-muted">
              Итого
            </p>
            <p className="price-premium text-xl tabular-nums">{formatPriceUah(total)}</p>
          </div>
          <Link
            href="/checkout"
            className="btn-gold-checkout shrink-0 px-6 py-2.5 text-xs font-semibold tracking-wide"
          >
            Оформить
          </Link>
        </div>
      </div>
    </main>
  );
}
