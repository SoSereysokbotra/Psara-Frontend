export interface LoginFormValues {
  email: string;
  password: string;
}

export type LoginFieldErrorKey = "emailInvalid" | "passwordRequired";

export interface LoginValidationResult {
  valid: boolean;
  values: LoginFormValues;
  errors: Partial<Record<keyof LoginFormValues, LoginFieldErrorKey>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Single validation rule set for the login form (rule F-28).
 */
export function validateLoginForm(raw: LoginFormValues): LoginValidationResult {
  const email = raw.email.trim();
  const password = raw.password;
  const errors: LoginValidationResult["errors"] = {};

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "emailInvalid";
  }
  if (password.length === 0) {
    errors.password = "passwordRequired";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { email, password },
    errors,
  };
}

/**
 * Accepts only same-origin relative paths so login redirects cannot be abused.
 */
export function sanitizeReturnUrl(
  raw: string | string[] | undefined,
  fallback: string
): string {
  const candidate = Array.isArray(raw) ? raw[0] : raw;
  if (!candidate) return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }
  return trimmed;
}

export interface RegisterFormValues {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export type RegisterFieldErrorKey =
  | "nameRequired"
  | "emailInvalid"
  | "passwordTooShort"
  | "passwordsDoNotMatch";

export interface RegisterValidationResult {
  valid: boolean;
  values: RegisterFormValues;
  errors: Partial<Record<keyof RegisterFormValues, RegisterFieldErrorKey>>;
}

const MIN_PASSWORD_LENGTH = 8;

/**
 * Single validation rule set for the buyer registration form (rule F-28).
 */
export function validateRegisterForm(
  raw: RegisterFormValues
): RegisterValidationResult {
  const name = raw.name.trim();
  const email = raw.email.trim();
  const phone = raw.phone.trim();
  const password = raw.password;
  const confirmPassword = raw.confirmPassword;
  const errors: RegisterValidationResult["errors"] = {};

  if (name.length === 0) {
    errors.name = "nameRequired";
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "emailInvalid";
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = "passwordTooShort";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "passwordsDoNotMatch";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { name, email, phone, password, confirmPassword },
    errors,
  };
}

export interface VerifyEmailFormValues {
  email: string;
  code: string;
}

export type VerifyEmailFieldErrorKey = "emailInvalid" | "codeInvalid";

export interface VerifyEmailValidationResult {
  valid: boolean;
  values: VerifyEmailFormValues;
  errors: Partial<
    Record<keyof VerifyEmailFormValues, VerifyEmailFieldErrorKey>
  >;
}

const CODE_PATTERN = /^\d{6}$/;

/**
 * Single validation rule set for email verification (rule F-28).
 */
export function validateVerifyEmailForm(
  raw: VerifyEmailFormValues
): VerifyEmailValidationResult {
  const email = raw.email.trim();
  const code = raw.code.trim();
  const errors: VerifyEmailValidationResult["errors"] = {};

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "emailInvalid";
  }
  if (!CODE_PATTERN.test(code)) {
    errors.code = "codeInvalid";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { email, code },
    errors,
  };
}

export interface ForgotPasswordFormValues {
  email: string;
}

export type ForgotPasswordFieldErrorKey = "emailInvalid";

export interface ForgotPasswordValidationResult {
  valid: boolean;
  values: ForgotPasswordFormValues;
  errors: Partial<
    Record<keyof ForgotPasswordFormValues, ForgotPasswordFieldErrorKey>
  >;
}

/**
 * Single validation rule set for forgot-password (rule F-28).
 */
export function validateForgotPasswordForm(
  raw: ForgotPasswordFormValues
): ForgotPasswordValidationResult {
  const email = raw.email.trim();
  const errors: ForgotPasswordValidationResult["errors"] = {};

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "emailInvalid";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { email },
    errors,
  };
}

export interface ResetPasswordFormValues {
  token: string;
  password: string;
  confirmPassword: string;
}

