import { env } from "@/config/env";

/**
 * Turns a backend image value into an absolute URL. Relative paths are served
 * by the gateway (same origin as NEXT_PUBLIC_API_URL).
 */
export function resolveImageUrl(value: string | null | undefined): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return null;
  }
  return trimmed.startsWith("/") ? `${env.apiUrl}${trimmed}` : trimmed;
}
