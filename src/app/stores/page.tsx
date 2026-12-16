import { Suspense } from "react";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import {
  StoreDirectory,
  StoreDirectorySkeleton,
} from "@/features/stores/components/store-directory";
import {
  parseStoreListQuery,
  type StoreSearchParams,
} from "@/features/stores/query";

export interface StoresPageProps {
  searchParams: Promise<StoreSearchParams>;
}

export default async function StoresPage({ searchParams }: StoresPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);
  const query = parseStoreListQuery(rawParams);

  return (
    <ShopLayout
      locale={locale}
      title={messages.stores.title}
      subtitle={messages.stores.subtitle}
    >
      <Suspense
        key={`stores-${query.page}`}
        fallback={<StoreDirectorySkeleton count={query.limit} />}
      >
        <StoreDirectory
          locale={locale}
          page={query.page}
          limit={query.limit}
        />
      </Suspense>
    </ShopLayout>
  );
}
