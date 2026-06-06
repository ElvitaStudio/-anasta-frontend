import type { Product, Review } from "@/lib/types";

/** URL API для Server Components (SSR). */
export function serverApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
}

/** SSR: не падаем при недоступном API (бэкенд выключен, Mini App без сети к API). */
export async function fetchProductsServer(): Promise<Product[]> {
  try {
    const res = await fetch(`${serverApiBase()}/api/products`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchProductServer(id: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `${serverApiBase()}/api/products/${encodeURIComponent(id)}`,
      { cache: "no-store" },
    );
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return (await res.json()) as Product;
  } catch {
    return null;
  }
}

export async function fetchPublishedReviewsServer(
  limit: number,
): Promise<Review[]> {
  try {
    const q = new URLSearchParams({ limit: String(limit) });
    const res = await fetch(`${serverApiBase()}/api/reviews?${q}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as unknown;
    return Array.isArray(data) ? (data as Review[]) : [];
  } catch {
    return [];
  }
}
