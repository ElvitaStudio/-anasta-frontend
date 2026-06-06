import Link from "next/link";

const items = [
  { href: "/contacts", label: "Контакти" },
  { href: "/payment-delivery", label: "Оплата і доставка" },
  { href: "/reviews", label: "Відгуки" },
] as const;

export function TrustStrip() {
  return (
    <section className="border-y border-lux-border/60 bg-lux-bg/40 py-6 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 md:justify-between md:gap-4">
        {items.map((item, index) => (
          <div key={item.href} className="flex items-center gap-6 md:gap-4">
            {index > 0 ? (
              <span
                className="hidden h-4 w-px shrink-0 bg-lux-border md:block"
                aria-hidden
              />
            ) : null}
            <Link
              href={item.href}
              className={`trust-strip-link ${
                index === 0
                  ? "relative pl-4 before:absolute before:left-0 before:top-1/2 before:h-3.5 before:w-px before:-translate-y-1/2 before:bg-lux-gold"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
