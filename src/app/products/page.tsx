import { Suspense } from "react";
import { limits } from "@/config/limits";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { FeedbackBanner } from "@/components/ui";
import { listCategories, type Category } from "@/features/products/api";
import { ProductFilters } from "@/features/products/components/product-filters";
import {
  ProductResults,
  ProductResultsSkeleton,
} from "@/features/products/components/product-results";
import {
  parseProductListFilters,
  productQueryString,
  type ProductSearchParams,
} from "@/features/products/query";

export interface ProductsPageProps {
  searchParams: Promise<ProductSearchParams>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);
  const filters = parseProductListFilters(rawParams);

  let categories: Category[] = [];
  let categoriesFailed = false;
  try {
    const data = await listCategories();
    categories = data.categories ?? [];
  } catch {
    categoriesFailed = true;
  }

  const queryKey = `${productQueryString(filters)}&page=${filters.page}`;

  return (
    <ShopLayout
      locale={locale}
      title={messages.products.title}
      subtitle={messages.products.subtitle}
    >
      <div className="flex flex-col gap-6">
        <ProductFilters
          key={`filters-${queryKey}`}
          locale={locale}
          categories={categories}
          filters={filters}
        />

        {categoriesFailed && (
          <FeedbackBanner
            tone="warning"
            message={messages.products.filtersUnavailable}
          />
        )}

        <Suspense
          key={`results-${queryKey}`}
          fallback={<ProductResultsSkeleton count={limits.productsPerPage} />}
        >
          <ProductResults locale={locale} filters={filters} />
        </Suspense>
      </div>
    </ShopLayout>
  );
}
