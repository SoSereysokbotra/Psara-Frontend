import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default async function ForgotPasswordPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.forgotTitle}
      subtitle={messages.auth.forgotSubtitle}
    >
      <ForgotPasswordForm locale={locale} />
    </AuthLayout>
  );
}
