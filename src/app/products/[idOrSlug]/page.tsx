import { notFound } from "next/navigation";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import {
  getProductDetail,
  type ProductDetail,
} from "@/features/products/api";
import { ProductDetailView } from "@/features/products/components/product-detail-view";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";

export interface ProductDetailPageProps {
  params: Promise<{ idOrSlug: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const [{ idOrSlug }, locale] = await Promise.all([
    params,
    getServerLocale(),
  ]);
  const messages = getMessages(locale);

  let product: ProductDetail | null = null;
  let notFoundError = false;
  let errorCode: string | undefined;

  try {
    product = await getProductDetail(idOrSlug);
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.code === "PRODUCT_NOT_FOUND")
    ) {
      notFoundError = true;
    } else {
      errorCode = getApiErrorCode(error);
    }
  }

  if (notFoundError) {
    notFound();
  }

  if (!product) {
    return (
      <ShopLayout
        locale={locale}
        title={messages.products.title}
        subtitle={messages.products.subtitle}
      >
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </ShopLayout>
    );
  }

  const title = product.name?.trim() || messages.products.title;
  const subtitle = [product.category?.trim(), product.subcategory?.trim()]
    .filter((value): value is string => Boolean(value))
    .join(" · ");

  return (
    <ShopLayout
      locale={locale}
      title={title}
      {...(subtitle ? { subtitle } : {})}
    >
      <ProductDetailView
        product={product}
        locale={locale}
        actions={
          product.id ? (
            <AddToCartButton
              productId={product.id}
              disabled={product.stock !== undefined && product.stock <= 0}
              locale={locale}
            />
          ) : undefined
        }
      />
    </ShopLayout>
  );
}
