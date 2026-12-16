import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { Card, CardContent, Skeleton } from "@/components/ui";
import { AccountLayout } from "@/components/layouts";

export default async function AddressesLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <AccountLayout locale={locale} title={messages.addresses.title}>
      <div className="flex flex-col gap-4" aria-busy="true">
        <Skeleton className="h-9 w-32" />
        <Card>
          <CardContent className="flex flex-col gap-2 py-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-64" />
          </CardContent>
        </Card>
      </div>
    </AccountLayout>
  );
}
