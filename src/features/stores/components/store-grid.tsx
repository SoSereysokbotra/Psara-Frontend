import type { Locale } from "@/config/site";
import type { SellerSummary } from "@/features/stores/api";
import { StoreCard } from "@/features/stores/components/store-card";

export interface StoreGridProps {
  sellers: readonly SellerSummary[];
  locale: Locale;
}

export function StoreGrid({ sellers, locale }: StoreGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {sellers.map((seller) => (
        <StoreCard
          key={seller.id ?? seller.slug ?? seller.storeName ?? seller.name}
          seller={seller}
          locale={locale}
        />
      ))}
    </div>
  );
}
