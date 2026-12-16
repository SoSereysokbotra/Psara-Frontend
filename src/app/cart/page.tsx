import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { getCart, type Cart } from "@/features/cart/api";
import { CartView } from "@/features/cart/components/cart-view";

export default async function CartPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  let cart: Cart | null = null;
  let errorCode: string | undefined;

  try {
    cart = await getCart();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(`${routes.login}?returnUrl=${encodeURIComponent(routes.cart)}`);
    }
    errorCode = getApiErrorCode(error);
  }

  if (!cart) {
    return (
      <ShopLayout
        locale={locale}
        title={messages.cart.title}
        subtitle={messages.cart.subtitle}
      >
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </ShopLayout>
    );
  }

  return (
    <ShopLayout
      locale={locale}
      title={messages.cart.title}
      subtitle={messages.cart.subtitle}
    >
      <CartView initialCart={cart} locale={locale} />
    </ShopLayout>
  );
}
