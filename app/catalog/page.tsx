import { fetchProductsServer } from "@/lib/server-api";
import { CatalogClient } from "./CatalogClient";

export const dynamic = "force-dynamic";

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: { category?: string; subcategory?: string; brand?: string };
}) {
  const products = await fetchProductsServer();
  const categorySlug = searchParams.category?.trim() || null;
  const subcategorySlug = searchParams.subcategory?.trim() || null;
  const brandQuery = searchParams.brand?.trim() || null;

  return (
    <main className="mx-auto max-w-6xl px-3 py-10 md:px-4 md:py-16">
      <p className="text-[10px] font-medium uppercase tracking-[0.45em] text-lux-gold">
        collection
      </p>
      <h1 className="mt-3 font-display text-3xl font-light tracking-tight text-white md:text-5xl">
        Каталог
      </h1>
      <div className="mx-auto mt-5 max-w-2xl text-center md:mt-6">
        <p className="text-[15px] font-light leading-relaxed tracking-wide text-white/95 md:text-lg md:leading-relaxed">
          Брендові сумки та аксесуари premium якості.
        </p>
        <p className="mt-3 font-display text-[15px] font-light leading-snug tracking-wide text-lux-goldHi md:mt-3.5 md:text-lg">
          Те, що говорить про ваш смак без слів.
        </p>
      </div>

      <CatalogClient
        products={products}
        categorySlug={categorySlug}
        subcategorySlug={subcategorySlug}
        brandQuery={brandQuery}
      />
    </main>
  );
}
