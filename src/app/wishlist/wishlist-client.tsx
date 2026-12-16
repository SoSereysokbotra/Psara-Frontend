"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { limits } from "@/config/limits";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Button,
  buttonClasses,
  Card,
  CardContent,
  CardFooter,
  EmptyState,
  FeedbackBanner,
  Price,
} from "@/components/ui";
import { mergeWishlist, removeFromWishlist } from "@/features/auth/api";
import type { ProductDetail } from "@/features/products/api";
import { ProductImage } from "@/features/products/components/product-image";

const WISHLIST_STORAGE_KEY = "psara_wishlist";
const WISHLIST_EVENT = "psara:wishlist-change";

function parseLocalWishlist(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === "string" && id.length > 0)
      .slice(0, limits.maxWishlistMerge);
  } catch {
    return [];
  }
}

function subscribeLocalWishlist(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(WISHLIST_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(WISHLIST_EVENT, callback);
  };
}

function getLocalWishlistSnapshot(): string {
  try {
    return window.localStorage.getItem(WISHLIST_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerWishlistSnapshot(): string {
  return "[]";
}

export interface WishlistClientProps {
  initialProducts: ProductDetail[];
  isAuthenticated: boolean;
  locale: Locale;
}

export function WishlistClient({
  initialProducts,
  isAuthenticated,
  locale,
}: WishlistClientProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { wishlist } = messages;

  const [products, setProducts] = useState<ProductDetail[]>(initialProducts);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const rawLocalSnapshot = useSyncExternalStore(
    subscribeLocalWishlist,
    getLocalWishlistSnapshot,
    getServerWishlistSnapshot
  );
  const guestIds = parseLocalWishlist(rawLocalSnapshot);

  useEffect(() => {
    if (!isAuthenticated) return;
    const localIds = parseLocalWishlist(getLocalWishlistSnapshot());
    if (localIds.length > 0) {
      mergeWishlist(localIds)
        .then(() => {
          window.localStorage.removeItem(WISHLIST_STORAGE_KEY);
          window.dispatchEvent(new Event(WISHLIST_EVENT));
          router.refresh();
        })
        .catch(() => {});
    }
  }, [isAuthenticated, router]);

  async function handleRemove(productId: string) {
    setErrorCode(null);
    if (!isAuthenticated) {
      const next = guestIds.filter((id) => id !== productId);
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(WISHLIST_EVENT));
      return;
    }

    setBusyId(productId);
    try {
      await removeFromWishlist(productId);
      setProducts((prev) => prev.filter((item) => item.id !== productId));
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setBusyId(null);
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col gap-5">
        <FeedbackBanner tone="info" message={wishlist.guestNotice} />
        {guestIds.length === 0 ? (
          <EmptyState
            icon="heart"
            title={wishlist.emptyTitle}
            description={wishlist.emptyDescription}
            action={
              <Link
                href={routes.products}
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                {wishlist.browseProducts}
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guestIds.map((id) => (
              <Card key={id}>
                <CardContent className="flex items-center justify-between gap-3 py-4">
                  <Link
                    href={routes.product(id)}
                    className="truncate text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {id}
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemove(id)}
                  >
                    {wishlist.removeAction}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon="heart"
        title={wishlist.emptyTitle}
        description={wishlist.emptyDescription}
        action={
          <Link
            href={routes.products}
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            {wishlist.browseProducts}
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {errorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(errorCode, locale)}
        />
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => {
          const id = product.id ?? "";
          const target = product.slug ?? id;
          return (
            <Card key={id} className="flex flex-col overflow-hidden">
              <Link href={routes.product(target)} className="block">
                <ProductImage
                  product={{
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    hasImage: product.hasImage,
                  }}
                  locale={locale}
                />
              </Link>
              <CardContent className="flex flex-1 flex-col gap-1 py-4">
                <Link
                  href={routes.product(target)}
                  className="line-clamp-2 text-sm font-semibold text-foreground hover:underline"
                >
                  {product.name}
                </Link>
                {product.category && (
                  <p className="text-xs text-foreground-muted">
                    {product.category}
                  </p>
                )}
              </CardContent>
              <CardFooter className="justify-between">
                <Price money={product.price} locale={locale} />
                {id && (
                  <Button
                    variant="outline"
                    size="sm"
                    loading={busyId === id}
                    onClick={() => handleRemove(id)}
                  >
                    {wishlist.removeAction}
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
