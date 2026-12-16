import { Suspense } from "react";
import { notFound } from "next/navigation";
import { limits } from "@/config/limits";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { EmptyState } from "@/components/ui";
import { ShopLayout } from "@/components/layouts";
import { PagePagination } from "@/components/shared/page-pagination";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listProducts, type ProductSummary } from "@/features/products/api";
import { ProductGrid } from "@/features/products/components/product-grid";
import { ProductGridSkeleton } from "@/features/products/components/product-card-skeleton";
import {
  getStoreDetail,
  listStoreCategories,
  listStoreCollections,
  type StoreSummary,
} from "@/features/stores/api";
import { StoreDetailView } from "@/features/stores/components/store-detail-view";
import {
  parseStoreListQuery,
  type StoreSearchParams,
} from "@/features/stores/query";

export interface StoreDetailPageProps {
  params: Promise<{ idOrSlug: string }>;
  searchParams: Promise<StoreSearchParams>;
}

interface StoreProductsSectionProps {
  storeId: string;
  basePath: string;
  page: number;
  locale: Locale;
}

async function StoreProductsSection({
  storeId,
  basePath,
  page,
  locale,
}: StoreProductsSectionProps) {
  const messages = getMessages(locale);

  let items: ProductSummary[] = [];
  let total = 0;
  let currentPage = page;
  let currentLimit: number = limits.productsPerPage;
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listProducts({
      storeId,
      page,
      limit: limits.productsPerPage,
    });
    items = data.items ?? [];
    currentPage = data.page ?? page;
    currentLimit = data.limit ?? limits.productsPerPage;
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
    return (
      <EmptyState
        icon="store"
        title={messages.stores.productsEmptyTitle}
        description={messages.stores.productsEmptyDescription}
      />
    );
  }

  const totalPages = Math.max(1, Math.ceil(total / currentLimit));

  return (
    <div className="flex flex-col gap-6">
      <ProductGrid products={items} locale={locale} />
      {totalPages > 1 && (
        <PagePagination
          basePath={basePath}
          locale={locale}
          page={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}

export default async function StoreDetailPage({
  params,
  searchParams,
}: StoreDetailPageProps) {
  const [locale, { idOrSlug }, rawParams] = await Promise.all([
    getServerLocale(),
    params,
    searchParams,
  ]);
  const messages = getMessages(locale);
  const query = parseStoreListQuery(rawParams);

  let store: StoreSummary | null = null;
  let failed = false;
  let errorCode: string | undefined;

  try {
    store = await getStoreDetail(idOrSlug);
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.code === "STORE_NOT_FOUND")
    ) {
      notFound();
    }
    failed = true;
    errorCode = getApiErrorCode(error);
  }

  if (failed || !store) {
    return (
      <ShopLayout locale={locale} title={messages.stores.title}>
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </ShopLayout>
    );
  }

  const [categoriesResult, collectionsResult] = await Promise.allSettled([
    listStoreCategories(idOrSlug),
    listStoreCollections(idOrSlug),
  ]);

  const categories =
    categoriesResult.status === "fulfilled"
      ? (categoriesResult.value.categories ?? [])
      : [];
  const collections =
    collectionsResult.status === "fulfilled"
      ? (collectionsResult.value.collections ?? [])
      : [];

  const subtitle = [store.categoryName, store.location]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part))
    .join(" · ");

  const storeKey = store.slug ?? store.id ?? idOrSlug;
  const storeId = store.id ?? idOrSlug;

  return (
    <ShopLayout
      locale={locale}
      title={store.name ?? messages.stores.title}
      {...(subtitle ? { subtitle } : {})}
    >
      <div className="flex flex-col gap-8">
        <StoreDetailView
          store={store}
          categories={categories}
          collections={collections}
          locale={locale}
        />

        <section
          aria-labelledby="store-products-title"
          className="flex flex-col gap-4"
        >
          <h2
            id="store-products-title"
            className="text-lg font-semibold text-foreground"
          >
            {messages.stores.productsTitle}
          </h2>
          <Suspense
            key={`store-products-${storeId}-${query.page}`}
            fallback={<ProductGridSkeleton count={limits.homepageProducts} />}
          >
            <StoreProductsSection
              storeId={storeId}
              basePath={routes.store(storeKey)}
              page={query.page}
              locale={locale}
            />
          </Suspense>
        </section>
      </div>
    </ShopLayout>
  );
}
