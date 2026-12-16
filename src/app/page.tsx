import { Suspense } from "react";
import Link from "next/link";
import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { buttonClasses } from "@/components/ui";
import {
  CategoryShowcaseSection,
  CategoryShowcaseSectionSkeleton,
} from "@/features/products/components/category-showcase-section";
import {
  FeaturedProductsSection,
  FeaturedProductsSectionSkeleton,
} from "@/features/products/components/featured-products-section";
import {
  FeaturedStoresSection,
  FeaturedStoresSectionSkeleton,
} from "@/features/stores/components/featured-stores-section";

export default async function HomePage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.home.valueProposition}
      subtitle={messages.common.tagline}
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <div className="flex flex-wrap gap-3">
          <Link
            href={routes.products}
            className={buttonClasses({ size: "lg" })}
          >
            {messages.home.shopProducts}
          </Link>
          <Link
            href={routes.stores}
            className={buttonClasses({ variant: "outline", size: "lg" })}
          >
            {messages.home.browseStores}
          </Link>
        </div>

        <Suspense fallback={<CategoryShowcaseSectionSkeleton locale={locale} />}>
          <CategoryShowcaseSection locale={locale} />
        </Suspense>

        <Suspense fallback={<FeaturedProductsSectionSkeleton locale={locale} />}>
          <FeaturedProductsSection locale={locale} />
        </Suspense>

        <Suspense fallback={<FeaturedStoresSectionSkeleton locale={locale} />}>
          <FeaturedStoresSection locale={locale} />
        </Suspense>
      </div>
    </ShopLayout>
  );
}
