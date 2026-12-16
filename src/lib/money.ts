import { site, type Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";

export interface MoneyValue {
  amount?: string | null | undefined;
  currency?: string | null | undefined;
}

/**
 * Formats backend-provided money strings without performing calculations (rule F-22).
 * Returns a localized unavailable label when amount is null/missing.
 */
export function formatMoney(
  money: MoneyValue | null | undefined,
  locale: Locale = site.defaultLocale
): string {
  if (!money || money.amount === null || money.amount === undefined) {
    return getMessages(locale).price.unavailable;
  }

  const parsed = Number(money.amount);
  if (!Number.isFinite(parsed)) {
    return getMessages(locale).price.unavailable;
  }

  const currency = money.currency ?? site.defaultCurrency;
  const intlLocale = locale === "km" ? "km-KH" : "en-US";

  return new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(parsed);
}
