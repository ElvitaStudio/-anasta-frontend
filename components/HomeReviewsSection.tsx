"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Review {
  id: number;
  author_name: string;
  body: string;
  rating: number;
}

export function HomeReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews`)
      .then((r) => r.json())
      .then((data: unknown) => {
        if (Array.isArray(data)) setReviews(data.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-lux-gold">
            social proof
          </p>
          <h2 className="mt-2 font-display text-2xl font-light text-white md:text-3xl">
            Відгуки клієнтів
          </h2>
          <p className="mt-3 max-w-md text-sm text-lux-muted">
            Реальні враження від покупців ANASTA LUXE BUYER.
          </p>
        </div>
        <Link
          href="/reviews"
          className="shrink-0 rounded-full border border-lux-border px-6 py-2.5 text-sm text-lux-gold transition hover:border-lux-gold/50 hover:text-lux-goldHi"
        >
          Усі відгуки →
        </Link>
      </div>

      {reviews.length > 0 && (
        <div className="mt-10 grid gap-4 grid-cols-1 md:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border-2 bg-[#1a1a18] p-5"
              style={{ borderColor: "#7a5c1e" }}
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <span key={i} style={{ color: "#c9a84c" }}>★</span>
                ))}
              </div>
              <p className="text-sm text-white/80 leading-relaxed">{r.body}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#c9a84c" }}>
                {r.author_name}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}