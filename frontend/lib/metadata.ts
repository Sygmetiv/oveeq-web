import type { Metadata } from "next";
import { defaultLocale, locales, type Locale, type PageKey } from "@/lib/i18n";
import { PAGE_PATHS, PAGE_SEO } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Per-page metadata with the same strings as the original <head> tags. */
export function generatePageMetadata(page: PageKey, locale: Locale): Metadata {
  const seo = PAGE_SEO[page];
  return buildMetadata({ ...seo, path: PAGE_PATHS[page], locale });
}

/** Metadata for data-driven pages (e.g. technology categories and vendors). */
export function buildMetadata({
  title,
  description,
  ogTitle = title,
  ogDescription = description,
  path,
  locale,
}: {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Path after the locale, e.g. "/about" ("" for home) */
  path: string;
  locale: Locale;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    title,
    description,
    // /ar mirrors the English copy until it is translated: keep it out of the index.
    robots: locale === defaultLocale ? { index: true, follow: true } : { index: false, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${defaultLocale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: ogTitle,
      description: ogDescription,
      url,
      images: [`${SITE_URL}/assets/logos/logo-rgb.png`],
      locale: "en_SA",
    },
    twitter: { card: "summary_large_image" },
    other: { "geo.region": "SA-01", "geo.placename": "Riyadh" },
  };
}
