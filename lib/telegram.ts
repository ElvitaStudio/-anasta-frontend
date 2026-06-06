/** Имитация уведомления заказа в контексте Telegram Mini App (без реального бота). */

export type OrderNotifyPayload = {
  id: number;
  total_rub: number;
  customer_name?: string;
};

export function simulateTelegramOrderSent(payload: OrderNotifyPayload): void {
  if (typeof window === "undefined") return;
  const tg = window.Telegram?.WebApp;
  try {
    tg?.HapticFeedback?.notificationOccurred?.("success");
  } catch {
    /* SDK optional */
  }
  // eslint-disable-next-line no-console -- демо-слой для портфолио
  console.info(
    "[ANASTA LUXE BUYER] Симуляция Telegram Mini App — заказ:",
    JSON.stringify(payload),
  );
}
