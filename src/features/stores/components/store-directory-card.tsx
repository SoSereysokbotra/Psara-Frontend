import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { formatMessage, getMessages } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/image";
import { Card, Icon, StatusBadge } from "@/components/ui";
import type { StoreSummary } from "@/features/stores/api";

export interface StoreDirectoryCardProps {
  store: StoreSummary;
  locale: Locale;
}

function trimmed(value: string | undefined): string | null {
  const text = value?.trim();
  return text && text.length > 0 ? text : null;
}

/**
 * Store card for the store directory. Shows the logo (or the standard store
 * icon), name, category and location, short description, verified badge and
 * rating summary from the store response.
 */
export function StoreDirectoryCard({
  store,
  locale,
}: StoreDirectoryCardProps) {
  const messages = getMessages(locale);
  const idOrSlug = store.slug ?? store.id;

  if (!idOrSlug) {
    return null;
  }

  const name = trimmed(store.name) ?? idOrSlug;
  const details = [trimmed(store.categoryName), trimmed(store.location)]
    .filter((value): value is string => value !== null)
    .join(" · ");
  const summary = trimmed(store.tagline) ?? trimmed(store.description);
  const logoUrl = resolveImageUrl(store.logoUrl);
  const verified = store.isVerified === true;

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
    <Card className="h-full transition-colors hover:border-foreground-muted">
      <Link
        href={routes.store(idOrSlug)}
        className="flex h-full flex-col gap-4 rounded-lg p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <span className="flex items-start gap-3">
          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface-muted text-foreground-muted">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt=""
                fill
                sizes="56px"
                className="object-contain"
              />
            ) : (
              <Icon name="store" size="lg" />
            )}
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="break-words text-base font-semibold leading-snug text-foreground">
              {name}
            </span>
            {details && (
              <span className="break-words text-xs text-foreground-muted">
                {details}
              </span>
            )}
          </span>
        </span>

        {summary && (
          <span className="line-clamp-2 break-words text-sm leading-relaxed text-foreground-muted">
            {summary}
          </span>
        )}

        {(verified || ratingText) && (
          <span className="mt-auto flex flex-wrap items-center gap-2">
            {verified && (
              <StatusBadge
                label={messages.stores.verified}
                tone="success"
                className="shrink-0 whitespace-nowrap"
              />
            )}
            {ratingText && (
              <span className="break-words text-xs text-foreground-muted">
                {ratingText}
              </span>
            )}
          </span>
        )}
      </Link>
    </Card>
  );
}
