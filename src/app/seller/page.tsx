import Link from "next/link";
import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import {
  Badge,
  buttonClasses,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
} from "@/components/ui";
import { SellerLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import {
  listMyStoreCategories,
  listMyStores,
  type OwnerStore,
  type OwnerStoreCategories,
} from "@/features/stores/api";

export default async function SellerPortalPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);
  const { sellerPortal } = messages;

  let stores: OwnerStore[] | null = null;
  let errorCode: string | undefined;

  try {
    stores = await listMyStores();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(`${routes.login}?returnUrl=${encodeURIComponent(routes.seller)}`);
    }
    errorCode = getApiErrorCode(error);
  }

  if (!stores) {
    return (
      <SellerLayout locale={locale} title={sellerPortal.title}>
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </SellerLayout>
    );
  }

  if (stores.length === 0) {
    return (
      <SellerLayout locale={locale} title={sellerPortal.title}>
        <EmptyState
          icon="store"
          title={sellerPortal.emptyTitle}
          description={sellerPortal.emptyDescription}
        />
      </SellerLayout>
    );
  }

  const categoryResults = await Promise.allSettled(
    stores.map((store) =>
      store.id
        ? listMyStoreCategories(store.id)
        : Promise.resolve<OwnerStoreCategories>({ categories: [] })
    )
  );

  return (
    <SellerLayout locale={locale} title={sellerPortal.title}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {stores.map((store, index) => {
          const catResult = categoryResults[index];
          const categories =
            catResult?.status === "fulfilled"
              ? (catResult.value.categories ?? [])
              : [];
          const storeTarget = store.slug ?? store.id;

          return (
            <Card key={store.id ?? store.storeName} className="flex flex-col">
              <CardHeader>
                <CardTitle>{store.storeName}</CardTitle>
                {store.location && (
                  <p className="text-sm text-foreground-muted">
                    {store.location}
                  </p>
                )}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3 py-4">
                {store.storeTagline && (
                  <p className="text-sm text-foreground">{store.storeTagline}</p>
                )}
                {categories.length > 0 && (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-foreground-muted">
                      {sellerPortal.categoriesLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map((cat) => (
                        <Badge
                          key={cat.id ?? cat.slug ?? cat.name}
                          variant={cat.visible === false ? "muted" : "default"}
                        >
                          {cat.name}
                          {cat.visible === false
                            ? ` (${sellerPortal.hiddenLabel})`
                            : ""}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
              {storeTarget && (
                <CardFooter className="justify-start">
                  <Link
                    href={routes.store(storeTarget)}
                    className={buttonClasses({ variant: "outline", size: "sm" })}
                  >
                    {sellerPortal.viewStorefront}
                  </Link>
                </CardFooter>
              )}
            </Card>
          );
        })}
      </div>
    </SellerLayout>
  );
}
