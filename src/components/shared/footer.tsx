import Link from "next/link";
import { routes } from "@/config/routes";
import { site, type Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";

export interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const messages = getMessages(locale);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1">
          <span className="text-base font-semibold text-foreground">
            {site.name}
          </span>
          <span className="text-sm text-foreground-muted">
            {messages.common.tagline}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-4 text-sm text-foreground-muted">
          <Link href={routes.products} className="hover:text-foreground">
            {messages.nav.products}
          </Link>
          <Link href={routes.stores} className="hover:text-foreground">
            {messages.nav.stores}
          </Link>
          <Link href={routes.account} className="hover:text-foreground">
            {messages.nav.account}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
