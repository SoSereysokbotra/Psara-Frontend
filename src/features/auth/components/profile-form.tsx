"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import { site, type Locale } from "@/config/site";
import { getApiErrorCode } from "@/lib/api/client";
import { getErrorMessage, getMessages } from "@/lib/i18n";
import {
  Button,
  buttonClasses,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FeedbackBanner,
  Input,
  Select,
  StatusBadge,
} from "@/components/ui";
import { logout, updateProfile, type UserProfile } from "@/features/auth/api";
import {
  validateProfileForm,
  type ProfileFieldErrorKey,
} from "@/features/auth/schemas";

export interface ProfileFormProps {
  user: UserProfile;
  locale: Locale;
}

export function ProfileForm({ user, locale }: ProfileFormProps) {
  const router = useRouter();
  const messages = getMessages(locale);
  const { account, auth } = messages;

  const [name, setName] = useState(user.name ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [preferredLocale, setPreferredLocale] = useState(
    user.locale === "km" ? "km" : "en"
  );
  const [fieldError, setFieldError] = useState<ProfileFieldErrorKey | null>(
    null
  );
  const [serverErrorCode, setServerErrorCode] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerErrorCode(null);
    setSaved(false);

    const check = validateProfileForm({
      name,
      phone,
      locale: preferredLocale,
    });
    if (!check.valid) {
      setFieldError(check.errors.name ?? "nameRequired");
      return;
    }

    setFieldError(null);
    setSubmitting(true);

    try {
      await updateProfile({
        name: check.values.name,
        locale: check.values.locale,
        ...(check.values.phone ? { phone: check.values.phone } : {}),
      });
      document.cookie = `${site.localeCookieName}=${check.values.locale}; path=/; max-age=31536000; samesite=lax`;
      setSaved(true);
      router.refresh();
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logout();
      router.push(routes.home);
      router.refresh();
    } catch (error) {
      setServerErrorCode(getApiErrorCode(error) ?? "UNKNOWN_ERROR");
      setSigningOut(false);
    }
  }

  const verifyHref = user.email
    ? `${routes.verifyEmail}?email=${encodeURIComponent(user.email)}`
    : routes.verifyEmail;

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{account.profileTitle}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 py-5">
          {serverErrorCode && (
            <FeedbackBanner
              tone="danger"
              message={getErrorMessage(serverErrorCode, locale)}
            />
          )}
          {saved && (
            <FeedbackBanner tone="success" message={account.profileSaved} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-surface-muted px-3.5 py-2.5">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-foreground-muted">
                {account.emailLabel}
              </span>
              <span className="text-sm font-medium text-foreground">
                {user.email}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge
                tone={user.emailVerified ? "success" : "warning"}
                label={
                  user.emailVerified
                    ? account.verifiedLabel
                    : account.unverifiedLabel
                }
              />
              {!user.emailVerified && (
                <Link
                  href={verifyHref}
                  className={buttonClasses({ variant: "outline", size: "sm" })}
                >
                  {account.verifyNow}
                </Link>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            <Input
              label={auth.nameLabel}
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              {...(fieldError ? { error: auth.validation[fieldError] } : {})}
            />

            <Input
              label={auth.phoneLabel}
              type="tel"
              name="phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />

            <Select
              label={account.localeLabel}
              name="locale"
              value={preferredLocale}
              onChange={(event) => setPreferredLocale(event.target.value)}
              options={[
                { value: "en", label: messages.common.languageEnglish },
                { value: "km", label: messages.common.languageKhmer },
              ]}
            />

            <div>
              <Button type="submit" variant="primary" loading={submitting}>
                {submitting ? account.savingProfile : account.saveProfile}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{account.signOutTitle}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-sm text-foreground-muted">
            {account.signOutDescription}
          </p>
          <Button
            variant="outline"
            loading={signingOut}
            onClick={handleSignOut}
          >
            {account.signOutAction}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
