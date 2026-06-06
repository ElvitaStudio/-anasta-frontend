import Link from "next/link";
import { ReviewsPageBody } from "@/components/ReviewsPageBody";
import { fetchPublishedReviewsServer } from "@/lib/server-api";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await fetchPublishedReviewsServer(5);

  return (
    <main className="animate-fade-up mx-auto max-w-2xl px-4 pb-28 pt-8 md:max-w-3xl md:px-5 md:pb-32 md:pt-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-lux-muted transition hover:text-lux-goldHi md:text-sm"
      >
        ← Назад
      </Link>

      <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-lux-gold/35 to-transparent md:my-12" />

      <p className="text-[10px] font-medium uppercase tracking-[0.45em] text-lux-gold">
        reviews
      </p>
      <h1 className="mt-3 font-display text-3xl font-light tracking-tight text-white md:text-4xl">
        Відгуки клієнтів ANASTA
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-lux-muted md:text-base">
        Останні публікації та форма для вашого відгуку.
      </p>

      <ReviewsPageBody reviews={reviews} />
    </main>
  );
}
