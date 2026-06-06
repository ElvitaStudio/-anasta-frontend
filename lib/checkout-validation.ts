/** Клієнтська валідація оформлення замовлення (Mini App / web). */

export type CheckoutFieldErrors = Partial<
  Record<"city" | "novaBranch" | "name" | "phone", string>
>;

const phoneDigits = (p: string) => p.replace(/\D/g, "");

function isValidUaPhone(digits: string): boolean {
  if (digits.startsWith("79") || digits.startsWith("78")) return false;
  if (digits.startsWith("380") && digits.length === 12) return true;
  if (digits.startsWith("0") && digits.length === 10) return true;
  return false;
}

export function validateCheckoutFields(
  city: string,
  novaBranch: string,
  name: string,
  phone: string,
): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};
  const c = city.trim();
  if (c.length < 2) {
    errors.city = "Вкажіть місто (не коротше 2 символів)";
  }
  const nb = novaBranch.trim();
  if (nb.length < 1) {
    errors.novaBranch = "Вкажіть номер відділення Нової пошти";
  }
  const n = name.trim();
  if (n.length < 2) {
    errors.name = "Вкажіть ПІБ (не коротше 2 символів)";
  }
  const digits = phoneDigits(phone);
  if (!isValidUaPhone(digits)) {
    errors.phone = "Вкажіть номер у форматі +380 … (10–12 цифр)";
  }
  return errors;
}
