import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export interface ResetPasswordPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);
  const rawToken = Array.isArray(rawParams.token)
    ? rawParams.token[0]
    : rawParams.token;

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.resetTitle}
      subtitle={messages.auth.resetSubtitle}
    >
      <ResetPasswordForm locale={locale} initialToken={rawToken?.trim() ?? ""} />
    </AuthLayout>
  );
}
