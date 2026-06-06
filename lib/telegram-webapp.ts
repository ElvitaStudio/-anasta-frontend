/** Работа с Telegram Mini App (WebApp SDK). */

export type TelegramUserPayload = {
  id: number;
  first_name: string;
  username?: string;
  language_code?: string;
};

export function getTelegramWebApp(): TelegramWebApp | undefined {
  if (typeof window === "undefined") return undefined;
  return window.Telegram?.WebApp;
}

/** Открыто внутри Telegram (есть контекст Mini App). */
export function isInsideTelegram(): boolean {
  const tw = getTelegramWebApp();
  if (!tw) return false;
  return Boolean(
    (tw.initData && tw.initData.length > 0) || tw.initDataUnsafe?.user?.id,
  );
}

export function getTelegramUser(): TelegramUserPayload | null {
  const tw = getTelegramWebApp();
  const u = tw?.initDataUnsafe?.user;
  if (!u?.id) return null;
  return {
    id: u.id,
    first_name: u.first_name ?? "",
    username: u.username,
    language_code: u.language_code,
  };
}
