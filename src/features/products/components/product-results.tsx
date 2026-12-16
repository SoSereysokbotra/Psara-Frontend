import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { formatMessage, getErrorMessage, getMessages } from "@/lib/i18n";
import { buttonClasses, EmptyState, Skeleton } from "@/components/ui";
import { PagePagination } from "@/components/shared/page-pagination";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import {
  listProducts,
  type ProductSummary,
} from "@/features/products/api";
import { ProductGrid } from "@/features/products/components/product-grid";
import { ProductGridSkeleton } from "@/features/products/components/product-card-skeleton";
import {
  hasActiveProductQuery,
  productQueryString,
  type ProductListFilters,
} from "@/features/products/query";

export interface ProductResultsProps {
  locale: Locale;
  filters: ProductListFilters;
}

export interface ProductResultsSkeletonProps {
  count: number;
}

export function ProductResultsSkeleton({
  count,
}: ProductResultsSkeletonProps) {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <Skeleton className="h-4 w-44" />
      <ProductGridSkeleton count={count} />
    </div>
  );
}

/**
 * Server-rendered product listing results with loading (Suspense), empty,
 * error (by backend error code) and success states (F-24, F-25).
 */
export async function ProductResults({ locale, filters }: ProductResultsProps) {
  const messages = getMessages(locale);

  let items: ProductSummary[] = [];
  let limit = filters.limit;
  let total = 0;
  let page = filters.page;
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listProducts({
      search: filters.search || undefined,
      category: filters.category || undefined,
      subcategory:
        filters.category && filters.subcategory
          ? filters.subcategory
          : undefined,
      storeId: filters.storeId || undefined,
      location: filters.location || undefined,
      collection: filters.collection || undefined,
      priceMin: filters.priceMin,
      priceMax: filters.priceMax,
      sort: filters.sort,
      page: filters.page,
      limit: filters.limit,
    });
    items = data.items ?? [];
    limit = data.limit ?? filters.limit;
    total = data.total ?? items.length;
    page = data.page ?? filters.page;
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
    return (
      <EmptyState
        icon="search"
        title={messages.products.emptyTitle}
        description={messages.products.emptyDescription}
        action={
          hasActiveProductQuery(filters) ? (
            <Link
              href={routes.products}
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              {messages.products.clear}
            </Link>
          ) : undefined
        }
      />
    );
  }

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(total, from + items.length - 1);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="flex flex-col gap-6">
      <p role="status" className="text-sm text-foreground-muted">
        {formatMessage(messages.products.resultCount, { from, to, total })}
      </p>
      <ProductGrid products={items} locale={locale} />
      {totalPages > 1 && (
        <PagePagination
          basePath={routes.products}
          locale={locale}
          page={page}
          totalPages={totalPages}
          queryString={productQueryString(filters)}
        />
      )}
    </div>
  );
}
