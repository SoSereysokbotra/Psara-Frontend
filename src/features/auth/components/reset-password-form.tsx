"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Button,
  buttonClasses,
  FeedbackBanner,
  Input,
} from "@/components/ui";
import { resetPassword } from "@/features/auth/api";
import {
  validateResetPasswordForm,
  type ResetPasswordFieldErrorKey,
} from "@/features/auth/schemas";

export interface ResetPasswordFormProps {
  locale: Locale;
  initialToken: string;
}

export function ResetPasswordForm({
  locale,
  initialToken,
}: ResetPasswordFormProps) {
  const messages = getMessages(locale);
  const { auth } = messages;

  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    token?: ResetPasswordFieldErrorKey;
    password?: ResetPasswordFieldErrorKey;
    confirmPassword?: ResetPasswordFieldErrorKey;
  }>({});
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);

    const check = validateResetPasswordForm({
      token,
      password,
      confirmPassword,
    });
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await resetPassword(check.values);
      setSucceeded(true);
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  if (succeeded) {
    return (
      <div className="flex flex-col gap-4">
        <FeedbackBanner tone="success" message={auth.passwordResetSuccess} />
        <Link
          href={routes.login}
          className={buttonClasses({ variant: "primary", fullWidth: true })}
        >
          {messages.nav.signIn}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {serverErrorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(serverErrorCode, locale)}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {!initialToken && (
          <Input
            label={auth.resetTokenLabel}
            type="text"
            name="token"
            placeholder={auth.resetTokenPlaceholder}
            value={token}
            onChange={(event) => setToken(event.target.value)}
            {...(fieldErrors.token
              ? { error: auth.validation[fieldErrors.token] }
              : {})}
          />
        )}

        <Input
          label={auth.newPasswordLabel}
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder={auth.newPasswordPlaceholder}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          {...(fieldErrors.password
            ? { error: auth.validation[fieldErrors.password] }
            : {})}
        />

        <Input
          label={auth.confirmPasswordLabel}
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder={auth.confirmPasswordPlaceholder}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          {...(fieldErrors.confirmPassword
            ? { error: auth.validation[fieldErrors.confirmPassword] }
            : {})}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting}
        >
          {submitting ? auth.resettingPassword : auth.resetPasswordAction}
        </Button>
      </form>

      <p className="text-center text-sm text-foreground-muted">
        <Link
          href={routes.login}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          {auth.backToSignIn}
        </Link>
      </p>
    </div>
  );
}
