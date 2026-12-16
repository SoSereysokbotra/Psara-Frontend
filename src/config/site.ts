export type Locale = "en" | "km";

export const site = {
  name: "Psara",
  defaultLocale: "en" as Locale,
  supportedLocales: ["en", "km"] as readonly Locale[],
  localeCookieName: "psara_locale",
  timezone: "Asia/Phnom_Penh",
  defaultCurrency: "USD",
} as const;
