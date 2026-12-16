import { redirect } from "next/navigation";
import { limits } from "@/config/limits";
import { routes } from "@/config/routes";
import { ApiError, getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale";
import { FeedbackBanner } from "@/components/ui";
import { AdminLayout } from "@/components/layouts";
import { RetryErrorState } from "@/components/shared/retry-error-state";
import {
  listAdminUsers,
  type AdminUserListResponse,
} from "@/features/auth/api";
import { AdminUsersTable } from "@/features/auth/components/admin-users-table";

export interface AdminUsersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function firstParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function AdminUsersPage({
  searchParams,
}: AdminUsersPageProps) {
  const [locale, rawParams] = await Promise.all([
    getServerLocale(),
    searchParams,
  ]);
  const messages = getMessages(locale);

  const search = firstParam(rawParams.search);
  const rawRole = firstParam(rawParams.role);
  const role =
    rawRole === "BUYER" || rawRole === "SELLER" || rawRole === "ADMIN"
      ? rawRole
      : undefined;
  const rawStatus = firstParam(rawParams.status);
  const status =
    rawStatus === "ACTIVE" || rawStatus === "SUSPENDED" ? rawStatus : undefined;
  const parsedPage = Number.parseInt(firstParam(rawParams.page), 10);
  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  let data: AdminUserListResponse | null = null;
  let forbidden = false;
  let errorCode: string | undefined;

  try {
    data = await listAdminUsers({
      ...(search ? { search } : {}),
      ...(role ? { role } : {}),
      ...(status ? { status } : {}),
      page,
      limit: limits.adminUsersPerPage,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        redirect(
          `${routes.adminLogin}?returnUrl=${encodeURIComponent(routes.adminUsers)}`
        );
      }
      if (error.status === 403) {
        forbidden = true;
      }
    }
    errorCode = getApiErrorCode(error);
  }

  if (forbidden) {
    return (
      <AdminLayout locale={locale} title={messages.adminUsers.title}>
        <FeedbackBanner tone="danger" message={messages.errors.FORBIDDEN} />
      </AdminLayout>
    );
  }

  if (!data) {
    return (
      <AdminLayout locale={locale} title={messages.adminUsers.title}>
        <RetryErrorState
          title={messages.states.errorTitle}
          description={getErrorMessage(errorCode, locale)}
          retryLabel={messages.actions.retry}
        />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout locale={locale} title={messages.adminUsers.title}>
      <AdminUsersTable
        users={data.users ?? []}
        page={data.page ?? page}
        totalPages={data.totalPages ?? 1}
        search={search}
        role={role ?? ""}
        status={status ?? ""}
        locale={locale}
      />
    </AdminLayout>
  );
}
