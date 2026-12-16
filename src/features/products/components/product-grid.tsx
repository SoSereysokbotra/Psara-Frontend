import type { Locale } from "@/config/site";
import type { ProductSummary } from "@/features/products/api";
import { ProductCard } from "@/features/products/components/product-card";

export interface ProductGridProps {
  products: readonly ProductSummary[];
  locale: Locale;
}

export function ProductGrid({ products, locale }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id ?? product.slug ?? product.name}
          product={product}
          locale={locale}
        />
      ))}
    </div>
  );
}
