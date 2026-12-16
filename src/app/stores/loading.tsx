import { limits } from "@/config/limits";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { StoreDirectorySkeleton } from "@/features/stores/components/store-directory";

export default async function StoresLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.stores.title}
      subtitle={messages.stores.subtitle}
    >
      <StoreDirectorySkeleton count={limits.storesPerPage} />
    </ShopLayout>
  );
}
