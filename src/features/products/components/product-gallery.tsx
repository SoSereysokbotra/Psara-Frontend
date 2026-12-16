"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/config/site";
import { formatMessage, getMessages } from "@/lib/i18n";
import { Button, Icon, ImagePlaceholder } from "@/components/ui";

export interface ProductGalleryVariant {
  label: string;
  imageUrl?: string | null | undefined;
}

export interface ProductGalleryProps {
  images: readonly string[];
  variants: readonly ProductGalleryVariant[];
  name: string | undefined;
  locale: Locale;
}

/**
 * Product photo viewer with previous/next controls and option buttons when the
 * product has variants with their own photo. Shows the standard placeholder when
 * the product has no photo (rule F-51).
 */
export function ProductGallery({
  images,
  variants,
  name,
  locale,
}: ProductGalleryProps) {
  const messages = getMessages(locale);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [...images];
  const optionSlides: { label: string; index: number }[] = [];

  for (const variant of variants) {
    const url = variant.imageUrl;
    if (!url) {
      continue;
    }
    let index = slides.indexOf(url);
    if (index === -1) {
      index = slides.length;
      slides.push(url);
    }
    optionSlides.push({ label: variant.label, index });
  }

  if (slides.length === 0) {
    return <ImagePlaceholder label={messages.common.noImage} />;
  }

  const safeIndex = activeIndex >= 0 && activeIndex < slides.length ? activeIndex : 0;
  const activeSrc = slides[safeIndex] ?? slides[0];
  const displayName =
    name && name.trim().length > 0 ? name : messages.common.noImage;

  if (!activeSrc) {
    return <ImagePlaceholder label={messages.common.noImage} />;
  }

  function showPrevious() {
    setActiveIndex((safeIndex - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setActiveIndex((safeIndex + 1) % slides.length);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border bg-surface-muted">
        <Image
          src={activeSrc}
          alt={formatMessage(messages.product.imageNumber, {
            name: displayName,
            number: safeIndex + 1,
          })}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain"
        />
      </div>

      {slides.length > 1 && (
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="sm"
            aria-label={messages.product.previousImage}
            onClick={showPrevious}
          >
            <Icon name="chevron-left" size="sm" />
          </Button>
          <span className="text-xs text-foreground-muted" role="status">
            {formatMessage(messages.product.imageCount, {
              current: safeIndex + 1,
              total: slides.length,
            })}
          </span>
          <Button
            variant="outline"
            size="sm"
            aria-label={messages.product.nextImage}
            onClick={showNext}
          >
            <Icon name="chevron-right" size="sm" />
          </Button>
        </div>
      )}

      {optionSlides.length > 0 && (
        <div
          role="group"
          aria-label={messages.product.optionsLabel}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-sm text-foreground-muted">
            {messages.product.optionsLabel}
          </span>
          {optionSlides.map((option, index) => (
            <Button
              key={`${option.label}-${index}`}
              variant={safeIndex === option.index ? "primary" : "outline"}
              size="sm"
              aria-pressed={safeIndex === option.index}
              onClick={() => setActiveIndex(option.index)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
