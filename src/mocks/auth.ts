/**
 * Contract-matched sample data for auth-service (rules F-21, Q-6).
 * Used only during local UI review when NEXT_PUBLIC_USE_MOCKS=true in dev.
 */
import type { components } from "@/lib/api/generated/auth-service";

type LoginRequest = components["schemas"]["LoginRequest"];
type RegisterRequest = components["schemas"]["RegisterRequest"];
type RegisterResponse = components["schemas"]["RegisterResponse"];
type VerifyEmailRequest = components["schemas"]["VerifyEmailRequest"];
type AuthSuccessResponse = components["schemas"]["AuthSuccessResponse"];
type ResetPasswordRequest = components["schemas"]["ResetPasswordRequest"];
type MessageResponse = components["schemas"]["MessageResponse"];
type ProfileUpdateRequest = components["schemas"]["ProfileUpdateRequest"];
type ChangePasswordRequest = components["schemas"]["ChangePasswordRequest"];
type AddressResponse = components["schemas"]["AddressResponse"];
type AddressesResponse = components["schemas"]["AddressesResponse"];
type AddressRequest = components["schemas"]["AddressRequest"];
type AddressUpdateRequest = components["schemas"]["AddressUpdateRequest"];
type WishlistResponse = components["schemas"]["WishlistResponse"];
type WishlistItemResponse = components["schemas"]["WishlistItemResponse"];
type AdminUserListResponse = components["schemas"]["AdminUserListResponse"];
type AdminUserStatusRequest = components["schemas"]["AdminUserStatusRequest"];
type UserProfile = components["schemas"]["UserProfile"];
type UserResponse = components["schemas"]["UserResponse"];

const sampleBuyer: UserProfile = {
  id: "018f0000-0000-7000-8000-000000000100",
  name: "Sokha Chan",
  email: "buyer@psara.test",
  role: "BUYER",
  status: "ACTIVE",
  emailVerified: true,
  locale: "en",
};

const sampleAdmin: UserProfile = {
  id: "018f0000-0000-7000-8000-000000000109",
  name: "Psara Admin",
  email: "admin@psara.test",
  role: "ADMIN",
  status: "ACTIVE",
  emailVerified: true,
  locale: "en",
};

export function mockLogin(
  payload: LoginRequest
):
  | { ok: true; data: UserResponse }
  | { ok: false; status: number; code: string } {
  const email = (payload.email ?? "").trim().toLowerCase();
  if (email === "locked@psara.test") {
    return { ok: false, status: 423, code: "ACCOUNT_LOCKED" };
  }
  if (email === "inactive@psara.test") {
    return { ok: false, status: 403, code: "ACCOUNT_INACTIVE" };
  }
  if (payload.expectedRole === "ADMIN") {
    if (email !== "admin@psara.test" || !payload.password) {
      return {
        ok: false,
        status: email === "buyer@psara.test" ? 403 : 401,
        code: email === "buyer@psara.test" ? "FORBIDDEN" : "INVALID_CREDENTIALS",
      };
    }
    return { ok: true, data: { user: sampleAdmin } };
  }
  if (email !== "buyer@psara.test" || !payload.password) {
    return { ok: false, status: 401, code: "INVALID_CREDENTIALS" };
  }
  return { ok: true, data: { user: sampleBuyer } };
}

export function mockCurrentUser(): UserResponse {
  return { user: sampleBuyer };
}

export function mockRegister(
  payload: RegisterRequest
):
  | { ok: true; data: RegisterResponse }
  | { ok: false; status: number; code: string } {
  const email = (payload.email ?? "").trim().toLowerCase();
  if (email === "buyer@psara.test") {
    return { ok: false, status: 409, code: "EMAIL_IN_USE" };
  }
  return {
    ok: true,
    data: {
      message: "Verification code sent",
      email,
    },
  };
}

export function mockVerifyEmail(
  payload: VerifyEmailRequest
):
  | { ok: true; data: AuthSuccessResponse }
  | { ok: false; status: number; code: string } {
  const code = (payload.code ?? "").trim();
  if (code !== "123456") {
    return { ok: false, status: 400, code: "INVALID_CODE" };
  }
  return {
    ok: true,
    data: {
      message: "Email verified",
      user: {
        ...sampleBuyer,
        email: (payload.email ?? sampleBuyer.email ?? "").trim().toLowerCase(),
      },
    },
  };
}

