import type { Locale } from "@/config/site";
import type { Category } from "@/features/products/api";
import { CategoryCard } from "@/features/products/components/category-card";

export interface CategoryGridProps {
  categories: readonly Category[];
  locale: Locale;
}

export function CategoryGrid({ categories, locale }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((category) => (
        <CategoryCard
          key={category.slug ?? category.name}
          category={category}
          locale={locale}
        />
      ))}
    </div>
  );
}
