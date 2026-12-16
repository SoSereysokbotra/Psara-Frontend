"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FeedbackBanner,
  Input,
} from "@/components/ui";
import { changePassword } from "@/features/auth/api";
import {
  validateChangePasswordForm,
  type ChangePasswordFieldErrorKey,
} from "@/features/auth/schemas";

export interface ChangePasswordFormProps {
  locale: Locale;
}

export function ChangePasswordForm({ locale }: ChangePasswordFormProps) {
  const messages = getMessages(locale);
  const { account, auth } = messages;

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    currentPassword?: ChangePasswordFieldErrorKey;
    newPassword?: ChangePasswordFieldErrorKey;
    confirmPassword?: ChangePasswordFieldErrorKey;
  }>({});
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);
    setSaved(false);

    const check = validateChangePasswordForm({
      currentPassword,
      newPassword,
      confirmPassword,
    });
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await changePassword(check.values);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSaved(true);
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{account.passwordTitle}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 py-5">
        {serverErrorCode && (
          <FeedbackBanner
            tone="danger"
            message={getErrorMessage(serverErrorCode, locale)}
          />
        )}
        {saved && (
          <FeedbackBanner tone="success" message={account.passwordChanged} />
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <Input
            label={account.currentPasswordLabel}
            type="password"
            name="currentPassword"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            {...(fieldErrors.currentPassword
              ? { error: auth.validation[fieldErrors.currentPassword] }
              : {})}
          />

          <Input
            label={account.newPasswordLabel}
            type="password"
            name="newPassword"
            autoComplete="new-password"
            placeholder={auth.newPasswordPlaceholder}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            {...(fieldErrors.newPassword
              ? { error: auth.validation[fieldErrors.newPassword] }
              : {})}
          />

          <Input
            label={account.confirmPasswordLabel}
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            {...(fieldErrors.confirmPassword
              ? { error: auth.validation[fieldErrors.confirmPassword] }
              : {})}
          />

          <div>
            <Button type="submit" variant="outline" loading={submitting}>
              {submitting
                ? account.changingPassword
                : account.changePasswordAction}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
