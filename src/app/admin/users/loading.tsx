import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { Skeleton } from "@/components/ui";
import { AdminLayout } from "@/components/layouts";

export default async function AdminUsersLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <AdminLayout locale={locale} title={messages.adminUsers.title}>
      <div className="flex flex-col gap-4" aria-busy="true">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </AdminLayout>
  );
}
