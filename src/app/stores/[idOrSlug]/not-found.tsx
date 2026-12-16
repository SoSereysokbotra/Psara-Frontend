import Link from "next/link";
import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { buttonClasses, EmptyState } from "@/components/ui";
import { ShopLayout } from "@/components/layouts";

export default async function StoreNotFound() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout locale={locale} title={messages.stores.notFoundTitle}>
      <EmptyState
        icon="store"
        title={messages.stores.notFoundTitle}
        description={messages.stores.notFoundDescription}
        action={
          <Link
            href={routes.stores}
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            {messages.stores.backToStores}
          </Link>
        }
      />
    </ShopLayout>
  );
}
