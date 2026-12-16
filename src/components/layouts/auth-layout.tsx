import Link from "next/link";
import type { ReactNode } from "react";
import { routes } from "@/config/routes";
import { site, type Locale } from "@/config/site";
import { Card, CardContent } from "@/components/ui/card";
import { LanguageSwitch } from "@/components/shared/language-switch";

export interface AuthLayoutProps {
  locale: Locale;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AuthLayout({
  locale,
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted px-4 py-8">
      <header className="mx-auto flex w-full max-w-md items-center justify-between pb-6">
        <Link
          href={routes.home}
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {site.name}
        </Link>
        <LanguageSwitch locale={locale} />
      </header>

      <main id="main-content" className="mx-auto flex w-full max-w-md flex-1 items-start">
        <Card className="w-full">
          <CardContent className="flex flex-col gap-5 py-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-foreground-muted">{subtitle}</p>
              )}
            </div>
            {children}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
