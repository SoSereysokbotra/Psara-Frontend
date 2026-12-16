import type { ReactNode } from "react";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { SiteHeader } from "@/components/shared/header";

export interface SellerLayoutProps {
  locale: Locale;
  title: string;
  children: ReactNode;
}

export function SellerLayout({ locale, title, children }: SellerLayoutProps) {
  const messages = getMessages(locale);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader locale={locale} area="seller" />
      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <div className="mb-6 flex flex-col gap-1 border-b border-border pb-4">
          <span className="text-xs font-medium uppercase tracking-wide text-foreground-muted">
            {messages.nav.sellerPortal}
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
        </div>
        {children}
      </main>
    </div>
  );
}
