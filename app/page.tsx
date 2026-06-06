import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { HomeReviewsSection } from "@/components/HomeReviewsSection";
import { ProductCard } from "@/components/ProductCard";
import { TrustStrip } from "@/components/TrustStrip";
import { productMainImageSrc } from "@/lib/product-media";
import { fetchProductsServer } from "@/lib/server-api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await fetchProductsServer();
  const featured = products.slice(0, 4);
  const heroImage = products[0]
    ? productMainImageSrc(products[0])
    : undefined;

  return (
    <main>
      <HomeHero heroImage={heroImage} />

      <TrustStrip />

      <section className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div
          className="absolute inset-x-4 -top-px h-px bg-gradient-to-r from-transparent via-lux-gold/35 to-transparent md:inset-x-8"
          aria-hidden
        />
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-lux-gold">
              curated selection
            </p>
            <h2 className="mt-2 font-display text-2xl font-light text-white md:text-3xl">
              Избранное витрины
            </h2>
            <div className="mx-auto mt-3 max-w-xl text-center md:mx-0 md:max-w-md md:text-left">
              <p className="text-[15px] font-light leading-relaxed tracking-wide text-white/95 md:text-base md:leading-relaxed">
                Брендові сумки та аксесуари premium якості.
              </p>
              <p className="mt-2.5 font-display text-[15px] font-light leading-snug tracking-wide text-lux-goldHi md:mt-3 md:text-base">
                Те, що говорить про ваш смак без слів.
              </p>
            </div>
          </div>
          <Link
            href="/catalog"
            className="shrink-0 self-start rounded-full border border-lux-border px-6 py-2.5 text-sm text-lux-gold transition hover:border-lux-gold/50 hover:text-lux-goldHi md:self-auto"
          >
            Весь каталог →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {featured.map((p) => (
            <div key={p.id} className="h-full">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </section>

      <HomeReviewsSection />
    </main>
  );
}
