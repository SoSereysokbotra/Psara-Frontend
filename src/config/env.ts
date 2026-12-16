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
} as const;

export function assertEnv(): void {
  void env.apiUrl;
  void env.siteUrl;
}
