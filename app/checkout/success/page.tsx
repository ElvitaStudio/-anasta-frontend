import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <main className="relative mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 py-16 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-lux-gold/10 blur-3xl" />
      </div>

      <div className="w-full rounded-2xl border border-lux-gold/25 bg-lux-card/50 p-8 text-center shadow-lux backdrop-blur-md md:p-10">
        <p className="text-[10px] uppercase tracking-[0.45em] text-lux-gold">
          anasta luxe buyer
        </p>
        <div className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-lux-gold/40 bg-lux-goldDim/30">
          <svg
            className="h-7 w-7 text-lux-goldHi"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path
              d="M5 13l4 4L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-6 font-display text-3xl font-light text-gradient-gold md:text-4xl">
          Дякуємо!
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
          Замовлення оформлене
        </p>
        <p className="mt-2 text-sm text-lux-muted">
          Менеджер зв&apos;яжеться з вами для підтвердження доставки.
        </p>
        <div className="mx-auto mt-8 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-lux-gold/70 to-transparent" />
        <Link
          href="/catalog"
          className="btn-gold-animated mt-8 inline-flex w-full justify-center sm:w-auto"
        >
          Повернутись до каталогу
        </Link>
      </div>
    </main>
  );
}
