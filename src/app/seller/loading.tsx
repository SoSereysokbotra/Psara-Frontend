import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { Card, CardContent, Skeleton } from "@/components/ui";
import { SellerLayout } from "@/components/layouts";

export default async function SellerPortalLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <SellerLayout locale={locale} title={messages.sellerPortal.title}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2" aria-busy="true">
        <Card>
          <CardContent className="flex flex-col gap-3 py-5">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      </div>
    </SellerLayout>
  );
}
