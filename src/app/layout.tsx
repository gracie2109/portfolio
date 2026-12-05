import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import I18nProvider from "@/i18n/I18nProvider";
import "./globals.css";

// App.css already defines --font-main/--font-display/--font-mono as CSS
// variables (with these families as their literal fallback names) — bind
// each font to that same variable name instead of forcing a className
// font-family, so the existing per-element var(--font-*) usage picks up
// the self-hosted font automatically.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-main",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
const SITE_TITLE = "Trịnh Phương Thảo (Gracie) | Frontend Developer";
const SITE_DESCRIPTION =
  "Portfolio của Trịnh Phương Thảo (Gracie) — Frontend Developer. Khám phá dự án, kỹ năng và kinh nghiệm phát triển web sáng tạo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Trịnh Phương Thảo Portfolio",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before
          React hydrates. This only silences mismatches on <body> itself. */}
      <body suppressHydrationWarning>
        <I18nProvider>{children}</I18nProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
