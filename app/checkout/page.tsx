"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { apiBase } from "@/lib/api";
import {
  validateCheckoutFields,
  type CheckoutFieldErrors,
} from "@/lib/checkout-validation";
import { getCart, setCart } from "@/lib/cart";
import { formatPriceUah } from "@/lib/format";
import { simulateTelegramOrderSent } from "@/lib/telegram";
import { getTelegramUser } from "@/lib/telegram-webapp";
import type { CartLine, Product } from "@/lib/types";

type OrderRes = {
  id: number;
  status: string;
  total_rub: number;
};

type PaymentRes = {
  invoiceId?: string;
  pageUrl?: string;
};

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-lux-border bg-lux-deep/60 px-4 py-3.5 text-lux-text outline-none transition duration-200 placeholder:text-lux-muted/50 focus:border-lux-gold/50 focus:ring-2 focus:ring-lux-gold/20";

const labelClass =
  "text-[11px] uppercase tracking-wider text-lux-muted";

const btnOnline =
  "btn-hero-season w-full justify-center border-2 border-white text-center hover:border-black disabled:cursor-not-allowed disabled:opacity-50";

const btnCod =
  "w-full rounded-full border-2 border-white/80 bg-transparent px-8 py-3.5 text-center text-sm font-medium tracking-wide text-white transition-all duration-300 hover:border-lux-gold/70 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50";

