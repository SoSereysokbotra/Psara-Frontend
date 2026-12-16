import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { Card, CardContent, Skeleton } from "@/components/ui";
import { ShopLayout } from "@/components/layouts";

export default async function CartLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.cart.title}
      subtitle={messages.cart.subtitle}
    >
      <div className="grid gap-6 lg:grid-cols-3" aria-busy="true">
        <div className="flex flex-col gap-3 lg:col-span-2">
          <Card>
            <CardContent className="flex gap-4 py-4">
              <Skeleton className="h-20 w-20 shrink-0" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardContent className="flex flex-col gap-3 py-5">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-full" />
          </CardContent>
        </Card>
      </div>
    </ShopLayout>
  );
}
