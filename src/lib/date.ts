import { site, type Locale } from "@/config/site";

/**
 * Formats an ISO timestamp in Cambodia time (Asia/Phnom_Penh, rule F-23).
 */
export function formatDateTime(
  isoDate: string | Date,
  locale: Locale = site.defaultLocale
): string {
  const date = typeof isoDate === "string" ? new Date(isoDate) : isoDate;
  const intlLocale = locale === "km" ? "km-KH" : "en-US";

  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: site.timezone,
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatDate(
  isoDate: string | Date,
  locale: Locale = site.defaultLocale
): string {
  const date = typeof isoDate === "string" ? new Date(isoDate) : isoDate;
  const intlLocale = locale === "km" ? "km-KH" : "en-US";

  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: site.timezone,
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
