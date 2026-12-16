import Link from "next/link";
import type { ReactNode } from "react";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { buttonClasses } from "@/components/ui/button";
import { SiteHeader } from "@/components/shared/header";
import { SiteFooter } from "@/components/shared/footer";

export interface AccountLayoutProps {
  locale: Locale;
  title: string;
  children: ReactNode;
}

export function AccountLayout({ locale, title, children }: AccountLayoutProps) {
  const messages = getMessages(locale);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader locale={locale} area="account" />
      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <div className="grid gap-6 md:grid-cols-4">
          <aside className="flex flex-col gap-1 md:col-span-1">
            <Link
              href={routes.account}
              className={buttonClasses({
                variant: "ghost",
                size: "sm",
                fullWidth: true,
                className: "justify-start",
              })}
            >
              {messages.nav.profile}
            </Link>
            <Link
              href={routes.accountAddresses}
              className={buttonClasses({
                variant: "ghost",
                size: "sm",
                fullWidth: true,
                className: "justify-start",
              })}
            >
              {messages.nav.addresses}
            </Link>
          </aside>
          <section className="md:col-span-3">{children}</section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
