import { env } from "@/config/env";
import { limits } from "@/config/limits";

export interface ProblemDetail {
  status: number;
  code: string;
  title?: string;
  detail?: string;
  retryAfterSeconds?: number;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryAfterSeconds: number | undefined;

  constructor(problem: ProblemDetail) {
    super(problem.detail ?? problem.title ?? problem.code);
    this.name = "ApiError";
    this.status = problem.status;
    this.code = problem.code;
    this.retryAfterSeconds = problem.retryAfterSeconds;
  }
}

/**
 * Returns the backend error `code` for translated error messages (rule F-25).
 */
export function getApiErrorCode(error: unknown): string | undefined {
  return error instanceof ApiError ? error.code : undefined;
}

let refreshInFlight: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  if (refreshInFlight) {
    return refreshInFlight;
  }

  refreshInFlight = (async () => {
    try {
      const response = await fetch(`${env.apiUrl}/api/v1/auth/refresh`, {
        method: "POST",
        credentials: "include",
      });
      return response.ok;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

function parseRetryAfter(headerValue: string | null): number | undefined {
  if (!headerValue) {
    return undefined;
  }
  const seconds = Number(headerValue);
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
}

async function parseProblem(response: Response): Promise<ProblemDetail> {
  const retryAfterSeconds = parseRetryAfter(
    response.headers.get("Retry-After")
  );
  try {
    const body = (await response.json()) as {
      status?: number;
      code?: string;
      title?: string;
      detail?: string;
      error?: { code?: string; message?: string };
    };
    const problem: ProblemDetail = {
      status: body.status ?? response.status,
      code: body.code ?? body.error?.code ?? "UNKNOWN_ERROR",
    };
    if (body.title !== undefined) {
      problem.title = body.title;
    }
    const detail = body.detail ?? body.error?.message;
    if (detail !== undefined) {
      problem.detail = detail;
    }
    if (retryAfterSeconds !== undefined) {
      problem.retryAfterSeconds = retryAfterSeconds;
    }
    return problem;
  } catch {
    const problem: ProblemDetail = {
      status: response.status,
      code: "UNKNOWN_ERROR",
    };
    if (retryAfterSeconds !== undefined) {
      problem.retryAfterSeconds = retryAfterSeconds;
    }
    return problem;
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  skipAuthRefresh?: boolean;
  next?: NextFetchRequestConfig;
}

/**
 * Public catalog and store reads are cached on the server for 60 seconds (Q-7).
 */
export const publicReadOptions: Pick<ApiRequestOptions, "next"> = {
  next: { revalidate: limits.ssrCacheSeconds },
};

/**
 * Single API client talking exclusively to the gateway (/api/v1, rule F-20).
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { body, headers, skipAuthRefresh = false, ...rest } = options;
  const url = `${env.apiUrl}${path}`;

  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const init: RequestInit & { next?: NextFetchRequestConfig } = {
    ...rest,
    credentials: "include",
    headers: requestHeaders,
  };
  if (body !== undefined) {
    init.body = JSON.stringify(body);
  }

  const response = await fetch(url, init);

  if (
    response.status === 401 &&
    !skipAuthRefresh &&
    path !== "/api/v1/auth/refresh" &&
    path !== "/api/v1/auth/login"
  ) {
    const refreshed = await refreshSession();
    if (refreshed) {
      const retryResponse = await fetch(url, init);
      if (retryResponse.ok) {
        if (retryResponse.status === 204) {
          return undefined as T;
        }
        return (await retryResponse.json()) as T;
      }
      throw new ApiError(await parseProblem(retryResponse));
    }
  }

  if (!response.ok) {
    throw new ApiError(await parseProblem(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
