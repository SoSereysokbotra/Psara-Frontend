"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
} from "@/components/ui";
import type { AddressResponse } from "@/features/auth/api";
import {
  validateAddressForm,
  type AddressFieldErrorKey,
  type AddressFormValues,
} from "@/features/auth/schemas";

export interface AddressFormCardProps {
  locale: Locale;
  editing: AddressResponse | null;
  submitting: boolean;
  onCancel: () => void;
  onSave: (values: AddressFormValues) => Promise<void>;
}

export function AddressFormCard({
  locale,
  editing,
  submitting,
  onCancel,
  onSave,
}: AddressFormCardProps) {
  const messages = getMessages(locale);
  const { addresses, auth, actions } = messages;

  const [label, setLabel] = useState(editing?.label ?? "");
  const [fullName, setFullName] = useState(editing?.fullName ?? "");
  const [phone, setPhone] = useState(editing?.phone ?? "");
  const [province, setProvince] = useState(editing?.province ?? "");
  const [city, setCity] = useState(editing?.city ?? "");
  const [address, setAddress] = useState(editing?.address ?? "");
  const [note, setNote] = useState(editing?.note ?? "");
  const [isDefault, setIsDefault] = useState(Boolean(editing?.isDefault));
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof AddressFormValues, AddressFieldErrorKey>>
  >({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const check = validateAddressForm({
      label,
      fullName,
      phone,
      province,
      city,
      address,
      note,
      isDefault,
    });
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }
    setFieldErrors({});
    await onSave(check.values);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {editing ? addresses.editTitle : addresses.addTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="py-5">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={addresses.labelField}
              placeholder={addresses.labelPlaceholder}
              value={label}
              onChange={(event) => setLabel(event.target.value)}
            />
            <Input
              label={addresses.fullNameField}
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              {...(fieldErrors.fullName
                ? { error: auth.validation[fieldErrors.fullName] }
                : {})}
            />
            <Input
              label={addresses.phoneField}
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              {...(fieldErrors.phone
                ? { error: auth.validation[fieldErrors.phone] }
                : {})}
            />
            <Input
              label={addresses.provinceField}
              value={province}
              onChange={(event) => setProvince(event.target.value)}
              {...(fieldErrors.province
                ? { error: auth.validation[fieldErrors.province] }
                : {})}
            />
            <Input
              label={addresses.cityField}
              value={city}
              onChange={(event) => setCity(event.target.value)}
            />
            <Input
              label={addresses.noteField}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          <Input
            label={addresses.addressField}
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            {...(fieldErrors.address
              ? { error: auth.validation[fieldErrors.address] }
              : {})}
          />

          <Checkbox
            label={addresses.defaultField}
            checked={isDefault}
            onChange={(event) => setIsDefault(event.target.checked)}
          />

          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit" variant="primary" loading={submitting}>
              {submitting ? addresses.saving : addresses.saveAction}
            </Button>
            <Button variant="outline" onClick={onCancel} disabled={submitting}>
              {actions.cancel}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
