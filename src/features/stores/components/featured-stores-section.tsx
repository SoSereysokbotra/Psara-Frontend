import Link from "next/link";
import { limits } from "@/config/limits";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { buttonClasses, EmptyState } from "@/components/ui";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listSellers, type SellerSummary } from "@/features/stores/api";
import { StoreGrid } from "@/features/stores/components/store-grid";
import { StoreGridSkeleton } from "@/features/stores/components/store-card-skeleton";

const headingId = "home-stores-title";

export interface FeaturedStoresSectionProps {
  locale: Locale;
}

function StoresHeading({
  title,
  linkLabel,
}: {
  title: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 id={headingId} className="text-lg font-semibold text-foreground">
        {title}
      </h2>
      <Link
        href={routes.stores}
        className={buttonClasses({ variant: "ghost", size: "sm" })}
      >
        {linkLabel}
      </Link>
    </div>
  );
}

export function FeaturedStoresSectionSkeleton({
  locale,
}: FeaturedStoresSectionProps) {
  const messages = getMessages(locale);

  return (
    <section
      aria-labelledby={headingId}
      aria-busy="true"
      className="flex flex-col gap-4"
    >
      <StoresHeading
        title={messages.home.storesTitle}
        linkLabel={messages.home.viewAllStores}
      />
      <StoreGridSkeleton count={limits.homepageStores} />
    </section>
  );
}

/**
 * Homepage featured stores section. The contract returns sellers best-selling
 * first, so the first few are shown (F-21).
 */
export async function FeaturedStoresSection({
  locale,
}: FeaturedStoresSectionProps) {
  const messages = getMessages(locale);

  let sellers: SellerSummary[] = [];
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listSellers();
    sellers = (data.sellers ?? []).slice(0, limits.homepageStores);
  } catch (error) {
    failed = true;
    errorCode = getApiErrorCode(error);
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4"
    >
      <StoresHeading
        title={messages.home.storesTitle}
        linkLabel={messages.home.viewAllStores}
      />
      {failed ? (
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      ) : sellers.length === 0 ? (
        <EmptyState
          icon="store"
          title={messages.home.storesEmpty}
          description={messages.home.storesEmptyDescription}
        />
      ) : (
        <StoreGrid sellers={sellers} locale={locale} />
      )}
    </section>
  );
}
