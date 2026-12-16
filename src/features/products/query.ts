import { limits } from "@/config/limits";
import { routes } from "@/config/routes";

export const PRODUCT_SORTS = [
  "newest",
  "price-low",
  "price-high",
  "rating",
  "popular",
] as const;

export type ProductSort = (typeof PRODUCT_SORTS)[number];

export interface ProductListFilters {
  search: string;
  category: string;
  subcategory: string;
  storeId: string;
  location: string;
  collection: string;
  priceMin: number | undefined;
  priceMax: number | undefined;
  sort: ProductSort;
  page: number;
  limit: number;
}

export type ProductSearchParams = Record<
  string,
  string | string[] | undefined
>;

const maxSearchLength = 100;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function parseAmount(value: string): number | undefined {
  if (value.length === 0) {
    return undefined;
  }
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : undefined;
}

function parsePage(value: string): number {
  const page = Number.parseInt(value, 10);
  return Number.isFinite(page) && page >= 1 ? page : 1;
}

export function isProductSort(value: string): value is ProductSort {
  return (PRODUCT_SORTS as readonly string[]).includes(value);
}

/**
 * Reads the listing URL search params into validated filter values. Unknown
 * sort values fall back to `newest`, bad prices/pages are ignored (F-21).
 */
export function parseProductListFilters(
  raw: ProductSearchParams
): ProductListFilters {
  const sortValue = first(raw.sort);
  const sort: ProductSort = isProductSort(sortValue) ? sortValue : "newest";

  return {
    search: first(raw.search).slice(0, maxSearchLength),
    category: first(raw.category),
    subcategory: first(raw.subcategory),
    storeId: first(raw.storeId),
    location: first(raw.location),
    collection: first(raw.collection),
    priceMin: parseAmount(first(raw.priceMin)),
    priceMax: parseAmount(first(raw.priceMax)),
    sort,
    page: parsePage(first(raw.page)),
    limit: limits.productsPerPage,
  };
}

export function hasActiveProductQuery(filters: ProductListFilters): boolean {
  return (
    filters.search.length > 0 ||
    filters.category.length > 0 ||
    filters.subcategory.length > 0 ||
    filters.storeId.length > 0 ||
    filters.location.length > 0 ||
    filters.collection.length > 0 ||
    filters.priceMin !== undefined ||
    filters.priceMax !== undefined ||
    filters.sort !== "newest"
  );
}

export interface ProductQueryInput {
  search: string;
  category: string;
  subcategory?: string | undefined;
  storeId?: string | undefined;
  location?: string | undefined;
  collection?: string | undefined;
  priceMin?: number | undefined;
  priceMax?: number | undefined;
  sort: ProductSort;
}

/**
 * Builds the /products query string from filter values, omitting defaults.
 */
export function productQueryString(input: ProductQueryInput): string {
  const params = new URLSearchParams();
  if (input.search.length > 0) {
    params.set("search", input.search);
  }
  if (input.category.length > 0) {
    params.set("category", input.category);
    if (input.subcategory) {
      params.set("subcategory", input.subcategory);
    }
  }
  if (input.priceMin !== undefined) {
    params.set("priceMin", String(input.priceMin));
  }
  if (input.priceMax !== undefined) {
    params.set("priceMax", String(input.priceMax));
  }
  if (input.sort !== "newest") {
    params.set("sort", input.sort);
  }
  if (input.storeId) {
    params.set("storeId", input.storeId);
  }
  if (input.location) {
    params.set("location", input.location);
  }
  if (input.collection) {
    params.set("collection", input.collection);
  }
  return params.toString();
}

export function productListHref(
  input: ProductQueryInput,
  page = 1
): string {
  const params = new URLSearchParams(productQueryString(input));
  if (page > 1) {
    params.set("page", String(page));
  }
  const queryString = params.toString();
  return queryString ? `${routes.products}?${queryString}` : routes.products;
}
