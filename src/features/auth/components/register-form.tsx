"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import type { Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import { Button, FeedbackBanner, Input } from "@/components/ui";
import { registerBuyer } from "@/features/auth/api";
import {
  validateRegisterForm,
  type RegisterFieldErrorKey,
} from "@/features/auth/schemas";

export interface RegisterFormProps {
  locale: Locale;
}

export function RegisterForm({ locale }: RegisterFormProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { auth } = messages;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: RegisterFieldErrorKey;
    email?: RegisterFieldErrorKey;
    password?: RegisterFieldErrorKey;
    confirmPassword?: RegisterFieldErrorKey;
  }>({});
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);

    const check = validateRegisterForm({
      name,
      email,
      phone,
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
      const result = await registerBuyer({
        name: check.values.name,
        email: check.values.email,
        password: check.values.password,
        confirmPassword: check.values.confirmPassword,
        ...(check.values.phone ? { phone: check.values.phone } : {}),
      });
      const targetEmail = result.email ?? check.values.email;
      const params = new URLSearchParams({ email: targetEmail });
      router.push(`${routes.verifyEmail}?${params.toString()}`);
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

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label={auth.nameLabel}
          type="text"
          name="name"
          autoComplete="name"
          placeholder={auth.namePlaceholder}
          value={name}
          onChange={(event) => setName(event.target.value)}
          {...(fieldErrors.name
            ? { error: auth.validation[fieldErrors.name] }
            : {})}
        />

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
          label={auth.phoneLabel}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder={auth.phonePlaceholder}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />

        <Input
          label={auth.passwordLabel}
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder={auth.passwordPlaceholder}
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
          {submitting ? auth.registering : auth.registerAction}
        </Button>
      </form>

      <p className="text-center text-sm text-foreground-muted">
        {auth.alreadyHaveAccount}{" "}
        <Link
          href={routes.login}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          {messages.nav.signIn}
        </Link>
      </p>
    </div>
  );
}
