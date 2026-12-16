import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { ShopLayout } from "@/components/layouts";
import { ProductGridSkeleton } from "@/features/products/components/product-card-skeleton";

export default async function WishlistLoading() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <ShopLayout
      locale={locale}
      title={messages.wishlist.title}
      subtitle={messages.wishlist.subtitle}
    >
      <ProductGridSkeleton count={4} />
    </ShopLayout>
  );
}
