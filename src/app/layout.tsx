import type { Metadata } from "next";
import { Inter, Noto_Sans_Khmer } from "next/font/google";
import { site } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import "@/styles/tokens.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKhmer = Noto_Sans_Khmer({
  subsets: ["khmer"],
  variable: "--font-noto-sans-khmer",
  display: "swap",
});

const messages = getMessages(site.defaultLocale);

export const metadata: Metadata = {
  title: messages.common.brandName,
  description: messages.common.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={site.defaultLocale}
      className={`${inter.variable} ${notoSansKhmer.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