export default function CheckoutPage() {
  const router = useRouter();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [city, setCity] = useState("");
  const [novaBranch, setNovaBranch] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [err, setErr] = useState("");
  const [fieldErr, setFieldErr] = useState<CheckoutFieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<OrderRes | null>(null);

  useEffect(() => {
    setLines(getCart());
    const u = getTelegramUser();
    if (u?.first_name) setName((prev) => prev || u.first_name!);
  }, []);

  useEffect(() => {
    if (lines.length === 0) {
      setProducts([]);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${apiBase()}/api/products`);
        if (!res.ok) return;
        const all = (await res.json()) as unknown;
        if (!cancelled && Array.isArray(all)) setProducts(all as Product[]);
      } catch {
        /* API недоступний */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lines]);

  const byId = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products],
  );

  const totalUah = useMemo(
    () =>
      lines.reduce(
        (s, l) => s + (byId[l.productId]?.price_rub || 0) * l.quantity,
        0,
      ),
    [lines, byId],
  );

  const displayTotal = pendingOrder?.total_rub ?? totalUah;
  const empty = lines.length === 0 && !pendingOrder;

  async function setOrderPaymentMethod(
    orderId: number,
    selectedPayment: "online" | "cod",
  ) {
    const payment_method = selectedPayment === "online" ? "bank" : "cod";
    const res = await fetch(
      `${apiBase()}/api/orders/${orderId}/payment-method`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payment_method }),
      },
    );
    if (!res.ok) {
      const t = await res.text();
      throw new Error(t || "Помилка збереження способу оплати");
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setFieldErr({});
    const v = validateCheckoutFields(city, novaBranch, name, phone);
    if (Object.keys(v).length > 0) {
      setFieldErr(v);
      setErr("Перевірте поля форми");
      return;
    }
    setLoading(true);
    const current = getCart();
    const items = current.map((l: CartLine) => ({
      product_id: l.productId,
      quantity: l.quantity,
    }));
    const tgUser = getTelegramUser();

    try {
      const res = await fetch(`${apiBase()}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customer_name: name.trim(),
          phone: phone.trim(),
          telegram: tgUser?.username ? `@${tgUser.username}` : "",
          city: city.trim(),
          nova_branch: novaBranch.trim(),
          payment_method: "cod",
          comment: comment.trim(),
          telegram_user_id: tgUser?.id ?? null,
          telegram_username: tgUser?.username ?? null,
          telegram_first_name: tgUser?.first_name?.trim() || null,
        }),
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || "Помилка відправки");
      }
      const data = (await res.json()) as OrderRes;
      setCart([]);
      setLines([]);
      setPendingOrder(data);
    } catch (ex: unknown) {
      setErr(ex instanceof Error ? ex.message : "Помилка відправки");
    } finally {
      setLoading(false);
    }
  }

  async function payOnline() {
    if (!pendingOrder) return;
    setErr("");
    setPayLoading(true);
    try {
      await setOrderPaymentMethod(pendingOrder.id, "online");
      const res = await fetch(`${apiBase()}/api/payment/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: pendingOrder.id,
          amount: pendingOrder.total_rub,
        }),
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || "Помилка створення оплати");
      }
      const { pageUrl } = (await res.json()) as PaymentRes;
      if (!pageUrl) {
        throw new Error("Посилання на оплату не отримано");
      }
      window.location.href = pageUrl;
    } catch (ex: unknown) {
      setErr(ex instanceof Error ? ex.message : "Помилка оплати");
      setPayLoading(false);
    }
  }

  async function payOnDelivery() {
    if (!pendingOrder) return;
    setErr("");
    setPayLoading(true);
    try {
      await setOrderPaymentMethod(pendingOrder.id, "cod");
      simulateTelegramOrderSent({
        id: pendingOrder.id,
        total_rub: pendingOrder.total_rub,
        customer_name: name,
      });
      router.push("/checkout/success");
    } catch (ex: unknown) {
      setErr(ex instanceof Error ? ex.message : "Помилка збереження");
      setPayLoading(false);
    }
  }

  if (empty) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-center lg:py-24">
        <h1 className="font-display text-2xl font-light text-white">
          Немає товарів для оформлення
        </h1>
        <Link
          href="/catalog"
          className="mt-6 inline-block text-sm text-lux-gold transition hover:text-lux-goldHi"
        >
          До каталогу
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 pb-28 lg:px-4 lg:py-16">
      <p className="text-[10px] uppercase tracking-[0.4em] text-lux-gold">
        checkout
      </p>
      <h1 className="mt-2 font-display text-2xl font-light text-white lg:text-4xl">
        {pendingOrder ? "Спосіб оплати" : "Оформлення замовлення"}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-lux-muted">
        {pendingOrder
          ? `Замовлення №${pendingOrder.id} створено. Оберіть, як зручно оплатити.`
          : "Заповніть дані для доставки Новою поштою. Після підтвердження оберіть спосіб оплати."}
      </p>

      <div className="mt-8 rounded-2xl border border-lux-border/70 bg-lux-card/25 p-5 shadow-lux backdrop-blur-sm lg:mt-10 lg:p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-lux-gold">
          {pendingOrder ? "до сплати" : "ваше замовлення"}
        </p>
        {!pendingOrder ? (
          <ul className="mt-4 space-y-3 border-b border-lux-border/50 pb-5">
            {lines.map((l) => {
              const p = byId[l.productId];
              if (!p) return null;
              const line = p.price_rub * l.quantity;
              return (
                <li
                  key={l.productId}
                  className="flex items-start justify-between gap-3 text-sm"
                >
                  <span className="min-w-0 text-lux-muted">
                    <span className="font-medium text-lux-text">{p.title}</span>
                    <span className="text-lux-muted"> × {l.quantity}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-white">
                    {formatPriceUah(line)}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : null}
        <div
          className={`flex items-end justify-between gap-4 ${pendingOrder ? "mt-4" : "mt-5"}`}
        >
          <span className="text-xs uppercase tracking-wider text-lux-muted">
            До сплати
          </span>
          <span className="price-premium text-2xl text-white md:text-3xl">
            {formatPriceUah(displayTotal)}
          </span>
        </div>
      </div>

      {pendingOrder ? (
        <div className="mt-8 space-y-4 rounded-2xl border border-lux-border/80 bg-lux-card/40 p-5 shadow-lux backdrop-blur-sm lg:mt-10 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-gold">
            оберіть оплату
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              disabled={payLoading}
              onClick={payOnline}
              className={btnOnline}
            >
              {payLoading ? "Перенаправлення…" : "Оплатити онлайн"}
            </button>
            <button
              type="button"
              disabled={payLoading}
              onClick={payOnDelivery}
              className={btnCod}
            >
              Оплата при отриманні
            </button>
          </div>
          {err && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {err}
            </p>
          )}
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="mt-8 space-y-8 rounded-2xl border border-lux-border/80 bg-lux-card/40 p-5 shadow-lux backdrop-blur-sm transition-shadow duration-300 lg:mt-10 lg:p-8"
        >
          <fieldset className="space-y-5">
            <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-gold">
              Доставка та контакти
            </legend>

            <label className="block">
              <span className={labelClass}>Місто</span>
              <input
                required
                className={fieldClass}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ваше місто"
                autoComplete="address-level2"
              />
              {fieldErr.city && (
                <p className="mt-1 text-xs text-red-300/90">{fieldErr.city}</p>
              )}
            </label>

            <label className="block">
              <span className={labelClass}>Номер відділення Нової пошти</span>
              <input
                required
                className={fieldClass}
                value={novaBranch}
                onChange={(e) => setNovaBranch(e.target.value)}
                placeholder="№ відділення Нової пошти"
                inputMode="numeric"
              />
              {fieldErr.novaBranch && (
                <p className="mt-1 text-xs text-red-300/90">
                  {fieldErr.novaBranch}
                </p>
              )}
            </label>

            <label className="block">
              <span className={labelClass}>ПІБ отримувача</span>
              <input
                required
                className={fieldClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше ПІБ"
                autoComplete="name"
              />
              {fieldErr.name && (
                <p className="mt-1 text-xs text-red-300/90">{fieldErr.name}</p>
              )}
            </label>

            <label className="block">
              <span className={labelClass}>Телефон</span>
              <input
                required
                inputMode="tel"
                className={fieldClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+380 XX XXX XX XX"
                autoComplete="tel"
              />
              {fieldErr.phone && (
                <p className="mt-1 text-xs text-red-300/90">{fieldErr.phone}</p>
              )}
            </label>
          </fieldset>

          <fieldset className="space-y-4 border-t border-lux-border/60 pt-6">
            <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-gold">
              Коментар
            </legend>
            <label className="block">
              <span className={labelClass}>Коментар до замовлення</span>
              <textarea
                rows={4}
                className={`${fieldClass} resize-none`}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Коментар до замовлення"
              />
            </label>
          </fieldset>

          {err && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {err}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-gold-animated w-full justify-center transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Надсилання…" : "Підтвердити замовлення"}
          </button>
        </form>
      )}
    </main>
  );
}
