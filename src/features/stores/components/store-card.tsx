import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { formatMessage, getMessages } from "@/lib/i18n";
import { Card, Icon } from "@/components/ui";
import type { SellerSummary } from "@/features/stores/api";

export interface StoreCardProps {
  seller: SellerSummary;
  locale: Locale;
}

export function StoreCard({ seller, locale }: StoreCardProps) {
  const messages = getMessages(locale);
  const idOrSlug = seller.slug ?? seller.id;

  if (!idOrSlug) {
    return null;
  }

  const productCount = seller.productCount ?? 0;

  return (
    <Card className="h-full transition-colors hover:border-foreground-muted">
      <Link
        href={routes.store(idOrSlug)}
        className="flex h-full items-center gap-3 rounded-lg p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-surface-muted text-foreground-muted">
          <Icon name="store" size="md" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="break-words text-sm font-semibold text-foreground">
            {seller.storeName ?? seller.name}
          </span>
          <span className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-foreground-muted">
            {seller.location && <span>{seller.location}</span>}
            <span>
              {formatMessage(
                productCount === 1
                  ? messages.common.productCountOne
                  : messages.common.productsCount,
                { count: productCount }
              )}
            </span>
          </span>
        </span>
      </Link>
    </Card>
  );
}
