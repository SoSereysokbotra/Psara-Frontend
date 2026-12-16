import { limits } from "@/config/limits";
import { getServerLocale } from "@/lib/locale";
import { Card, CardContent, Skeleton } from "@/components/ui";
import { ShopLayout } from "@/components/layouts";
import { ProductGridSkeleton } from "@/features/products/components/product-card-skeleton";

export default async function StoreDetailLoading() {
  const locale = await getServerLocale();

  return (
    <ShopLayout locale={locale}>
      <div className="flex flex-col gap-8" aria-busy="true">
        <Skeleton className="h-8 w-36" />
        <Card>
          <CardContent className="flex flex-col gap-4 py-5 sm:flex-row">
            <Skeleton className="h-16 w-16 shrink-0" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </CardContent>
        </Card>
        <ProductGridSkeleton count={limits.homepageProducts} />
      </div>
    </ShopLayout>
  );
}
