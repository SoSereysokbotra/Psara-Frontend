import { redirect } from "next/navigation";
import { routes } from "@/config/routes";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { AccountLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import { listAddresses, type AddressResponse } from "@/features/auth/api";
import { AddressBook } from "@/features/auth/components/address-book";

export default async function AccountAddressesPage() {
  const locale = await getServerLocale();
  const messages = getMessages(locale);

  let addresses: AddressResponse[] | null = null;
  let errorCode: string | undefined;

  try {
    const response = await listAddresses();
    addresses = response.addresses ?? [];
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(
        `${routes.login}?returnUrl=${encodeURIComponent(routes.accountAddresses)}`
      );
    }
    errorCode = getApiErrorCode(error);
  }

  if (!addresses) {
    return (
      <AccountLayout locale={locale} title={messages.addresses.title}>
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </AccountLayout>
    );
  }

  return (
    <AccountLayout locale={locale} title={messages.addresses.title}>
      <AddressBook initialAddresses={addresses} locale={locale} />
    </AccountLayout>
  );
}
