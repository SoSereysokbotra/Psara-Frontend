import { assertEnv } from "@/config/env";

export function register(): void {
  assertEnv();
}
