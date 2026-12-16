import { notFound } from "next/navigation";
import { env } from "@/config/env";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { StyleguideShowcase } from "./styleguide-showcase";

export default async function StyleguidePage() {
  if (!env.isDevelopment) {
    notFound();
  }

  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.styleguide.title}
      subtitle={messages.styleguide.subtitle}
    >
      <StyleguideShowcase locale={locale} />
    </ShopLayout>
  );
}
