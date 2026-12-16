import { getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AuthLayout } from "@/components/layouts";
import { RegisterForm } from "@/features/auth/components/register-form";

export default async function RegisterPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  return (
    <AuthLayout
      locale={locale}
      title={messages.auth.registerTitle}
      subtitle={messages.auth.registerSubtitle}
    >
      <RegisterForm locale={locale} />
    </AuthLayout>
  );
}
