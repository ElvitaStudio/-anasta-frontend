"use client";

import { useState } from "react";
import { apiBase } from "@/lib/api";
import type { Review } from "@/lib/types";

export function ReviewsPageBody({ reviews }: { reviews: Review[] }) {
  const [list, setList] = useState(reviews);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const res = await fetch(`${apiBase()}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author_name: author.trim(),
          body: body.trim(),
          rating,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setAuthor("");
      setBody("");
      setMsg("Дякуємо! Відгук надіслано на модерацію.");
    } catch {
      setMsg("Не вдалося надіслати. Спробуйте пізніше.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 space-y-12 md:mt-14">
      <form
        onSubmit={submit}
        className="rounded-2xl border border-lux-border/80 bg-lux-card/40 p-6 shadow-lux backdrop-blur-sm md:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-gold">
          Ваш відгук
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="text-[11px] uppercase tracking-wider text-lux-muted">
              Ім&apos;я
            </span>
            <input
              required
              className="mt-1.5 w-full rounded-xl border border-lux-border bg-lux-deep/60 px-4 py-3 text-lux-text outline-none focus:border-lux-gold/50"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </label>
          <label className="block md:col-span-2">
            <span className="text-[11px] uppercase tracking-wider text-lux-muted">
              Текст
            </span>
            <textarea
              required
              rows={4}
              className="mt-1.5 w-full resize-none rounded-xl border border-lux-border bg-lux-deep/60 px-4 py-3 text-lux-text outline-none focus:border-lux-gold/50"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-[11px] uppercase tracking-wider text-lux-muted">
              Оцінка
            </span>
            <select
              className="mt-1.5 w-full rounded-xl border border-lux-border bg-lux-deep/60 px-4 py-3 text-lux-text outline-none focus:border-lux-gold/50"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>
        {msg ? <p className="mt-4 text-sm text-lux-goldHi">{msg}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="btn-gold-animated mt-6 disabled:opacity-50"
        >
          {loading ? "Надсилання…" : "Надіслати"}
        </button>
      </form>

      <ul className="space-y-6">
        {list.map((r) => (
          <li
            key={r.id}
            className="rounded-2xl border border-lux-border/70 bg-lux-card/30 p-6 backdrop-blur-sm"
          >
            <p className="text-sm font-medium text-lux-goldHi">{r.author_name}</p>
            <p className="mt-1 text-xs text-lux-muted">
              {new Date(r.created_at).toLocaleDateString("uk-UA")} · оцінка{" "}
              {r.rating}/5
            </p>
            <p className="mt-4 text-sm leading-relaxed text-lux-text">{r.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
