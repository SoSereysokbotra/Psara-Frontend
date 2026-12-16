"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { formatMessage, getErrorMessage, getMessages } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/image";
import {
  Button,
  buttonClasses,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Dialog,
  EmptyState,
  FeedbackBanner,
  Icon,
  ImagePlaceholder,
  Price,
} from "@/components/ui";
import {
  clearCart,
  removeCartItem,
  updateCartItem,
  type Cart,
} from "@/features/cart/api";

export interface CartViewProps {
  initialCart: Cart;
  locale: Locale;
}

export function CartView({ initialCart, locale }: CartViewProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { cart: copy, actions } = messages;

  const [cart, setCart] = useState<Cart>(initialCart);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const items = cart.items ?? [];
  const itemCount = cart.itemCount ?? items.length;

  async function handleQuantityChange(itemId: string, nextQty: number) {
    setErrorCode(null);
    setBusyId(itemId);

    try {
      const updated =
        nextQty <= 0
          ? await removeCartItem(itemId)
          : await updateCartItem(itemId, nextQty);
      setCart(updated);
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setBusyId(null);
    }
  }

  async function handleRemove(itemId: string) {
    setErrorCode(null);
    setBusyId(itemId);

    try {
      const updated = await removeCartItem(itemId);
      setCart(updated);
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmClear() {
    setErrorCode(null);
    setClearing(true);

    try {
      const updated = await clearCart();
      setCart(updated);
      setConfirmClear(false);
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
      setConfirmClear(false);
    } finally {
      setClearing(false);
    }
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon="cart"
        title={copy.emptyTitle}
        description={copy.emptyDescription}
        action={
          <Link
            href={routes.products}
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            {copy.browseProducts}
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {errorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(errorCode, locale)}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-foreground-muted">
          {itemCount === 1
            ? copy.itemCountOne
            : formatMessage(copy.itemCount, { count: itemCount })}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setConfirmClear(true)}
        >
          {copy.clearAction}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {items.map((item) => {
            const id = item.id ?? "";
            const qty = item.quantity ?? 1;
            const imageUrl = resolveImageUrl(item.productImage);
            const productTarget = item.productSlug ?? item.productId ?? "";
            const isBusy = busyId === id;

            return (
              <Card key={id || item.productId}>
                <CardContent className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-surface-muted">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={item.productName ?? messages.common.noImage}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <ImagePlaceholder label={messages.common.noImage} />
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    {productTarget ? (
                      <Link
                        href={routes.product(productTarget)}
                        className="break-words text-sm font-semibold text-foreground hover:underline"
                      >
                        {item.productName}
                      </Link>
                    ) : (
                      <span className="break-words text-sm font-semibold text-foreground">
                        {item.productName}
                      </span>
                    )}
                    {item.storeName && (
                      <span className="text-xs text-foreground-muted">
                        {item.storeName}
                      </span>
                    )}
                    <Price
                      money={item.price}
                      locale={locale}
                      className="text-sm"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <Price money={item.subtotal} locale={locale} />

                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isBusy}
                        aria-label={copy.decreaseQty}
                        onClick={() => handleQuantityChange(id, qty - 1)}
                      >
                        <Icon name="minus" size="sm" />
                      </Button>
                      <span className="min-w-8 text-center text-sm font-medium tabular-nums text-foreground">
                        {qty}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isBusy}
                        aria-label={copy.increaseQty}
                        onClick={() => handleQuantityChange(id, qty + 1)}
                      >
                        <Icon name="plus" size="sm" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={isBusy}
                        aria-label={copy.removeItem}
                        onClick={() => handleRemove(id)}
                      >
                        <Icon name="trash" size="sm" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{copy.summaryTitle}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-muted">
                {copy.subtotalLabel}
              </span>
              <Price money={cart.subtotal} locale={locale} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-muted">
                {copy.deliveryFeeLabel}
              </span>
              <Price money={cart.deliveryFee} locale={locale} />
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3 text-base font-semibold">
              <span>{copy.totalLabel}</span>
              <Price money={cart.total} locale={locale} />
            </div>
            <p className="text-xs text-foreground-muted">
              {copy.freeDeliveryNote}
            </p>
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title={copy.clearTitle}
        description={copy.clearDescription}
        closeLabel={actions.close}
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmClear(false)}>
              {actions.cancel}
            </Button>
            <Button
              variant="danger"
              loading={clearing}
              onClick={handleConfirmClear}
            >
              {copy.clearAction}
            </Button>
          </>
        }
      />
    </div>
  );
}
