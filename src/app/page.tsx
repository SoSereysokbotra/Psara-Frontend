import { site } from "@/config/site";
import { getMessages } from "@/lib/i18n";

export default function HomePage() {
  const messages = getMessages(site.defaultLocale);

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-4 px-6 py-12">
      <h1 className="text-2xl font-semibold text-foreground">
        {messages.common.brandName}
      </h1>
      <p className="text-base text-foreground-muted">
        {messages.common.tagline}
      </p>
    </main>
  );
}