export type ResetPasswordFieldErrorKey =
  | "tokenRequired"
  | "passwordTooShort"
  | "passwordsDoNotMatch";

export interface ResetPasswordValidationResult {
  valid: boolean;
  values: ResetPasswordFormValues;
  errors: Partial<
    Record<keyof ResetPasswordFormValues, ResetPasswordFieldErrorKey>
  >;
}

/**
 * Single validation rule set for reset-password (rule F-28).
 */
export function validateResetPasswordForm(
  raw: ResetPasswordFormValues
): ResetPasswordValidationResult {
  const token = raw.token.trim();
  const password = raw.password;
  const confirmPassword = raw.confirmPassword;
  const errors: ResetPasswordValidationResult["errors"] = {};

  if (token.length === 0) {
    errors.token = "tokenRequired";
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = "passwordTooShort";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "passwordsDoNotMatch";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { token, password, confirmPassword },
    errors,
  };
}

export interface ProfileFormValues {
  name: string;
  phone: string;
  locale: string;
}

export type ProfileFieldErrorKey = "nameRequired";

export interface ProfileValidationResult {
  valid: boolean;
  values: ProfileFormValues;
  errors: Partial<Record<keyof ProfileFormValues, ProfileFieldErrorKey>>;
}

export function validateProfileForm(
  raw: ProfileFormValues
): ProfileValidationResult {
  const name = raw.name.trim();
  const phone = raw.phone.trim();
  const locale = raw.locale === "km" ? "km" : "en";
  const errors: ProfileValidationResult["errors"] = {};

  if (name.length === 0) {
    errors.name = "nameRequired";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: { name, phone, locale },
    errors,
  };
}

export interface ChangePasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export type ChangePasswordFieldErrorKey =
  | "currentPasswordRequired"
  | "passwordTooShort"
  | "passwordsDoNotMatch";

export interface ChangePasswordValidationResult {
  valid: boolean;
  values: ChangePasswordFormValues;
  errors: Partial<
    Record<keyof ChangePasswordFormValues, ChangePasswordFieldErrorKey>
  >;
}

export function validateChangePasswordForm(
  raw: ChangePasswordFormValues
): ChangePasswordValidationResult {
  const errors: ChangePasswordValidationResult["errors"] = {};
  if (raw.currentPassword.length === 0) {
    errors.currentPassword = "currentPasswordRequired";
  }
  if (raw.newPassword.length < MIN_PASSWORD_LENGTH) {
    errors.newPassword = "passwordTooShort";
  }
  if (raw.confirmPassword !== raw.newPassword) {
    errors.confirmPassword = "passwordsDoNotMatch";
  }

  return {
    valid: Object.keys(errors).length === 0,
    values: raw,
    errors,
  };
}

export interface AddressFormValues {
  label: string;
  fullName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  note: string;
  isDefault: boolean;
}

export type AddressFieldErrorKey = "required";

export interface AddressValidationResult {
  valid: boolean;
  values: AddressFormValues;
  errors: Partial<Record<keyof AddressFormValues, AddressFieldErrorKey>>;
}

export function validateAddressForm(
  raw: AddressFormValues
): AddressValidationResult {
  const values: AddressFormValues = {
    label: raw.label.trim(),
    fullName: raw.fullName.trim(),
    phone: raw.phone.trim(),
    province: raw.province.trim(),
    city: raw.city.trim(),
    address: raw.address.trim(),
    note: raw.note.trim(),
    isDefault: raw.isDefault,
  };
  const errors: AddressValidationResult["errors"] = {};

  if (values.fullName.length === 0) errors.fullName = "required";
  if (values.phone.length === 0) errors.phone = "required";
  if (values.province.length === 0) errors.province = "required";
  if (values.address.length === 0) errors.address = "required";

  return {
    valid: Object.keys(errors).length === 0,
    values,
    errors,
  };
}
