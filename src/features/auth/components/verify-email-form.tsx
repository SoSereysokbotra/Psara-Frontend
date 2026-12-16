"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { Button, FeedbackBanner, Input } from "@/components/ui";
import { resendVerificationCode, verifyEmail } from "@/features/auth/api";
import {
  validateVerifyEmailForm,
  type VerifyEmailFieldErrorKey,
} from "@/features/auth/schemas";

export interface VerifyEmailFormProps {
  locale: Locale;
  initialEmail: string;
}

export function VerifyEmailForm({
  locale,
  initialEmail,
}: VerifyEmailFormProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { auth } = messages;

  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: VerifyEmailFieldErrorKey;
    code?: VerifyEmailFieldErrorKey;
  }>({});
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [resentSuccess, setResentSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);
    setResentSuccess(false);

    const check = validateVerifyEmailForm({ email, code });
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await verifyEmail(check.values);
      router.push(routes.home);
      router.refresh();
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    setServerErrorCode(null);
    setResentSuccess(false);

    const check = validateVerifyEmailForm({ email, code: "000000" });
    if (check.errors.email) {
      setFieldErrors({ email: check.errors.email });
      return;
    }

    setFieldErrors({});
    setResending(true);

    try {
      await resendVerificationCode({ email: check.values.email });
      setResentSuccess(true);
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setResending(false);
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
      {resentSuccess && (
        <FeedbackBanner tone="success" message={auth.codeResent} />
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
          {...(fieldErrors.email
            ? { error: auth.validation[fieldErrors.email] }
            : {})}
        />

        <Input
          label={auth.codeLabel}
          type="text"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder={auth.codePlaceholder}
          hint={auth.codeHint}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          {...(fieldErrors.code
            ? { error: auth.validation[fieldErrors.code] }
            : {})}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting}
        >
          {submitting ? auth.verifying : auth.verifyAction}
        </Button>
      </form>

      <Button
        variant="outline"
        fullWidth
        loading={resending}
        onClick={handleResend}
      >
        {resending ? auth.resendingCode : auth.resendCodeAction}
      </Button>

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
