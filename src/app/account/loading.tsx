import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { Card, CardContent, Skeleton } from "@/components/ui";
import { AccountLayout } from "@/components/layouts";

export default async function AccountLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <AccountLayout locale={locale} title={messages.account.title}>
      <div className="flex flex-col gap-6" aria-busy="true">
        <Card>
          <CardContent className="flex flex-col gap-4 py-5">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-32" />
          </CardContent>
        </Card>
      </div>
    </AccountLayout>
  );
}
