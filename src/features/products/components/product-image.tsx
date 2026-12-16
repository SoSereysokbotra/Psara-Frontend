import Image from "next/image";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { ImagePlaceholder } from "@/components/ui";
import { resolveProductImageUrls } from "@/features/products/image";

export interface ProductImageData {
  id?: string | undefined;
  slug?: string | undefined;
  name?: string | undefined;
  image?: string | null | undefined;
  hasImage?: boolean | undefined;
}

export interface ProductImageProps {
  product: ProductImageData;
  locale: Locale;
}

/**
 * Resolves the photo of a product. Uses the photo URL when the API sends one,
 * otherwise the gateway image endpoint when `hasImage` is true, and returns
 * null when the product has no photo (placeholder is shown, rule F-51).
 */
export function ProductImage({ product, locale }: ProductImageProps) {
  const messages = getMessages(locale);
  const [src] = resolveProductImageUrls({
    id: product.id,
    slug: product.slug,
    image: product.image,
    hasImage: product.hasImage,
  });

  if (!src) {
    return <ImagePlaceholder label={messages.common.noImage} />;
  }

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-md border border-border bg-surface-muted">
      <Image
        src={src}
        alt={product.name ?? messages.common.noImage}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover"
      />
    </div>
  );
}
