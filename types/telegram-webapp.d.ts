/** Мінімальні типи Telegram WebApp SDK для Mini App. */
interface TelegramWebApp {
  initData?: string;
  initDataUnsafe?: {
    user?: {
      id: number;
      first_name?: string;
      username?: string;
      language_code?: string;
    };
  };
  showAlert?: (message: string, callback?: () => void) => void;
  HapticFeedback?: {
    notificationOccurred?: (type: "success" | "warning" | "error") => void;
  };
}

interface Window {
  Telegram?: {
    WebApp?: TelegramWebApp;
  };
}
