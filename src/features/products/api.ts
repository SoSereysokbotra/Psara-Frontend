import { env } from "@/config/env";
import { ApiError, apiRequest, publicReadOptions } from "@/lib/api/client";
import type { components } from "@/lib/api/generated/catalog-service";
import {
  mockCategories,
  mockListProducts,
  mockProductDetail,
} from "@/mocks/catalog";

export type ProductSummary = components["schemas"]["V1ProductResponse"];
export type ProductDetail = components["schemas"]["V1ProductDetailResponse"];
export type ProductPage = components["schemas"]["PageResponseV1ProductResponse"];
export type Category = components["schemas"]["CategoryResponse"];
export type CategoryList = components["schemas"]["CategoryListResponse"];
export type Subcategory = components["schemas"]["SubcategoryResponse"];

/**
 * Query parameters accepted by GET /api/v1/products (contracts/openapi/catalog-service.yaml).
 */
export interface ProductListParams {
  search?: string | undefined;
  category?: string | undefined;
  subcategory?: string | undefined;
  storeId?: string | undefined;
  location?: string | undefined;
  collection?: string | undefined;
  priceMin?: number | undefined;
  priceMax?: number | undefined;
  sort?: string | undefined;
  page?: number | undefined;
  limit?: number | undefined;
}

const QUERY_KEYS = [
  "search",
  "category",
  "subcategory",
  "storeId",
  "location",
  "collection",
  "priceMin",
  "priceMax",
  "sort",
  "page",
  "limit",
] as const;

export async function listCategories(): Promise<CategoryList> {
  if (env.useMocks) {
    return mockCategories();
  }
  return apiRequest<CategoryList>("/api/v1/categories", publicReadOptions);
}

export async function listProducts(
  query: ProductListParams = {}
): Promise<ProductPage> {
  if (env.useMocks) {
    return mockListProducts(query);
  }

  const params = new URLSearchParams();
  for (const key of QUERY_KEYS) {
    const value = query[key];
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  }
  const queryString = params.toString();
  const path = queryString ? `/api/v1/products?${queryString}` : "/api/v1/products";
  return apiRequest<ProductPage>(path, publicReadOptions);
}

export async function getProductDetail(
  idOrSlug: string
): Promise<ProductDetail> {
  if (env.useMocks) {
    const detail = mockProductDetail(idOrSlug);
    if (!detail) {
      throw new ApiError({ status: 404, code: "PRODUCT_NOT_FOUND" });
    }
    return detail;
  }
  return apiRequest<ProductDetail>(
    `/api/v1/products/${encodeURIComponent(idOrSlug)}`,
    publicReadOptions
  );
}