export function mockResetPassword(
  payload: ResetPasswordRequest
):
  | { ok: true; data: MessageResponse }
  | { ok: false; status: number; code: string } {
  const token = (payload.token ?? "").trim();
  if (!token || token === "expired") {
    return { ok: false, status: 400, code: "INVALID_TOKEN" };
  }
  return {
    ok: true,
    data: { message: "Password reset successfully" },
  };
}

let mockUserState: UserProfile = { ...sampleBuyer };

let mockAddressesState: AddressResponse[] = [
  {
    id: "018f0000-0000-7000-8000-000000000201",
    label: "Home",
    fullName: "Sokha Chan",
    phone: "012 345 678",
    province: "Phnom Penh",
    city: "Chamkar Mon",
    address: "Street 310, House 24",
    note: "Call on arrival",
    isDefault: true,
  },
  {
    id: "018f0000-0000-7000-8000-000000000202",
    label: "Office",
    fullName: "Sokha Chan",
    phone: "012 345 678",
    province: "Phnom Penh",
    city: "Daun Penh",
    address: "Preah Norodom Blvd, Floor 3",
    isDefault: false,
  },
];

export function mockUpdateProfile(
  payload: ProfileUpdateRequest
): UserResponse {
  mockUserState = {
    ...mockUserState,
    ...(payload.name !== undefined ? { name: payload.name } : {}),
    ...(payload.phone !== undefined ? { phone: payload.phone } : {}),
    ...(payload.locale !== undefined ? { locale: payload.locale } : {}),
  };
  return { user: mockUserState };
}

export function mockChangePassword(
  payload: ChangePasswordRequest
):
  | { ok: true; data: MessageResponse }
  | { ok: false; status: number; code: string } {
  if (payload.currentPassword === "wrong") {
    return { ok: false, status: 400, code: "WRONG_PASSWORD" };
  }
  return { ok: true, data: { message: "Password changed" } };
}

export function mockListAddresses(): AddressesResponse {
  const sorted = [...mockAddressesState].sort(
    (a, b) => Number(Boolean(b.isDefault)) - Number(Boolean(a.isDefault))
  );
  return { addresses: sorted };
}

export function mockCreateAddress(
  payload: AddressRequest
):
  | { ok: true; data: AddressResponse }
  | { ok: false; status: number; code: string } {
  if (mockAddressesState.length >= 20) {
    return { ok: false, status: 409, code: "ADDRESS_LIMIT" };
  }
  const makeDefault =
    Boolean(payload.isDefault) || mockAddressesState.length === 0;
  if (makeDefault) {
    mockAddressesState = mockAddressesState.map((item) => ({
      ...item,
      isDefault: false,
    }));
  }
  const created: AddressResponse = {
    id: `018f0000-0000-7000-8000-${String(Date.now()).slice(-12).padStart(12, "0")}`,
    ...(payload.label !== undefined ? { label: payload.label } : {}),
    ...(payload.fullName !== undefined ? { fullName: payload.fullName } : {}),
    ...(payload.phone !== undefined ? { phone: payload.phone } : {}),
    ...(payload.province !== undefined ? { province: payload.province } : {}),
    ...(payload.city !== undefined ? { city: payload.city } : {}),
    ...(payload.address !== undefined ? { address: payload.address } : {}),
    ...(payload.note !== undefined ? { note: payload.note } : {}),
    isDefault: makeDefault,
  };
  mockAddressesState = [created, ...mockAddressesState];
  return { ok: true, data: created };
}

export function mockUpdateAddress(
  id: string,
  payload: AddressUpdateRequest
):
  | { ok: true; data: AddressResponse }
  | { ok: false; status: number; code: string } {
  const existing = mockAddressesState.find((item) => item.id === id);
  if (!existing) {
    return { ok: false, status: 404, code: "ADDRESS_NOT_FOUND" };
  }
  if (payload.isDefault) {
    mockAddressesState = mockAddressesState.map((item) => ({
      ...item,
      isDefault: false,
    }));
  }
  const updated: AddressResponse = {
    ...existing,
    ...payload,
  };
  mockAddressesState = mockAddressesState.map((item) =>
    item.id === id ? updated : item
  );
  return { ok: true, data: updated };
}

