import Link from "next/link";
import { limits } from "@/config/limits";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { buttonClasses, EmptyState } from "@/components/ui";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listProducts, type ProductSummary } from "@/features/products/api";
import { ProductGrid } from "@/features/products/components/product-grid";
import { ProductGridSkeleton } from "@/features/products/components/product-card-skeleton";

const headingId = "home-products-title";

export interface FeaturedProductsSectionProps {
  locale: Locale;
}

function ProductsHeading({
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
        href={routes.products}
        className={buttonClasses({ variant: "ghost", size: "sm" })}
      >
        {linkLabel}
      </Link>
    </div>
  );
}

export function FeaturedProductsSectionSkeleton({
  locale,
}: FeaturedProductsSectionProps) {
  const messages = getMessages(locale);

  return (
    <section
      aria-labelledby={headingId}
      aria-busy="true"
      className="flex flex-col gap-4"
    >
      <ProductsHeading
        title={messages.home.productsTitle}
        linkLabel={messages.home.viewAllProducts}
      />
      <ProductGridSkeleton count={limits.homepageProducts} />
    </section>
  );
}

/**
 * Homepage popular products section (sorted by `popular`, contract query).
 */
export async function FeaturedProductsSection({
  locale,
}: FeaturedProductsSectionProps) {
  const messages = getMessages(locale);

  let products: ProductSummary[] = [];
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listProducts({
      sort: "popular",
      page: 1,
      limit: limits.homepageProducts,
    });
    products = (data.items ?? []).slice(0, limits.homepageProducts);
  } catch (error) {
    failed = true;
    errorCode = getApiErrorCode(error);
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4"
    >
      <ProductsHeading
        title={messages.home.productsTitle}
        linkLabel={messages.home.viewAllProducts}
      />
      {failed ? (
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      ) : products.length === 0 ? (
        <EmptyState
          icon="info"
          title={messages.home.productsEmpty}
          description={messages.home.productsEmptyDescription}
        />
      ) : (
        <ProductGrid products={products} locale={locale} />
      )}
    </section>
  );
}
