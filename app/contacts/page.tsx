import Link from "next/link";

const TG_URL = "https://t.me/anasta_luxe_buyer";

export default function ContactsPage() {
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
        connect
      </p>
      <h1 className="mt-3 font-display text-3xl font-light tracking-tight text-white md:text-4xl">
        Контакти
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-lux-muted md:text-base">
        {"Зв'яжіться з нами зручним для вас способом."}
      </p>

      <div className="mt-10 space-y-5 md:mt-12 md:space-y-6">
        <article className="rounded-2xl border border-lux-border/80 bg-lux-card/50 p-6 shadow-lux ring-1 ring-white/[0.03] backdrop-blur-sm md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lux-goldHi">
            📍 Адреса
          </p>
          <p className="mt-4 text-[15px] leading-[1.75] text-lux-text md:text-base md:leading-[1.8]">
            м. Дніпро, пр. Олександра Поля
          </p>
        </article>

        <article className="rounded-2xl border border-lux-border/80 bg-lux-card/50 p-6 shadow-lux ring-1 ring-white/[0.03] backdrop-blur-sm md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lux-goldHi">
            ☎️ Телефон
          </p>
          <p className="mt-4 text-[15px] leading-[1.75] md:text-base md:leading-[1.8]">
            <a
              href="tel:+380931377337"
              className="text-lux-text transition hover:text-lux-goldHi"
            >
              +380 93 137 73 37
            </a>
          </p>
        </article>

        <article className="rounded-2xl border border-lux-border/80 bg-lux-card/50 p-6 shadow-lux ring-1 ring-white/[0.03] backdrop-blur-sm md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lux-goldHi">
            Telegram
          </p>
          <p className="mt-4 text-[15px] leading-[1.75] md:text-base md:leading-[1.8]">
            <a
              href={TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-lux-goldHi underline decoration-lux-gold/40 underline-offset-4 transition hover:text-white hover:decoration-lux-goldHi"
            >
              @anasta_luxe_buyer
            </a>
          </p>
        </article>
      </div>
    </main>
  );
}
