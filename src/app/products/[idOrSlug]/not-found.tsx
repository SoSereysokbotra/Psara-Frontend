import Link from "next/link";
import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { buttonClasses, EmptyState } from "@/components/ui";

export default async function ProductNotFound() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout locale={locale}>
      <EmptyState
        icon="search"
        title={messages.product.notFoundTitle}
        description={messages.product.notFoundDescription}
        action={
          <Link
            href={routes.products}
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            {messages.product.backToProducts}
          </Link>
        }
      />
    </ShopLayout>
  );
}
