import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listWishlist } from "@/features/auth/api";
import { getProductDetail, type ProductDetail } from "@/features/products/api";
import { WishlistClient } from "./wishlist-client";

export default async function WishlistPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  let isAuthenticated = true;
  let productIds: string[] = [];
  let failed = false;
  let errorCode: string | undefined;

  try {
    const response = await listWishlist();
    productIds = (response.items ?? [])
      .map((item) => item.productId)
      .filter((id): id is string => Boolean(id));
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      isAuthenticated = false;
    } else {
      failed = true;
      errorCode = getApiErrorCode(error);
    }
  }

  if (failed) {
    return (
      <ShopLayout
        locale={locale}
        title={messages.wishlist.title}
        subtitle={messages.wishlist.subtitle}
      >
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </ShopLayout>
    );
  }

  const resolved = isAuthenticated
    ? await Promise.allSettled(productIds.map((id) => getProductDetail(id)))
    : [];

  const products: ProductDetail[] = [];
  for (const result of resolved) {
    if (result.status === "fulfilled") {
      products.push(result.value);
    }
  }

  return (
    <ShopLayout
      locale={locale}
      title={messages.wishlist.title}
      subtitle={messages.wishlist.subtitle}
    >
      <WishlistClient
        initialProducts={products}
        isAuthenticated={isAuthenticated}
        locale={locale}
      />
    </ShopLayout>
  );
}
