import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { isLocale, isRTL, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: [
      { url: "/assets/favicon/favicon.ico", sizes: "any" },
      { url: "/assets/favicon/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/assets/favicon/favicon-16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/assets/favicon/favicon-180.png",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// The only root layout (the reference app renders <html> twice; we don't).
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  // The two weights used above the fold
  for (const w of ["Regular", "Heavy"]) preload(`/assets/fonts/Codec-Pro-${w}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={locale} dir={isRTL(locale) ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
