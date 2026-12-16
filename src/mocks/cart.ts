/**
 * Contract-matched sample data for cart-service (rules F-21, Q-6).
 * Used only during local UI review when NEXT_PUBLIC_USE_MOCKS=true in dev.
 */
import type { components } from "@/lib/api/generated/cart-service";

type AddCartItemRequest = components["schemas"]["AddCartItemRequest"];
type V1CartItemResponse = components["schemas"]["V1CartItemResponse"];
type V1CartResponse = components["schemas"]["V1CartResponse"];

interface MockCatalogEntry {
  productId: string;
  productName: string;
  productSlug: string;
  storeName: string;
  unitPrice: number;
  stock: number;
}

const catalogById: Record<string, MockCatalogEntry> = {
  "01937b3c-7d2e-7c3a-9a1f-000000000001": {
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000001",
    productName: "Handwoven Silk Krama",
    productSlug: "handwoven-silk-krama",
    storeName: "Angkor Silk Studio",
    unitPrice: 42.0,
    stock: 12,
  },
  "01937b3c-7d2e-7c3a-9a1f-000000000002": {
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000002",
    productName: "Kampong Chhnang Clay Teapot",
    productSlug: "kampong-chhnang-clay-teapot",
    storeName: "Tonle Ceramics",
    unitPrice: 28.5,
    stock: 8,
  },
  "01937b3c-7d2e-7c3a-9a1f-000000000006": {
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000006",
    productName: "Raw Silk Table Runner",
    productSlug: "raw-silk-table-runner",
    storeName: "Angkor Silk Studio",
    unitPrice: 32.0,
    stock: 0,
  },
};

const usd = (n: number) => ({ amount: n.toFixed(2), currency: "USD" });

let mockLines: Array<{ id: string; productId: string; quantity: number }> = [
  {
    id: "018f0000-0000-7000-8000-000000000301",
    productId: "01937b3c-7d2e-7c3a-9a1f-000000000001",
    quantity: 1,
  },
];

function buildMockCart(): V1CartResponse {
  let subtotalAmount = 0;
  let itemCount = 0;

  const items: V1CartItemResponse[] = mockLines.map((line) => {
    const entry = catalogById[line.productId];
    const unitPrice = entry?.unitPrice ?? 25.0;
    const lineSubtotal = unitPrice * line.quantity;
    subtotalAmount += lineSubtotal;
    itemCount += line.quantity;

    return {
      id: line.id,
      productId: line.productId,
      productName: entry?.productName ?? "Cambodian Craft Product",
      productSlug: entry?.productSlug ?? line.productId,
      storeName: entry?.storeName ?? "Psara Store",
      price: usd(unitPrice),
      quantity: line.quantity,
      subtotal: usd(lineSubtotal),
      stock: entry?.stock ?? 10,
      status: "ACTIVE",
    };
  });

  const deliveryAmount =
    subtotalAmount === 0 || subtotalAmount >= 50 ? 0 : 3.5;

  return {
    id: "018f0000-0000-7000-8000-000000000300",
    userId: "018f0000-0000-7000-8000-000000000100",
    items,
    subtotal: usd(subtotalAmount),
    deliveryFee: usd(deliveryAmount),
    total: usd(subtotalAmount + deliveryAmount),
    itemCount,
  };
}

export function mockGetCart(): V1CartResponse {
  return buildMockCart();
}

export function mockAddCartItem(
  payload: AddCartItemRequest
):
  | { ok: true; data: V1CartResponse }
  | { ok: false; status: number; code: string } {
  const qty = Math.max(payload.quantity ?? 1, 1);
  const entry = catalogById[payload.productId];
  const stock = entry ? entry.stock : 10;

  if (stock <= 0) {
    return { ok: false, status: 409, code: "OUT_OF_STOCK" };
  }

  const existing = mockLines.find(
    (line) => line.productId === payload.productId
  );
  const nextQty = (existing?.quantity ?? 0) + qty;
  if (nextQty > stock) {
    return { ok: false, status: 409, code: "INSUFFICIENT_STOCK" };
  }

  if (existing) {
    existing.quantity = nextQty;
  } else {
    mockLines = [
      ...mockLines,
      {
        id: `018f0000-0000-7000-8000-${String(Date.now()).slice(-12).padStart(12, "0")}`,
        productId: payload.productId,
        quantity: qty,
      },
    ];
  }

  return { ok: true, data: buildMockCart() };
}

export function mockUpdateCartItem(
  itemId: string,
  quantity: number
):
  | { ok: true; data: V1CartResponse }
  | { ok: false; status: number; code: string } {
  const line = mockLines.find((item) => item.id === itemId);
  if (!line) {
    return { ok: false, status: 404, code: "CART_ITEM_NOT_FOUND" };
  }

  const entry = catalogById[line.productId];
  const stock = entry ? entry.stock : 10;
  if (quantity > stock) {
    return { ok: false, status: 409, code: "INSUFFICIENT_STOCK" };
  }

  if (quantity <= 0) {
    mockLines = mockLines.filter((item) => item.id !== itemId);
  } else {
    line.quantity = quantity;
  }

  return { ok: true, data: buildMockCart() };
}

export function mockRemoveCartItem(itemId: string): V1CartResponse {
  mockLines = mockLines.filter((item) => item.id !== itemId);
  return buildMockCart();
}

export function mockClearCart(): V1CartResponse {
  mockLines = [];
  return buildMockCart();
}
