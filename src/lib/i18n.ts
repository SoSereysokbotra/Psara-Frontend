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
