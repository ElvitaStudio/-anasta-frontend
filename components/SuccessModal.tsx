"use client";

import Link from "next/link";

export function SuccessModal(props: {
  open: boolean;
  orderId: number;
  totalUah: number;
  onClose: () => void;
}) {
  if (!props.open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-w-md rounded-2xl border border-lux-gold/30 bg-lux-bg p-8 text-center shadow-2xl">
        <p className="text-[10px] uppercase tracking-[0.35em] text-lux-gold">успіх</p>
        <h2 className="mt-3 font-display text-2xl font-light text-white">
          Замовлення №{props.orderId}
        </h2>
        <p className="mt-2 text-sm text-lux-muted">
          Сума: {props.totalUah.toLocaleString("uk-UA")} грн
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/catalog"
            className="btn-gold-animated inline-flex justify-center"
            onClick={props.onClose}
          >
            До каталогу
          </Link>
          <button
            type="button"
            className="text-sm text-lux-muted underline-offset-4 hover:text-lux-goldHi"
            onClick={props.onClose}
          >
            Закрити
          </button>
        </div>
      </div>
    </div>
  );
}