export function mockDeleteAddress(
  id: string
): { ok: true } | { ok: false; status: number; code: string } {
  const target = mockAddressesState.find((item) => item.id === id);
  if (!target) {
    return { ok: false, status: 404, code: "ADDRESS_NOT_FOUND" };
  }
  mockAddressesState = mockAddressesState.filter((item) => item.id !== id);
  if (target.isDefault && mockAddressesState[0]) {
    mockAddressesState[0] = { ...mockAddressesState[0], isDefault: true };
  }
  return { ok: true };
}

export function mockSetDefaultAddress(
  id: string
):
  | { ok: true; data: AddressResponse }
  | { ok: false; status: number; code: string } {
  const target = mockAddressesState.find((item) => item.id === id);
  if (!target) {
    return { ok: false, status: 404, code: "ADDRESS_NOT_FOUND" };
  }
  mockAddressesState = mockAddressesState.map((item) => ({
    ...item,
    isDefault: item.id === id,
  }));
  return { ok: true, data: { ...target, isDefault: true } };
}

let mockWishlistItems: WishlistItemResponse[] = [
  {
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000001",
    addedAt: "2026-12-16T08:00:00Z",
  },
  {
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000002",
    addedAt: "2026-12-16T07:30:00Z",
  },
];

export function mockListWishlist(): WishlistResponse {
  return { items: [...mockWishlistItems] };
}

export function mockRemoveWishlist(productId: string): void {
  mockWishlistItems = mockWishlistItems.filter(
    (item) => item.productId !== productId
  );
}

export function mockMergeWishlist(productIds: readonly string[]): number {
  let merged = 0;
  for (const productId of productIds) {
    if (!mockWishlistItems.some((item) => item.productId === productId)) {
      mockWishlistItems = [
        { productId, addedAt: new Date().toISOString() },
        ...mockWishlistItems,
      ];
      merged += 1;
    }
  }
  return merged;
}

let mockAdminUsersState: UserProfile[] = [
  sampleBuyer,
  {
    id: "018f0000-0000-7000-8000-000000000101",
    name: "Dara Kem",
    email: "seller@psara.test",
    role: "SELLER",
    status: "ACTIVE",
    emailVerified: true,
    locale: "km",
  },
  {
    id: "018f0000-0000-7000-8000-000000000102",
    name: "Bopha Meas",
    email: "bopha@psara.test",
    role: "BUYER",
    status: "SUSPENDED",
    emailVerified: true,
    locale: "en",
  },
];

export interface MockAdminUsersQuery {
  search?: string | undefined;
  role?: string | undefined;
  status?: string | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}

export function mockListAdminUsers(
  query: MockAdminUsersQuery = {}
): AdminUserListResponse {
  const search = (query.search ?? "").trim().toLowerCase();
  let items = [...mockAdminUsersState];

  if (search) {
    items = items.filter(
      (user) =>
        (user.name ?? "").toLowerCase().includes(search) ||
        (user.email ?? "").toLowerCase().includes(search)
    );
  }
  if (query.role) {
    items = items.filter((user) => user.role === query.role);
  }
  if (query.status) {
    items = items.filter((user) => user.status === query.status);
  }

  const limit = Math.min(Math.max(query.limit ?? 20, 1), 100);
  const page = Math.max(query.page ?? 1, 1);
  const start = (page - 1) * limit;
  const paged = items.slice(start, start + limit);
  const totalPages = Math.max(1, Math.ceil(items.length / limit));

  return {
    users: paged,
    total: items.length,
    page,
    limit,
    totalPages,
  };
}

export function mockUpdateAdminUserStatus(
  userId: string,
  payload: AdminUserStatusRequest
): { ok: true } | { ok: false; status: number; code: string } {
  const target = mockAdminUsersState.find((user) => user.id === userId);
  if (!target) {
    return { ok: false, status: 404, code: "USER_NOT_FOUND" };
  }
  mockAdminUsersState = mockAdminUsersState.map((user) =>
    user.id === userId ? { ...user, status: payload.status } : user
  );
  return { ok: true };
}
