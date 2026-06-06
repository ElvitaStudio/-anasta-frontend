import Link from "next/link";

const methods = [
  {
    label: "Способ 1",
    text: "Передплата 200 грн на ФОП + післяплата.",
  },
  {
    label: "Способ 2",
    text: "Повна оплата на ФОП без накладеного платежу.",
  },
  {
    label: "Способ 3",
    text: "Самовивезення:",
    sub: "м. Дніпро, вул. Олександра Поля",
  },
] as const;

export default function PaymentDeliveryPage() {
  return (
    <main className="animate-fade-up mx-auto max-w-2xl px-4 pb-28 pt-8 md:px-5 md:pb-32 md:pt-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-lux-muted transition hover:text-lux-goldHi md:text-sm"
      >
        ← Назад
      </Link>

      <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-lux-gold/35 to-transparent md:my-12" />

      <p className="text-[10px] font-medium uppercase tracking-[0.45em] text-lux-gold">
        service
      </p>
      <h1 className="mt-3 font-display text-3xl font-light tracking-tight text-white md:text-4xl">
        Оплата і доставка
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-lux-muted md:text-base">
        Умови оплати та отримання замовлення — стисло та прозоро.
      </p>

      <div className="mt-10 space-y-5 md:mt-12 md:space-y-6">
        {methods.map((m, i) => (
          <article
            key={m.label}
            className="rounded-2xl border border-lux-border/80 bg-lux-card/50 p-6 shadow-lux ring-1 ring-white/[0.03] backdrop-blur-sm md:p-8"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lux-goldHi">
              {m.label}
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-lux-text md:text-base md:leading-[1.8]">
              {m.text}
            </p>
            {"sub" in m && m.sub ? (
              <p className="mt-2 text-sm leading-relaxed text-lux-muted md:text-[15px]">
                {m.sub}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
