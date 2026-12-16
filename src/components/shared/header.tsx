"use client";

import { useState } from "react";
import Link from "next/link";
import { routes } from "@/config/routes";
import { site, type Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import { Button, buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LanguageSwitch } from "@/components/shared/language-switch";

export type LayoutArea = "shop" | "account" | "seller" | "admin";

export interface SiteHeaderProps {
  locale: Locale;
  area?: LayoutArea;
}

interface NavItem {
  href: string;
  label: string;
}

export function SiteHeader({ locale, area = "shop" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const messages = getMessages(locale);

  const navItems: Record<LayoutArea, readonly NavItem[]> = {
    shop: [
      { href: routes.home, label: messages.nav.home },
      { href: routes.products, label: messages.nav.products },
      { href: routes.stores, label: messages.nav.stores },
    ],
    account: [
      { href: routes.home, label: messages.nav.home },
      { href: routes.account, label: messages.nav.profile },
      { href: routes.accountAddresses, label: messages.nav.addresses },
    ],
    seller: [
      { href: routes.seller, label: messages.nav.overview },
      { href: routes.products, label: messages.nav.products },
    ],
    admin: [
      { href: routes.admin, label: messages.nav.overview },
      { href: routes.home, label: messages.nav.home },
    ],
  };

  const links = navItems[area];

  return (
    <header className="sticky top-0 z-header border-b border-border bg-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-toast focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-on-primary"
      >
        {messages.common.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href={routes.home}
            className="text-xl font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {site.name}
          </Link>

          <nav aria-label={messages.nav.home} className="hidden md:flex md:items-center md:gap-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={buttonClasses({ variant: "ghost", size: "sm" })}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {area === "shop" && (
            <div className="hidden sm:flex sm:items-center sm:gap-1">
              <Link
                href={routes.wishlist}
                className={buttonClasses({ variant: "ghost", size: "sm" })}
                aria-label={messages.nav.wishlist}
              >
                <Icon name="heart" size="sm" />
                <span className="hidden lg:inline">{messages.nav.wishlist}</span>
              </Link>
              <Link
                href={routes.cart}
                className={buttonClasses({ variant: "ghost", size: "sm" })}
                aria-label={messages.nav.cart}
              >
                <Icon name="cart" size="sm" />
                <span className="hidden lg:inline">{messages.nav.cart}</span>
              </Link>
              <Link
                href={routes.login}
                className={buttonClasses({ variant: "outline", size: "sm" })}
              >
                {messages.nav.signIn}
              </Link>
            </div>
          )}

          <LanguageSwitch locale={locale} />

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? messages.common.closeMenu : messages.common.openMenu}
          >
            <Icon name={menuOpen ? "close" : "menu"} size="md" />
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-surface px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={buttonClasses({
                  variant: "ghost",
                  size: "sm",
                  fullWidth: true,
                  className: "justify-start",
                })}
              >
                {item.label}
              </Link>
            ))}
            {area === "shop" && (
              <>
                <Link
                  href={routes.wishlist}
                  onClick={() => setMenuOpen(false)}
                  className={buttonClasses({
                    variant: "ghost",
                    size: "sm",
                    fullWidth: true,
                    className: "justify-start",
                  })}
                >
                  {messages.nav.wishlist}
                </Link>
                <Link
                  href={routes.cart}
                  onClick={() => setMenuOpen(false)}
                  className={buttonClasses({
                    variant: "ghost",
                    size: "sm",
                    fullWidth: true,
                    className: "justify-start",
                  })}
                >
                  {messages.nav.cart}
                </Link>
                <Link
                  href={routes.login}
                  onClick={() => setMenuOpen(false)}
                  className={buttonClasses({
                    variant: "outline",
                    size: "sm",
                    fullWidth: true,
                    className: "mt-1",
                  })}
                >
                  {messages.nav.signIn}
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
