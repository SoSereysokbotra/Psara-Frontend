import type { ReactNode } from "react";
import type { Locale } from "@/config/site";
import { SiteHeader } from "@/components/shared/header";
import { SiteFooter } from "@/components/shared/footer";

export interface AreaLayoutProps {
  locale: Locale;
  title?: string;
  subtitle?: string;
  children: ReactNode;
}

export function ShopLayout({
  locale,
  title,
  subtitle,
  children,
}: AreaLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader locale={locale} area="shop" />
      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        {(title || subtitle) && (
          <div className="mb-6 flex flex-col gap-1">
            {title && (
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-sm text-foreground-muted">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
