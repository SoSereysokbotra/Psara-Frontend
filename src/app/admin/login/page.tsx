import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { LoginForm } from "@/features/auth/components/login-form";
import { sanitizeReturnUrl } from "@/features/auth/schemas";

export interface AdminLoginPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);
  const returnUrl = sanitizeReturnUrl(rawParams.returnUrl, routes.adminUsers);

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.adminLoginTitle}
      subtitle={messages.auth.adminLoginSubtitle}
    >
      <LoginForm
        locale={locale}
        returnUrl={returnUrl}
        hasOAuthError={false}
        expectedRole="ADMIN"
      />
    </AuthLayout>
  );
}
