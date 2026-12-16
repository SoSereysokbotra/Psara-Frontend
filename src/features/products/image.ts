import { resolveImageUrl } from "@/lib/image";

export interface ProductImageSource {
  id?: string | undefined;
  slug?: string | undefined;
  image?: string | null | undefined;
  images?: readonly (string | null | undefined)[] | undefined;
  variantImages?: readonly (string | null | undefined)[] | undefined;
  hasImage?: boolean | undefined;
}

/**
 * Collects the unique photo URLs for a product. Falls back to the gateway
 * image endpoint when `hasImage` is true and no explicit URL is sent.
 */
export function resolveProductImageUrls(product: ProductImageSource): string[] {
  const urls: string[] = [];

  function add(value: string | null | undefined) {
    const url = resolveImageUrl(value);
    if (url && !urls.includes(url)) {
      urls.push(url);
    }
  }

  add(product.image);
  for (const value of product.images ?? []) {
    add(value);
  }
  for (const value of product.variantImages ?? []) {
    add(value);
  }

  if (urls.length === 0 && product.hasImage) {
    const idOrSlug = product.slug ?? product.id;
    if (idOrSlug) {
      add(`/api/v1/products/${encodeURIComponent(idOrSlug)}/image`);
    }
  }

  return urls;
}
