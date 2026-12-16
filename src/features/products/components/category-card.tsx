import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { formatMessage, getMessages } from "@/lib/i18n";
import { Card } from "@/components/ui";
import type { Category } from "@/features/products/api";

export interface CategoryCardProps {
  category: Category;
  locale: Locale;
}

export function CategoryCard({ category, locale }: CategoryCardProps) {
  const messages = getMessages(locale);
  const slug = category.slug;

  if (!slug) {
    return null;
  }

  const productCount = category.productCount ?? 0;

  return (
    <Card className="h-full transition-colors hover:border-foreground-muted">
      <Link
        href={routes.productsByCategory(slug)}
        className="flex h-full flex-col gap-1 rounded-lg px-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <span className="break-words text-sm font-medium text-foreground">
          {category.name}
        </span>
        <span className="text-xs text-foreground-muted">
          {formatMessage(
            productCount === 1
              ? messages.common.productCountOne
              : messages.common.productsCount,
            { count: productCount }
          )}
        </span>
      </Link>
    </Card>
  );
}
