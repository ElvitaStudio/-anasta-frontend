import type { Product } from "./types";

export type LuxuryBadges = {
  bestseller: boolean;
  limited: boolean;
};

/** Декоративные маркетинговые метки витрины (без изменения данных API). */
export function getLuxuryBadges(p: Product): LuxuryBadges {
  const bestseller = p.price_rub >= 350_000 || p.id % 4 === 1;
  const limited =
    p.availability === "low_stock" ||
    p.availability === "preorder" ||
    p.id % 5 === 2;
  return { bestseller, limited };
}
