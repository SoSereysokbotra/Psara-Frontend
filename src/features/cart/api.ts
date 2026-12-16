import { env } from "@/config/env";
import { ApiError, apiRequest } from "@/lib/api/client";
import type { components } from "@/lib/api/generated/cart-service";
import {
  mockAddCartItem,
  mockClearCart,
  mockGetCart,
  mockRemoveCartItem,
  mockUpdateCartItem,
} from "@/mocks/cart";

export type Cart = components["schemas"]["V1CartResponse"];
export type CartItem = components["schemas"]["V1CartItemResponse"];
export type AddCartItemRequest = components["schemas"]["AddCartItemRequest"];

export async function getCart(): Promise<Cart> {
  if (env.useMocks) {
    return mockGetCart();
  }
  return apiRequest<Cart>("/api/v1/cart", { cache: "no-store" });
}

export async function addCartItem(payload: AddCartItemRequest): Promise<Cart> {
  if (env.useMocks) {
    const result = mockAddCartItem(payload);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<Cart>("/api/v1/cart/items", {
    method: "POST",
    body: payload,
  });
}

export async function updateCartItem(
  itemId: string,
  quantity: number
): Promise<Cart> {
  if (env.useMocks) {
    const result = mockUpdateCartItem(itemId, quantity);
    if (!result.ok) {
      throw new ApiError({ status: result.status, code: result.code });
    }
    return result.data;
  }
  return apiRequest<Cart>(`/api/v1/cart/items/${encodeURIComponent(itemId)}`, {
    method: "PATCH",
    body: { quantity },
  });
}

export async function removeCartItem(itemId: string): Promise<Cart> {
  if (env.useMocks) {
    return mockRemoveCartItem(itemId);
  }
  return apiRequest<Cart>(`/api/v1/cart/items/${encodeURIComponent(itemId)}`, {
    method: "DELETE",
  });
}

export async function clearCart(): Promise<Cart> {
  if (env.useMocks) {
    return mockClearCart();
  }
  return apiRequest<Cart>("/api/v1/cart/clear", {
    method: "DELETE",
  });
}
