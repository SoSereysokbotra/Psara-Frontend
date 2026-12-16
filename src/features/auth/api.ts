import { env } from "@/config/env";
import { ApiError, apiRequest } from "@/lib/api/client";
import type { components } from "@/lib/api/generated/auth-service";
import {
  mockChangePassword,
  mockCreateAddress,
  mockCurrentUser,
  mockDeleteAddress,
  mockListAddresses,
  mockListAdminUsers,
  mockListWishlist,
  mockLogin,
  mockMergeWishlist,
  mockRegister,
  mockRemoveWishlist,
  mockResetPassword,
  mockSetDefaultAddress,
  mockUpdateAddress,
  mockUpdateAdminUserStatus,
  mockUpdateProfile,
  mockVerifyEmail,
} from "@/mocks/auth";

export type LoginRequest = components["schemas"]["LoginRequest"];
export type RegisterRequest = components["schemas"]["RegisterRequest"];
export type RegisterResponse = components["schemas"]["RegisterResponse"];
export type VerifyEmailRequest = components["schemas"]["VerifyEmailRequest"];
export type AuthSuccessResponse = components["schemas"]["AuthSuccessResponse"];
export type ResendCodeRequest = components["schemas"]["ResendCodeRequest"];
export type MessageResponse = components["schemas"]["MessageResponse"];
export type ProfileUpdateRequest = components["schemas"]["ProfileUpdateRequest"];
export type ChangePasswordRequest =
  components["schemas"]["ChangePasswordRequest"];
export type AddressResponse = components["schemas"]["AddressResponse"];
export type AddressesResponse = components["schemas"]["AddressesResponse"];
export type AddressRequest = components["schemas"]["AddressRequest"];
export type AddressUpdateRequest = components["schemas"]["AddressUpdateRequest"];
export type WishlistItem = components["schemas"]["WishlistItemResponse"];
export type WishlistResponse = components["schemas"]["WishlistResponse"];
export type AdminUserListResponse =
  components["schemas"]["AdminUserListResponse"];
export type AdminUserStatusRequest =
  components["schemas"]["AdminUserStatusRequest"];
export type ForgotPasswordRequest =
  components["schemas"]["ForgotPasswordRequest"];
export type ResetPasswordRequest =
  components["schemas"]["ResetPasswordRequest"];
export type UserProfile = components["schemas"]["UserProfile"];
export type UserResponse = components["schemas"]["UserResponse"];

