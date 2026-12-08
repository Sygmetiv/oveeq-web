import type { CategorySlug } from "./types";

/** Contact link for a quote or expert request; the topic pre-fills the enquiry form. */
export function quoteHref(locale: string, topic: string): string {
  return `/${locale}/contact?topic=${encodeURIComponent(topic)}`;
}
export function categoryPath(category: CategorySlug): string {
  return `/technology/${category}`;
}
export function vendorPath(vendor: { category: CategorySlug; slug: string }): string {
  return `/technology/${vendor.category}/${vendor.slug}`;
}

export function pillarPath(pillar: string): string {
  return `/services/${pillar}`;
}
export function servicePath(service: { pillarSlug: string; slug: string }): string {
  return `/services/${service.pillarSlug}/${service.slug}`;
}
