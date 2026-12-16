"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Badge,
  Button,
  Dialog,
  EmptyState,
  FeedbackBanner,
  Input,
  Select,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import { PagePagination } from "@/components/shared/page-pagination";
import { updateAdminUserStatus, type UserProfile } from "@/features/auth/api";

export interface AdminUsersTableProps {
  users: UserProfile[];
  page: number;
  totalPages: number;
  search: string;
  role: string;
  status: string;
  locale: Locale;
}

export function AdminUsersTable({
  users,
  page,
  totalPages,
  search: initialSearch,
  role: initialRole,
  status: initialStatus,
  locale,
}: AdminUsersTableProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { adminUsers, actions } = messages;

  const [search, setSearch] = useState(initialSearch);
  const [role, setRole] = useState(initialRole);
  const [status, setStatus] = useState(initialStatus);
  const [targetUser, setTargetUser] = useState<UserProfile | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const filterParams = new URLSearchParams();
  if (initialSearch) filterParams.set("search", initialSearch);
  if (initialRole) filterParams.set("role", initialRole);
  if (initialStatus) filterParams.set("status", initialStatus);

  function handleFilterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (role) params.set("role", role);
    if (status) params.set("status", status);
    const qs = params.toString();
    router.push(qs ? `${routes.adminUsers}?${qs}` : routes.adminUsers);
  }

  function handleClear() {
    setSearch("");
    setRole("");
    setStatus("");
    router.push(routes.adminUsers);
  }

  async function handleConfirmStatusChange() {
    if (!targetUser?.id) return;
    const nextStatus =
      targetUser.status === "SUSPENDED" ? "ACTIVE" : "SUSPENDED";
    setBusy(true);
    setErrorCode(null);

    try {
      await updateAdminUserStatus(targetUser.id, {
        status: nextStatus,
        ...(reason.trim() ? { reason: reason.trim() } : {}),
      });
      setTargetUser(null);
      setReason("");
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
      setTargetUser(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {errorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(errorCode, locale)}
        />
      )}

      <form
        onSubmit={handleFilterSubmit}
        className="grid gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-4 sm:items-end"
      >
        <Input
          label={adminUsers.searchLabel}
          placeholder={adminUsers.searchPlaceholder}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          label={adminUsers.roleLabel}
          value={role}
          onChange={(event) => setRole(event.target.value)}
          options={[
            { value: "", label: adminUsers.allRoles },
            { value: "BUYER", label: adminUsers.roleBuyer },
            { value: "SELLER", label: adminUsers.roleSeller },
            { value: "ADMIN", label: adminUsers.roleAdmin },
          ]}
        />
        <Select
          label={adminUsers.statusLabel}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          options={[
            { value: "", label: adminUsers.allStatuses },
            { value: "ACTIVE", label: adminUsers.statusActive },
            { value: "SUSPENDED", label: adminUsers.statusSuspended },
          ]}
        />
        <div className="flex items-center gap-2">
          <Button type="submit" variant="primary" size="md">
            {adminUsers.applyFilters}
          </Button>
          <Button type="button" variant="outline" size="md" onClick={handleClear}>
            {adminUsers.clearFilters}
          </Button>
        </div>
      </form>

      {users.length === 0 ? (
        <EmptyState
          icon="user"
          title={adminUsers.emptyTitle}
          description={adminUsers.emptyDescription}
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{adminUsers.colName}</TableHead>
              <TableHead>{adminUsers.colEmail}</TableHead>
              <TableHead>{adminUsers.colRole}</TableHead>
              <TableHead>{adminUsers.colStatus}</TableHead>
              <TableHead align="right">{adminUsers.colAction}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const isSuspended = user.status === "SUSPENDED";
              return (
                <TableRow key={user.id ?? user.email}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="muted">{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      tone={isSuspended ? "danger" : "success"}
                      label={
                        isSuspended
                          ? adminUsers.statusSuspended
                          : adminUsers.statusActive
                      }
                    />
                  </TableCell>
                  <TableCell align="right">
                    {user.id && (
                      <Button
                        variant={isSuspended ? "outline" : "danger"}
                        size="sm"
                        onClick={() => {
                          setReason("");
                          setTargetUser(user);
                        }}
                      >
                        {isSuspended
                          ? adminUsers.reactivateAction
                          : adminUsers.suspendAction}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      {totalPages > 1 && (
        <PagePagination
          basePath={routes.adminUsers}
          queryString={filterParams.toString()}
          locale={locale}
          page={page}
          totalPages={totalPages}
        />
      )}

      <Dialog
        open={Boolean(targetUser)}
        onClose={() => setTargetUser(null)}
        title={
          targetUser?.status === "SUSPENDED"
            ? adminUsers.reactivateTitle
            : adminUsers.suspendTitle
        }
        description={targetUser?.email ?? ""}
        closeLabel={actions.close}
        footer={
          <>
            <Button variant="outline" onClick={() => setTargetUser(null)}>
              {actions.cancel}
            </Button>
            <Button
              variant={targetUser?.status === "SUSPENDED" ? "primary" : "danger"}
              loading={busy}
              onClick={handleConfirmStatusChange}
            >
              {actions.confirm}
            </Button>
          </>
        }
      >
        <Input
          label={adminUsers.reasonLabel}
          placeholder={adminUsers.reasonPlaceholder}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
      </Dialog>
    </div>
  );
}
