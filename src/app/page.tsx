import Link from "next/link";
import { env } from "@/config/env";
import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { buttonClasses } from "@/components/ui";

export default async function HomePage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.common.brandName}
      subtitle={messages.common.tagline}
    >
      {env.isDevelopment && (
        <div>
          <Link
            href={routes.styleguide}
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            {messages.nav.styleguide}
          </Link>
        </div>
      )}
    </ShopLayout>
  );
}
