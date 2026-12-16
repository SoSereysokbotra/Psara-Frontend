import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { formatMessage, getErrorMessage, getMessages } from "@/lib/i18n";
import { buttonClasses, Card, EmptyState, Skeleton } from "@/components/ui";
import { PagePagination } from "@/components/shared/page-pagination";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listStores, type StoreSummary } from "@/features/stores/api";
import { StoreDirectoryCard } from "@/features/stores/components/store-directory-card";

const directoryGridClasses =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";

export interface StoreDirectoryProps {
  locale: Locale;
  page: number;
  limit: number;
}

export interface StoreDirectorySkeletonProps {
  count: number;
}

function StoreDirectoryCardSkeleton() {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Skeleton className="h-14 w-14 shrink-0" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-3 w-28" />
      </div>
    </Card>
  );
}

export function StoreDirectorySkeleton({
  count,
}: StoreDirectorySkeletonProps) {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <Skeleton className="h-4 w-44" />
      <div className={directoryGridClasses}>
        {Array.from({ length: count }, (_, index) => (
          <StoreDirectoryCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

/**
 * Server-rendered store directory with loading (Suspense), empty, error (by
 * backend error code) and success states (F-24, F-25).
 */
export async function StoreDirectory({
  locale,
  page,
  limit,
}: StoreDirectoryProps) {
  const messages = getMessages(locale);

  let items: StoreSummary[] = [];
  let total = 0;
  let currentPage = page;
  let currentLimit = limit;
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listStores({ page, limit });
    items = data.items ?? [];
    currentPage = data.page ?? page;
    currentLimit = data.limit ?? limit;
    total = data.total ?? items.length;
  } catch (error) {
    failed = true;
    errorCode = getApiErrorCode(error);
  }

  if (failed) {
    return (
      <RetryErrorState
        title={messages.states.errorTitle}
        description={getErrorMessage(errorCode, locale)}
        retryLabel={messages.actions.retry}
      />
    );
  }

  if (items.length === 0) {
    if (total > 0 && currentPage > 1) {
      return (
        <EmptyState
          icon="store"
          title={messages.stores.emptyPageTitle}
          description={messages.stores.emptyPageDescription}
          action={
            <Link
              href={routes.stores}
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              {messages.stores.backToStores}
            </Link>
          }
        />
      );
    }

    return (
      <EmptyState
        icon="store"
        title={messages.stores.emptyTitle}
        description={messages.stores.emptyDescription}
      />
    );
  }

  const from = (currentPage - 1) * currentLimit + 1;
  const to = Math.min(total, from + items.length - 1);
  const totalPages = Math.max(1, Math.ceil(total / currentLimit));

  return (
    <div className="flex flex-col gap-6">
      <p role="status" className="text-sm text-foreground-muted">
        {total === 1
          ? messages.stores.resultCountOne
          : formatMessage(messages.stores.resultCount, { from, to, total })}
      </p>
      <div className={directoryGridClasses}>
        {items.map((store) => (
          <StoreDirectoryCard
            key={store.id ?? store.slug ?? store.name}
            store={store}
            locale={locale}
          />
        ))}
      </div>
      {totalPages > 1 && (
        <PagePagination
          basePath={routes.stores}
          locale={locale}
          page={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
