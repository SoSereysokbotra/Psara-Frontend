import { limits } from "@/config/limits";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { Card, Skeleton } from "@/components/ui";
import { ProductResultsSkeleton } from "@/features/products/components/product-results";

function FieldSkeleton() {
  return (
    <div className="flex flex-col gap-1.5">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

export default async function ProductsLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.products.title}
      subtitle={messages.products.subtitle}
    >
      <div className="flex flex-col gap-6" aria-busy="true">
        <Card>
          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <FieldSkeleton />
            </div>
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-1">
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        </Card>
        <ProductResultsSkeleton count={limits.productsPerPage} />
      </div>
    </ShopLayout>
  );
}
