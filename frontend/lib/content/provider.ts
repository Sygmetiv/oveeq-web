import type { Locale } from "@/lib/i18n";
import type { Category, CategorySlug, PillarSlug, Service, ServicePillar, Vendor, VendorSummary } from "./types";

/**
 * The one interface pages, templates, the header menu and the sitemap use to read content.
 * Implementations: static.ts (files in content/, active) and strapi.ts (stub, not active).
 * Pick with CONTENT_SOURCE=static|strapi in lib/content/index.ts.
 */
export interface ContentProvider {
  getCategories(locale: Locale): Promise<Category[]>;
  getCategory(slug: CategorySlug, locale: Locale): Promise<Category | undefined>;
  /** Light list for menus, grids, the sitemap and the pager, ordered by `order` */
  getVendors(category: CategorySlug, locale: Locale): Promise<VendorSummary[]>;
  getVendor(category: CategorySlug, slug: string, locale: Locale): Promise<Vendor | undefined>;
  /** Every {category, slug} pair, for generateStaticParams and the sitemap */
  getAllVendorParams(locale: Locale): Promise<{ category: CategorySlug; slug: string }[]>;

  /** The three Services pillars, ordered by `order` */
  getPillars(locale: Locale): Promise<ServicePillar[]>;
  getPillar(slug: string, locale: Locale): Promise<ServicePillar | undefined>;
  /** The services of one pillar, ordered by `order` */
  getServices(pillar: PillarSlug, locale: Locale): Promise<Service[]>;
  getService(pillar: string, slug: string, locale: Locale): Promise<Service | undefined>;
  /** Every {pillar, slug} pair (17), for generateStaticParams and the sitemap */
  getAllServiceParams(locale: Locale): Promise<{ pillar: PillarSlug; slug: string }[]>;
}
