"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { Button, FeedbackBanner, Input } from "@/components/ui";
import { forgotPassword } from "@/features/auth/api";
import {
  validateForgotPasswordForm,
  type ForgotPasswordFieldErrorKey,
} from "@/features/auth/schemas";

export interface ForgotPasswordFormProps {
  locale: Locale;
}

export function ForgotPasswordForm({ locale }: ForgotPasswordFormProps) {
  const messages = getMessages(locale);
  const { auth } = messages;

  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] =
    useState<ForgotPasswordFieldErrorKey | null>(null);
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);
    setSent(false);

    const check = validateForgotPasswordForm({ email });
    if (!check.valid) {
      setFieldError(check.errors.email ?? "emailInvalid");
      return;
    }

    setFieldError(null);
    setSubmitting(true);

    try {
      await forgotPassword(check.values);
      setSent(true);
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {serverErrorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(serverErrorCode, locale)}
        />
      )}
      {sent && (
        <FeedbackBanner tone="success" message={auth.resetLinkSent} />
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label={auth.emailLabel}
          type="email"
          name="email"
          autoComplete="email"
          placeholder={auth.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          {...(fieldError ? { error: auth.validation[fieldError] } : {})}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting}
        >
          {submitting ? auth.sendingReset : auth.sendResetAction}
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
