"use client";

import { useRouter } from "next/navigation";
import { site, type Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export interface LanguageSwitchProps {
  locale: Locale;
}

export function LanguageSwitch({ locale }: LanguageSwitchProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const nextLocale: Locale = locale === "en" ? "km" : "en";
  const nextLabel =
    nextLocale === "km"
      ? messages.common.languageKhmer
      : messages.common.languageEnglish;

  function handleToggle() {
    document.cookie = `${site.localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      aria-label={messages.common.switchLanguage}
    >
      <Icon name="globe" size="sm" />
      <span>{nextLabel}</span>
    </Button>
  );
}
