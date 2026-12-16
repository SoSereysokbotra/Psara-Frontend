import { cookies } from "next/headers";
import { site, type Locale } from "@/config/site";
import { normalizeLocale } from "@/lib/i18n";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(site.localeCookieName)?.value;
  return normalizeLocale(raw);
}
