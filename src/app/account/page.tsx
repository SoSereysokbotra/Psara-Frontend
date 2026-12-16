import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AccountLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { getCurrentUser, type UserProfile } from "@/features/auth/api";
import { ChangePasswordForm } from "@/features/auth/components/change-password-form";
import { ProfileForm } from "@/features/auth/components/profile-form";

export default async function AccountPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  let user: UserProfile | undefined;
  let errorCode: string | undefined;

  try {
    const response = await getCurrentUser();
    user = response.user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(
        `${routes.login}?returnUrl=${encodeURIComponent(routes.account)}`
      );
    }
    errorCode = getApiErrorCode(error);
  }

  if (!user) {
    return (
      <AccountLayout locale={locale} title={messages.account.title}>
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </AccountLayout>
    );
  }

  return (
    <AccountLayout locale={locale} title={messages.account.title}>
      <div className="flex flex-col gap-6">
        <ProfileForm user={user} locale={locale} />
        <ChangePasswordForm locale={locale} />
      </div>
    </AccountLayout>
  );
}