export async function login(payload: LoginRequest): Promise<UserResponse> {
  if (env.useMocks) {
    const result = mockLogin(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }

  return apiRequest<UserResponse>("/api/v1/auth/login", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export async function logout(): Promise<void> {
  if (env.useMocks) {
    return;
  }
  await apiRequest<unknown>("/api/v1/auth/logout", {
    method: "POST",
    skipAuthRefresh: true,
  });
}

export async function getCurrentUser(): Promise<UserResponse> {
  if (env.useMocks) {
    return mockCurrentUser();
  }
  return apiRequest<UserResponse>("/api/v1/auth/me", {
    cache: "no-store",
  });
}

export async function registerBuyer(
  payload: RegisterRequest
): Promise<RegisterResponse> {
  if (env.useMocks) {
    const result = mockRegister(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }

  return apiRequest<RegisterResponse>("/api/v1/auth/register", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export async function verifyEmail(
  payload: VerifyEmailRequest
): Promise<AuthSuccessResponse> {
  if (env.useMocks) {
    const result = mockVerifyEmail(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }

  return apiRequest<AuthSuccessResponse>("/api/v1/auth/verify-email", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export async function resendVerificationCode(
  payload: ResendCodeRequest
): Promise<void> {
  if (env.useMocks) {
    return;
  }

  await apiRequest<unknown>("/api/v1/auth/resend-code", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export async function forgotPassword(
  payload: ForgotPasswordRequest
): Promise<MessageResponse> {
  if (env.useMocks) {
    return { message: "Reset link sent if account exists" };
  }

  return apiRequest<MessageResponse>("/api/v1/auth/forgot-password", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export async function resetPassword(
  payload: ResetPasswordRequest
): Promise<MessageResponse> {
  if (env.useMocks) {
    const result = mockResetPassword(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }

  return apiRequest<MessageResponse>("/api/v1/auth/reset-password", {
    method: "POST",
    body: payload,
    skipAuthRefresh: true,
  });
}

export function getOAuthUrl(
  provider: "google" | "telegram",
  returnUrl: string
): string {
  const params = new URLSearchParams({ returnUrl });
  return `${env.apiUrl}/api/v1/auth/${provider}?${params.toString()}`;
}

export async function updateProfile(
  payload: ProfileUpdateRequest
): Promise<UserResponse> {
  if (env.useMocks) {
    return mockUpdateProfile(payload);
  }
  return apiRequest<UserResponse>("/api/v1/auth/me", {
    method: "PATCH",
    body: payload,
  });
}

export async function changePassword(
  payload: ChangePasswordRequest
): Promise<MessageResponse> {
  if (env.useMocks) {
    const result = mockChangePassword(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<MessageResponse>("/api/v1/auth/change-password", {
    method: "PATCH",
    body: payload,
  });
}

export async function listAddresses(): Promise<AddressesResponse> {
  if (env.useMocks) {
    return mockListAddresses();
  }
  return apiRequest<AddressesResponse>("/api/v1/addresses", {
    cache: "no-store",
  });
}

export async function createAddress(
  payload: AddressRequest
): Promise<AddressResponse> {
  if (env.useMocks) {
    const result = mockCreateAddress(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<AddressResponse>("/api/v1/addresses", {
    method: "POST",
    body: payload,
  });
}

export async function updateAddress(
  id: string,
  payload: AddressUpdateRequest
): Promise<AddressResponse> {
  if (env.useMocks) {
    const result = mockUpdateAddress(id, payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<AddressResponse>(
    `/api/v1/addresses/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload,
    }
  );
}

export async function deleteAddress(id: string): Promise<void> {
  if (env.useMocks) {
    const result = mockDeleteAddress(id);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return;
  }
  await apiRequest<unknown>(`/api/v1/addresses/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function setDefaultAddress(
  id: string
): Promise<AddressResponse> {
  if (env.useMocks) {
    const result = mockSetDefaultAddress(id);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<AddressResponse>(
    `/api/v1/addresses/${encodeURIComponent(id)}/default`,
    { method: "POST" }
  );
}

export async function listWishlist(): Promise<WishlistResponse> {
  if (env.useMocks) {
    return mockListWishlist();
  }
  return apiRequest<WishlistResponse>("/api/v1/wishlist", {
    cache: "no-store",
  });
}

export async function addToWishlist(productId: string): Promise<void> {
  if (env.useMocks) {
    mockMergeWishlist([productId]);
    return;
  }
  await apiRequest<unknown>("/api/v1/wishlist", {
    method: "POST",
    body: { productId },
  });
}

export async function removeFromWishlist(productId: string): Promise<void> {
  if (env.useMocks) {
    mockRemoveWishlist(productId);
    return;
  }
  await apiRequest<unknown>(
    `/api/v1/wishlist/${encodeURIComponent(productId)}`,
    { method: "DELETE" }
  );
}

export async function mergeWishlist(productIds: string[]): Promise<void> {
  if (productIds.length === 0) return;
  if (env.useMocks) {
    mockMergeWishlist(productIds);
    return;
  }
  await apiRequest<unknown>("/api/v1/wishlist/merge", {
    method: "POST",
    body: { productIds },
  });
}

export interface AdminUsersQuery {
  search?: string | undefined;
  role?: "BUYER" | "SELLER" | "ADMIN" | undefined;
  status?: "ACTIVE" | "SUSPENDED" | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}

export async function listAdminUsers(
  query: AdminUsersQuery = {}
): Promise<AdminUserListResponse> {
  if (env.useMocks) {
    return mockListAdminUsers(query);
  }
  const params = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.role) params.set("role", query.role);
  if (query.status) params.set("status", query.status);
  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  const qs = params.toString();
  return apiRequest<AdminUserListResponse>(
    qs ? `/api/v1/admin/users?${qs}` : "/api/v1/admin/users",
    { cache: "no-store" }
  );
}

export async function updateAdminUserStatus(
  userId: string,
  payload: AdminUserStatusRequest
): Promise<void> {
  if (env.useMocks) {
    const result = mockUpdateAdminUserStatus(userId, payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return;
  }
  await apiRequest<unknown>(
    `/api/v1/admin/users/${encodeURIComponent(userId)}/status`,
    {
      method: "PATCH",
      body: payload,
    }
  );
}
