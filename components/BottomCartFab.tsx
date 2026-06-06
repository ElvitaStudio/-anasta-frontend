"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cartCount } from "@/lib/cart";

export function BottomCartFab() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const sync = () => setN(cartCount());
    sync();
    window.addEventListener("anasta-cart", sync);
    return () => window.removeEventListener("anasta-cart", sync);
  }, []);
  if (n <= 0) return null;
  return (
    <Link
      href="/cart"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 min-w-[3.25rem] items-center justify-center rounded-full border border-lux-gold/45 bg-lux-bg/95 px-4 text-sm font-medium text-lux-gold shadow-lg backdrop-blur-md transition hover:border-lux-goldHi hover:text-lux-goldHi lg:bottom-8 lg:right-8"
    >
      Кошик
      <span className="ml-2 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-lux-gold/20 px-1.5 text-xs tabular-nums text-white">
        {n}
      </span>
    </Link>
  );
}
