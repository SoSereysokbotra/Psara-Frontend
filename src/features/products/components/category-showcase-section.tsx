import { limits } from "@/config/limits";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { EmptyState } from "@/components/ui";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listCategories, type Category } from "@/features/products/api";
import { CategoryGrid } from "@/features/products/components/category-grid";
import { CategoryGridSkeleton } from "@/features/products/components/category-grid-skeleton";

const headingId = "home-categories-title";

export interface CategoryShowcaseSectionProps {
  locale: Locale;
}

export function CategoryShowcaseSectionSkeleton({
  locale,
}: CategoryShowcaseSectionProps) {
  const messages = getMessages(locale);

  return (
    <section
      aria-labelledby={headingId}
      aria-busy="true"
      className="flex flex-col gap-4"
    >
      <h2
        id={headingId}
        className="text-lg font-semibold text-foreground"
      >
        {messages.home.categoriesTitle}
      </h2>
      <CategoryGridSkeleton count={limits.homepageCategories} />
    </section>
  );
}

/**
 * Homepage category section. Loading is handled by Suspense, empty and error
 * states stay inside the section so the rest of the page keeps working (F-24).
 */
export async function CategoryShowcaseSection({
  locale,
}: CategoryShowcaseSectionProps) {
  const messages = getMessages(locale);

  let categories: Category[] = [];
  let failed = false;
  let errorCode: string | undefined;

  try {
    const data = await listCategories();
    categories = (data.categories ?? []).slice(
      0,
      limits.homepageCategories
    );
  } catch (error) {
    failed = true;
    errorCode = getApiErrorCode(error);
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-4"
    >
      <h2
        id={headingId}
        className="text-lg font-semibold text-foreground"
      >
        {messages.home.categoriesTitle}
      </h2>
      {failed ? (
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      ) : categories.length === 0 ? (
        <EmptyState
          icon="info"
          title={messages.home.categoriesEmpty}
          description={messages.home.categoriesEmptyDescription}
        />
      ) : (
        <CategoryGrid categories={categories} locale={locale} />
      )}
    </section>
  );
}
