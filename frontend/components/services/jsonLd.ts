import type { Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** BreadcrumbList for Services pillar and service pages (Home > Services > Pillar > Service). */
export function servicesBreadcrumbJsonLd(locale: Locale, trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "" }, { name: "Services", path: "/services" }, ...trail];
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${SITE_URL}/${locale}${item.path}` })),
    },
  ];
}
