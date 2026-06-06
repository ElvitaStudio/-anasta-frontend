import type { Availability } from "./types";

/** Формат ціни для вітрини: «2 180 000 грн» (лише символ валюти; число з API без змін). */
export function formatPrice(amount: number): string {
  const num = new Intl.NumberFormat("uk-UA", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);
  return `${num.replace(/[\u202f\u00a0]/g, " ")} грн`;
}

/** Аліас для кошика / checkout (те саме відображення). */
export const formatPriceUah = formatPrice;

export function availabilityLabel(a: Availability): string {
  const m: Record<Availability, string> = {
    in_stock: "В наличии",
    low_stock: "Мало на складе",
    preorder: "Под заказ",
    out_of_stock: "Нет в наличии",
  };
  return m[a] || a;
}

export function availabilityStyle(
  a: Availability,
): "ok" | "warn" | "bad" | "pre" {
  if (a === "out_of_stock") return "bad";
  if (a === "low_stock") return "warn";
  if (a === "preorder") return "pre";
  return "ok";
}
