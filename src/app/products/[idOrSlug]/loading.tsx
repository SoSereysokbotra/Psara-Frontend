import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { Card, Skeleton } from "@/components/ui";

export default async function ProductDetailLoading() {
  const locale = await getServerLocale();

  return (
    <ShopLayout locale={locale}>
      <div className="flex flex-col gap-8" aria-busy="true">
        <Skeleton className="h-8 w-36" />
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-5 w-48" />
            <Card>
              <div className="flex flex-col gap-2 px-5 py-4">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-32" />
              </div>
            </Card>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-28 w-full rounded-lg" />
        </div>
      </div>
    </ShopLayout>
  );
}
