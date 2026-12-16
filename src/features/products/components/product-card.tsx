import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import {
  Badge,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Price,
} from "@/components/ui";
import type { ProductSummary } from "@/features/products/api";
import { ProductImage } from "@/features/products/components/product-image";

export interface ProductCardProps {
  product: ProductSummary;
  locale: Locale;
}

/**
 * Product summary card shared by the homepage, listings and store pages.
 * Mirrors the card sample already shown on /styleguide.
 */
export function ProductCard({ product, locale }: ProductCardProps) {
  const messages = getMessages(locale);
  const idOrSlug = product.slug ?? product.id;

  if (!idOrSlug) {
    return null;
  }

  const outOfStock = (product.stock ?? 0) <= 0;

  return (
    <Card className="flex h-full flex-col transition-colors hover:border-foreground-muted">
      <Link
        href={routes.product(idOrSlug)}
        className="flex h-full flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <CardContent className="pt-5">
          <ProductImage product={product} locale={locale} />
        </CardContent>
        <CardHeader className="border-t border-border">
          <p className="break-words text-sm font-semibold leading-snug text-foreground">
            {product.name}
          </p>
          {product.category && (
            <p className="text-xs text-foreground-muted">{product.category}</p>
          )}
        </CardHeader>
        <CardFooter className="mt-auto flex-wrap justify-between gap-x-2 gap-y-1">
          <Price money={product.price} locale={locale} className="text-sm" />
          {outOfStock && (
            <Badge
              variant="muted"
              className="ml-auto shrink-0 whitespace-nowrap"
            >
              {messages.product.outOfStock}
            </Badge>
          )}
        </CardFooter>
      </Link>
    </Card>
  );
}
