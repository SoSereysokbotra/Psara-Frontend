/**
 * Single home for environment variables (rule F-2).
 * Never uses hidden defaults; fails loudly when a required setting is missing.
 */
function requireSetting(name: string, value: string | undefined): string {
  if (!value || value.trim().length === 0) {
    throw new Error(
      `Missing required environment variable "${name}". Copy .env.example to .env.local and set ${name}.`
    );
  }
  return value.trim();
}

export const env = {
  get apiUrl(): string {
    return requireSetting(
      "NEXT_PUBLIC_API_URL",
      process.env.NEXT_PUBLIC_API_URL
    );
  },
  get siteUrl(): string {
    return requireSetting(
      "NEXT_PUBLIC_SITE_URL",
      process.env.NEXT_PUBLIC_SITE_URL
    );
  },
  get isDevelopment(): boolean {
    return process.env.NODE_ENV === "development";
  },
  /**
   * Contract-matched sample data from src/mocks/ is only allowed during local
   * design review (rule F-21). It is always off in production builds.
   */
  get useMocks(): boolean {
    return (
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_USE_MOCKS === "true"
    );
  },
} as const;

export function assertEnv(): void {
  void env.apiUrl;
  void env.siteUrl;
}
