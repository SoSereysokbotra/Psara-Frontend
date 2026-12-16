"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { limits } from "@/config/limits";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Dialog,
  EmptyState,
  FeedbackBanner,
} from "@/components/ui";
import {
  createAddress,
  deleteAddress,
  setDefaultAddress,
  updateAddress,
  type AddressResponse,
} from "@/features/auth/api";
import type { AddressFormValues } from "@/features/auth/schemas";
import { AddressFormCard } from "@/features/auth/components/address-form-card";

export interface AddressBookProps {
  initialAddresses: AddressResponse[];
  locale: Locale;
}

export function AddressBook({ initialAddresses, locale }: AddressBookProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { addresses, actions } = messages;

  const [items, setItems] = useState<AddressResponse[]>(initialAddresses);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AddressResponse | null>(null);
  const [deleting, setDeleting] = useState<AddressResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  function openCreate() {
    setErrorCode(null);
    setFeedback(null);
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(item: AddressResponse) {
    setErrorCode(null);
    setFeedback(null);
    setEditing(item);
    setFormOpen(true);
  }

  async function handleSave(values: AddressFormValues) {
    setErrorCode(null);
    setFeedback(null);
    setSubmitting(true);

    const payload = {
      fullName: values.fullName,
      phone: values.phone,
      province: values.province,
      address: values.address,
      isDefault: values.isDefault,
      ...(values.label ? { label: values.label } : {}),
      ...(values.city ? { city: values.city } : {}),
      ...(values.note ? { note: values.note } : {}),
    };

    try {
      if (editing?.id) {
        const updated = await updateAddress(editing.id, payload);
        setItems((prev) =>
          prev
            .map((row) =>
              row.id === editing.id
                ? updated
                : values.isDefault
                  ? { ...row, isDefault: false }
                  : row
            )
            .sort(
              (a, b) =>
                Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault))
            )
        );
      } else {
        const created = await createAddress(payload);
        setItems((prev) => {
          const base = values.isDefault
            ? prev.map((row) => ({ ...row, isDefault: false }))
            : prev;
          return [created, ...base].sort(
            (a, b) =>
              Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault))
          );
        });
      }
      setFormOpen(false);
      setEditing(null);
      setFeedback(addresses.savedSuccess);
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSetDefault(id: string) {
    setErrorCode(null);
    setFeedback(null);
    setBusyId(id);

    try {
      await setDefaultAddress(id);
      setItems((prev) =>
        prev
          .map((row) => ({ ...row, isDefault: row.id === id }))
          .sort(
            (a, b) =>
              Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault))
          )
      );
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleting?.id) return;
    const targetId = deleting.id;
    setErrorCode(null);
    setFeedback(null);
    setBusyId(targetId);

    try {
      await deleteAddress(targetId);
      setItems((prev) => prev.filter((row) => row.id !== targetId));
      setDeleting(null);
      setFeedback(addresses.deletedSuccess);
      router.refresh();
    } catch (error) {
      setErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
      setDeleting(null);
    } finally {
      setBusyId(null);
    }
  }

  const atLimit = items.length >= limits.maxAddresses;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="primary"
          size="sm"
          onClick={openCreate}
          disabled={atLimit}
        >
          {addresses.addAction}
        </Button>
      </div>

      {errorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(errorCode, locale)}
        />
      )}
      {feedback && <FeedbackBanner tone="success" message={feedback} />}

      {formOpen && (
        <AddressFormCard
          key={editing?.id ?? "new"}
          locale={locale}
          editing={editing}
          submitting={submitting}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}

      {items.length === 0 ? (
        <EmptyState
          title={addresses.emptyTitle}
          description={addresses.emptyDescription}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const id = item.id ?? "";
            const line2 = [item.city, item.province].filter(Boolean).join(", ");
            return (
              <Card key={id || item.address}>
                <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {item.fullName}
                      </span>
                      {item.label && (
                        <Badge variant="muted">{item.label}</Badge>
                      )}
                      {item.isDefault && (
                        <Badge variant="default">
                          {addresses.defaultBadge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-foreground-muted">
                      {item.phone}
                    </p>
                    <p className="text-sm text-foreground">{item.address}</p>
                    {line2 && (
                      <p className="text-sm text-foreground-muted">{line2}</p>
                    )}
                    {item.note && (
                      <p className="text-xs text-foreground-muted">
                        {item.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!item.isDefault && id && (
                      <Button
                        variant="outline"
                        size="sm"
                        loading={busyId === id}
                        onClick={() => handleSetDefault(id)}
                      >
                        {addresses.setDefaultAction}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(item)}
                    >
                      {addresses.editAction}
                    </Button>
                    {id && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setDeleting(item)}
                      >
                        {addresses.deleteAction}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title={addresses.deleteTitle}
        description={addresses.deleteDescription}
        closeLabel={actions.close}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleting(null)}>
              {actions.cancel}
            </Button>
            <Button
              variant="danger"
              loading={busyId === deleting?.id}
              onClick={handleConfirmDelete}
            >
              {actions.delete}
            </Button>
          </>
        }
      />
    </div>
  );
}
