import Link from "next/link";
import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { buttonClasses } from "@/components/ui";
import { CategoryShowcaseSectionSkeleton } from "@/features/products/components/category-showcase-section";
import { FeaturedProductsSectionSkeleton } from "@/features/products/components/featured-products-section";
import { FeaturedStoresSectionSkeleton } from "@/features/stores/components/featured-stores-section";

export default async function HomeLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.home.valueProposition}
      subtitle={messages.common.tagline}
    >
      <div className="flex flex-col gap-10 sm:gap-12" aria-busy="true">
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
        <CategoryShowcaseSectionSkeleton locale={locale} />
        <FeaturedProductsSectionSkeleton locale={locale} />
        <FeaturedStoresSectionSkeleton locale={locale} />
      </div>
    </ShopLayout>
  );
}
