"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { Button, buttonClasses, FeedbackBanner, Icon } from "@/components/ui";
import { addCartItem } from "@/features/cart/api";

export interface AddToCartButtonProps {
  productId: string;
  disabled?: boolean;
  locale: Locale;
}

export function AddToCartButton({
  productId,
  disabled = false,
  locale,
}: AddToCartButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const messages = getMessages(locale);

  const [submitting, setSubmitting] = useState(false);
  const [added, setAdded] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  async function handleAdd() {
    setErrorCode(null);
    setAdded(false);
    setSubmitting(true);

    try {
      await addCartItem({ productId, quantity: 1 });
      setAdded(true);
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        router.push(`${routes.login}?returnUrl=${encodeURIComponent(pathname)}`);
        return;
      }
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="primary"
        size="lg"
        fullWidth
        disabled={disabled}
        loading={submitting}
        onClick={handleAdd}
      >
        <Icon name="cart" size="sm" />
        <span>{messages.actions.addToCart}</span>
      </Button>

      {errorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(errorCode, locale)}
        />
      )}

      {added && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-surface-muted px-3.5 py-2.5 text-sm">
          <span className="text-foreground">{messages.cart.addedToCart}</span>
          <Link
            href={routes.cart}
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            {messages.cart.viewCart}
          </Link>
        </div>
      )}
    </div>
  );
}
