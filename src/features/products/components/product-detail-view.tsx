import type { ReactNode } from "react";
import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { formatMessage, getMessages } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/image";
import {
  Badge,
  buttonClasses,
  Card,
  CardContent,
  Icon,
  Price,
} from "@/components/ui";
import type { ProductDetail } from "@/features/products/api";
import { resolveProductImageUrls } from "@/features/products/image";
import { ProductGallery } from "@/features/products/components/product-gallery";
import { ProductGrid } from "@/features/products/components/product-grid";

const descriptionHeadingId = "product-description-title";
const relatedHeadingId = "product-related-title";

export interface ProductDetailViewProps {
  product: ProductDetail;
  locale: Locale;
  actions?: ReactNode;
}

function trimmed(value: string | undefined): string | null {
  const text = value?.trim();
  return text && text.length > 0 ? text : null;
}

/**
 * Product detail content: gallery, price, stock, rating summary, store,
 * description and related products. All values come from the detail response.
 */
export function ProductDetailView({
  product,
  locale,
  actions,
}: ProductDetailViewProps) {
  const messages = getMessages(locale);

  const variants = product.variants ?? [];
  const images = resolveProductImageUrls({
    id: product.id,
    slug: product.slug,
    image: product.image,
    images: product.images,
    variantImages: variants.map((variant) => variant.imageUrl),
    hasImage: product.hasImage,
  });
  const galleryVariants = variants.flatMap((variant) => {
    const label = trimmed(variant.label);
    return label
      ? [{ label, imageUrl: resolveImageUrl(variant.imageUrl) }]
      : [];
  });

  const stock = product.stock;
  const reviewCount = product.reviewCount ?? 0;
  const ratingText =
    typeof product.rating === "number" &&
    Number.isFinite(product.rating) &&
    reviewCount > 0
      ? formatMessage(
          reviewCount === 1
            ? messages.product.ratingOne
            : messages.product.rating,
          { rating: product.rating.toFixed(1), count: reviewCount }
        )
      : null;

  const storeName =
    trimmed(product.storeName) ?? trimmed(product.sellerName);
  const sellerName = trimmed(product.sellerName);
  const location = trimmed(product.location);
  const storeDetails = [
    sellerName && sellerName !== storeName ? sellerName : null,
    location,
  ]
    .filter((value): value is string => value !== null)
    .join(" · ");

  const description = trimmed(product.description);
  const related = product.related ?? [];

  return (
    <article className="flex flex-col gap-8">
      <Link
        href={routes.products}
        className={buttonClasses({
          variant: "ghost",
          size: "sm",
          className: "self-start",
        })}
      >
        <Icon name="chevron-left" size="sm" />
        {messages.product.backToProducts}
      </Link>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <ProductGallery
          images={images}
          variants={galleryVariants}
          name={product.name}
          locale={locale}
        />

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Price
              money={product.price}
              locale={locale}
              className="text-2xl"
            />
            {product.compareAtPrice && (
              <span className="inline-flex items-center gap-1.5">
                <span className="sr-only">
                  {messages.product.originalPrice}
                </span>
                <Price
                  money={product.compareAtPrice}
                  locale={locale}
                  className="text-sm line-through"
                />
              </span>
            )}
            {stock !== undefined && (
              <Badge
                variant={stock > 0 ? "success" : "muted"}
                className="whitespace-nowrap"
              >
                {stock > 0
                  ? messages.product.inStock
                  : messages.product.outOfStock}
              </Badge>
            )}
          </div>

          {ratingText && (
            <p className="text-sm text-foreground-muted">{ratingText}</p>
          )}

          {actions}

          {(storeName || storeDetails) && (
            <Card>
              <CardContent className="flex flex-col gap-1 py-4">
                <p className="text-xs text-foreground-muted">
                  {messages.product.storeLabel}
                </p>
                {storeName && (
                  <p className="break-words text-sm font-semibold text-foreground">
                    {storeName}
                  </p>
                )}
                {storeDetails && (
                  <p className="break-words text-sm text-foreground-muted">
                    {storeDetails}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {description && (
        <section
          aria-labelledby={descriptionHeadingId}
          className="flex flex-col gap-3"
        >
          <h2
            id={descriptionHeadingId}
            className="text-lg font-semibold text-foreground"
          >
            {messages.product.descriptionTitle}
          </h2>
          <Card>
            <CardContent className="py-5">
              <p className="whitespace-pre-line break-words text-sm leading-relaxed text-foreground">
                {description}
              </p>
            </CardContent>
          </Card>
        </section>
      )}

      {related.length > 0 && (
        <section
          aria-labelledby={relatedHeadingId}
          className="flex flex-col gap-4"
        >
          <h2
            id={relatedHeadingId}
            className="text-lg font-semibold text-foreground"
          >
            {messages.product.relatedTitle}
          </h2>
          <ProductGrid products={related} locale={locale} />
        </section>
      )}
    </article>
  );
}
