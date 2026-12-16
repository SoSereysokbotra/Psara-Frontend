import { env } from "@/config/env";
import { ApiError, apiRequest, publicReadOptions } from "@/lib/api/client";
import type { components } from "@/lib/api/generated/store-service";
import {
  mockMyStoreCategories,
  mockMyStores,
  mockSellerList,
  mockStoreCategories,
  mockStoreCollections,
  mockStoreDetail,
  mockStoreList,
} from "@/mocks/stores";

export type SellerSummary = components["schemas"]["SellerResponse"];
export type SellerList = components["schemas"]["SellerListResponse"];
export type StoreSummary = components["schemas"]["PublicStoreResponse"];
export type StorePage = components["schemas"]["PageResponsePublicStoreResponse"];
export type StoreCategory = components["schemas"]["PublicStoreCategoryResponse"];
export type StoreCategoryList = components["schemas"]["PublicStoreCategories"];
export type StoreCollection =
  components["schemas"]["StoreCollectionResponseV1CollectionProductResponse"];
export type StoreCollectionList = components["schemas"]["V1StoreCollections"];
export type OwnerStore = components["schemas"]["OwnerStoreResponse"];
export type OwnerStoreCategories =
  components["schemas"]["OwnerStoreCategories"];

/**
 * Query parameters accepted by GET /api/v1/sellers/stores (contracts/openapi/store-service.yaml).
 */
export interface StoreListParams {
  page?: number | undefined;
  limit?: number | undefined;
}

export async function listSellers(): Promise<SellerList> {
  if (env.useMocks) {
    return mockSellerList();
  }
  return apiRequest<SellerList>("/api/v1/sellers", publicReadOptions);
}

export async function listStores(
  query: StoreListParams = {}
): Promise<StorePage> {
  if (env.useMocks) {
    return mockStoreList(query);
  }

  const params = new URLSearchParams();
  if (query.page !== undefined) {
    params.set("page", String(query.page));
  }
  if (query.limit !== undefined) {
    params.set("limit", String(query.limit));
  }
  const queryString = params.toString();
  const path = queryString
    ? `/api/v1/sellers/stores?${queryString}`
    : "/api/v1/sellers/stores";
  return apiRequest<StorePage>(path, publicReadOptions);
}

export async function getStoreDetail(idOrSlug: string): Promise<StoreSummary> {
  if (env.useMocks) {
    const store = mockStoreDetail(idOrSlug);
    if (!store) {
      throw new ApiError({ status: 404, code: "STORE_NOT_FOUND" });
    }
    return store;
  }
  return apiRequest<StoreSummary>(
    `/api/v1/sellers/stores/${encodeURIComponent(idOrSlug)}`,
    publicReadOptions
  );
}

export async function listStoreCategories(
  idOrSlug: string
): Promise<StoreCategoryList> {
  if (env.useMocks) {
    return mockStoreCategories(idOrSlug);
  }
  return apiRequest<StoreCategoryList>(
    `/api/v1/store-categories/stores/${encodeURIComponent(idOrSlug)}`,
    publicReadOptions
  );
}

export async function listStoreCollections(
  idOrSlug: string
): Promise<StoreCollectionList> {
  if (env.useMocks) {
    return mockStoreCollections(idOrSlug);
  }
  return apiRequest<StoreCollectionList>(
    `/api/v1/store-collections/stores/${encodeURIComponent(idOrSlug)}`,
    publicReadOptions
  );
}

export async function listMyStores(): Promise<OwnerStore[]> {
  if (env.useMocks) {
    return mockMyStores();
  }
  return apiRequest<OwnerStore[]>("/api/v1/sellers/my-stores", {
    cache: "no-store",
  });
}

export async function listMyStoreCategories(
  storeId: string
): Promise<OwnerStoreCategories> {
  if (env.useMocks) {
    return mockMyStoreCategories(storeId);
  }
  return apiRequest<OwnerStoreCategories>(
    `/api/v1/store-categories/my-stores/${encodeURIComponent(storeId)}`,
    { cache: "no-store" }
  );
}
