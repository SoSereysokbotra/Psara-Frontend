import Image from "next/image";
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
  FeedbackBanner,
  Icon,
  StatusBadge,
} from "@/components/ui";
import type {
  StoreCategory,
  StoreCollection,
  StoreSummary,
} from "@/features/stores/api";

export interface StoreDetailViewProps {
  store: StoreSummary;
  categories: readonly StoreCategory[];
  collections: readonly StoreCollection[];
  locale: Locale;
}

function trimmed(value: string | undefined): string | null {
  const text = value?.trim();
  return text && text.length > 0 ? text : null;
}

export function StoreDetailView({
  store,
  categories,
  collections,
  locale,
}: StoreDetailViewProps) {
  const messages = getMessages(locale);
  const storeName = store.name ?? "";
  const tagline = trimmed(store.tagline);
  const description = trimmed(store.description);
  const announcement = trimmed(store.announcement);
  const phone = store.showContact ? trimmed(store.phoneNumber) : null;
  const bannerUrl = resolveImageUrl(store.bannerUrl);
  const logoUrl = resolveImageUrl(store.logoUrl);

  const reviewCount = store.reviewCount ?? 0;
  const ratingText =
    typeof store.rating === "number" &&
    Number.isFinite(store.rating) &&
    reviewCount > 0
      ? formatMessage(
          reviewCount === 1
            ? messages.stores.ratingOne
            : messages.stores.rating,
          { rating: store.rating.toFixed(1), count: reviewCount }
        )
      : null;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={routes.stores}
        className={buttonClasses({
          variant: "ghost",
          size: "sm",
          className: "self-start",
        })}
      >
        <Icon name="chevron-left" size="sm" />
        {messages.stores.backToStores}
      </Link>

      {announcement && (
        <FeedbackBanner tone="info" message={announcement} />
      )}

      <Card className="overflow-hidden">
        {bannerUrl && (
          <div className="relative h-40 w-full border-b border-border bg-surface-muted sm:h-52">
            <Image
              src={bannerUrl}
              alt={storeName}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              preload
            />
          </div>
        )}
        <CardContent className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface-muted text-foreground-muted">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={storeName}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <Icon name="store" size="lg" />
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {store.isVerified && (
                <StatusBadge tone="success" label={messages.stores.verified} />
              )}
              {ratingText && (
                <span className="text-sm text-foreground-muted">
                  {ratingText}
                </span>
              )}
              {phone && (
                <span className="text-sm text-foreground-muted">
                  {messages.stores.contactLabel}: {phone}
                </span>
              )}
            </div>

            {tagline && (
              <p className="break-words text-sm font-medium text-foreground">
                {tagline}
              </p>
            )}

            {description && (
              <p className="whitespace-pre-line break-words text-sm leading-relaxed text-foreground-muted">
                {description}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {categories.length > 0 && (
        <section
          aria-labelledby="store-categories-title"
          className="flex flex-col gap-3"
        >
          <h2
            id="store-categories-title"
            className="text-lg font-semibold text-foreground"
          >
            {messages.stores.categoriesTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge key={cat.id ?? cat.slug ?? cat.name} variant="muted">
                {cat.name}
              </Badge>
            ))}
          </div>
        </section>
      )}

      {collections.length > 0 && (
        <section
          aria-labelledby="store-collections-title"
          className="flex flex-col gap-3"
        >
          <h2
            id="store-collections-title"
            className="text-lg font-semibold text-foreground"
          >
            {messages.stores.collectionsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => {
              const count =
                collection.productCount ?? collection.products?.length ?? 0;
              return (
                <Card key={collection.id ?? collection.slug ?? collection.name}>
                  <CardContent className="flex flex-col gap-1.5 py-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="break-words text-base font-semibold text-foreground">
                        {collection.name}
                      </h3>
                      <Badge variant="muted" className="shrink-0">
                        {count === 1
                          ? messages.stores.collectionProductCountOne
                          : formatMessage(
                              messages.stores.collectionProductCount,
                              { count }
                            )}
                      </Badge>
                    </div>
                    {collection.description && (
                      <p className="break-words text-sm text-foreground-muted">
                        {collection.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
