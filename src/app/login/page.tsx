import { routes } from "@/config/routes";
import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { LoginForm } from "@/features/auth/components/login-form";
import { sanitizeReturnUrl } from "@/features/auth/schemas";

export interface LoginPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);

  const returnUrl = sanitizeReturnUrl(rawParams.returnUrl, routes.home);
  const oauthError = Array.isArray(rawParams.oauthError)
    ? rawParams.oauthError[0]
    : rawParams.oauthError;

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.loginTitle}
      subtitle={messages.auth.loginSubtitle}
    >
      <LoginForm
        locale={locale}
        returnUrl={returnUrl}
        hasOAuthError={Boolean(oauthError)}
      />
    </AuthLayout>
  );
}
