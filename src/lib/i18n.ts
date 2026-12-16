import en from "@/messages/en.json";
import km from "@/messages/km.json";
import { site, type Locale } from "@/config/site";

type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = {
  en,
  km,
};

export function normalizeLocale(value: string | undefined | null): Locale {
  if (value === "km" || value === "en") {
    return value;
  }
  return site.defaultLocale;
}

export function getMessages(locale: Locale = site.defaultLocale): Messages {
  return dictionaries[locale];
}

/**
 * Fills `{name}` placeholders inside a translated message.
 */
export function formatMessage(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match: string, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key)
      ? String(values[key])
      : match
  );
}

export function getErrorMessage(
  code: string | undefined,
  locale: Locale = site.defaultLocale
): string {
  const { errors } = getMessages(locale);
  if (code && code in errors) {
    return errors[code as keyof typeof errors];
  }
  return errors.UNKNOWN_ERROR;
}
