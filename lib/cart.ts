"use client";

import type { CartLine } from "./types";

const KEY = "anasta_cart";

export function emitCart() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("anasta-cart"));
  }
}

export function getCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as CartLine[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/** Возвращает false если localStorage недоступен (режим инкогнито Safari и др.). */
export function setCart(lines: CartLine[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
    emitCart();
    return true;
  } catch {
    return false;
  }
}

export function addToCart(productId: number, qty = 1): boolean {
  const lines = getCart();
  const exists = lines.some((l) => l.productId === productId);
  const updated = exists
    ? lines.map((l) =>
        l.productId === productId
          ? { ...l, quantity: l.quantity + qty }
          : l,
      )
    : [...lines, { productId, quantity: qty }];
  return setCart(updated);
}

export function removeFromCart(productId: number): boolean {
  return updateQty(productId, 0);
}

export function updateQty(productId: number, quantity: number): boolean {
  const lines = getCart();
  const updated =
    quantity <= 0
      ? lines.filter((l) => l.productId !== productId)
      : lines.map((l) =>
          l.productId === productId ? { ...l, quantity } : l,
        );
  return setCart(updated);
}

export function cartCount(): number {
  return getCart().reduce((s, l) => s + l.quantity, 0);
}

/** Хук для кнопки «В кошик» у картках товару. */
export function useCart() {
  function addItem(p: { id: number }): boolean {
    return addToCart(p.id, 1);
  }
  return { addItem };
}
