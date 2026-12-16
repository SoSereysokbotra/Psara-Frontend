import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

export interface VerifyEmailPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);
  const rawEmail = Array.isArray(rawParams.email)
    ? rawParams.email[0]
    : rawParams.email;

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.verifyTitle}
      subtitle={messages.auth.verifySubtitle}
    >
      <VerifyEmailForm locale={locale} initialEmail={rawEmail?.trim() ?? ""} />
    </AuthLayout>
  );
}
