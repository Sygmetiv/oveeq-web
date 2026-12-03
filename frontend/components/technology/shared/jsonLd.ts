import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** BreadcrumbList structured data (no visible breadcrumb: the design has none). */
export function breadcrumbJsonLd(locale: Locale, trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "" }, { name: "Technology Landscape", path: "/partners" }, ...trail];
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: `${SITE_URL}/${locale}${item.path}`,
      })),
    },
  ];
}
