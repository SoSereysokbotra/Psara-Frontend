import { limits } from "@/config/limits";

export type StoreSearchParams = Record<
  string,
  string | string[] | undefined
>;

export interface StoreListQuery {
  page: number;
  limit: number;
}

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function parsePage(value: string): number {
  const page = Number.parseInt(value, 10);
  return Number.isFinite(page) && page >= 1 ? page : 1;
}

/**
 * Reads the store directory URL search params into validated pagination
 * values. Bad pages are ignored and fall back to page 1 (F-21).
 */
export function parseStoreListQuery(
  raw: StoreSearchParams
): StoreListQuery {
  return {
    page: parsePage(first(raw.page)),
    limit: limits.storesPerPage,
  };
}
