"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { getOAuthUrl, login } from "@/features/auth/api";
import {
  validateLoginForm,
  type LoginFieldErrorKey,
} from "@/features/auth/schemas";

export interface LoginFormProps {
  locale: Locale;
  returnUrl: string;
  hasOAuthError: boolean;
  expectedRole?: "ADMIN";
}

export function LoginForm({
  locale,
  returnUrl,
  hasOAuthError,
  expectedRole,
}: LoginFormProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { auth } = messages;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    email?: LoginFieldErrorKey;
    password?: LoginFieldErrorKey;
  }>({});
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);

    const check = validateLoginForm({ email, password });
    if (!check.valid) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await login({
        ...check.values,
        ...(expectedRole ? { expectedRole } : {}),
      });
      router.push(returnUrl);
      router.refresh();
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {hasOAuthError && !serverErrorCode && (
        <FeedbackBanner tone="danger" message={auth.oauthFailed} />
      )}
      {serverErrorCode && (
        <FeedbackBanner
          tone="danger"
          message={getErrorMessage(serverErrorCode, locale)}
        />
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

        <div className="flex flex-col gap-1.5">
          <Input
            label={auth.passwordLabel}
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder={auth.passwordPlaceholder}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            {...(fieldErrors.password
              ? { error: auth.validation[fieldErrors.password] }
              : {})}
          />
          <div className="flex justify-end">
            <Link
              href={routes.forgotPassword}
              className="text-xs text-foreground-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              {auth.forgotPassword}
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting}
        >
          {submitting ? auth.signingIn : auth.signInAction}
        </Button>
      </form>

      {expectedRole !== "ADMIN" && (
        <>
          <div className="flex items-center gap-3 text-xs text-foreground-muted">
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span>{auth.orDivider}</span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-2">
            <a
              href={getOAuthUrl("google", returnUrl)}
              className={buttonClasses({ variant: "outline", fullWidth: true })}
            >
              {auth.continueWithGoogle}
            </a>
            <a
              href={getOAuthUrl("telegram", returnUrl)}
              className={buttonClasses({ variant: "outline", fullWidth: true })}
            >
              {auth.continueWithTelegram}
            </a>
          </div>

          <p className="text-center text-sm text-foreground-muted">
            {auth.noAccount}{" "}
            <Link
              href={routes.register}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {auth.createAccount}
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
