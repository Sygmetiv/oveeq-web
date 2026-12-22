import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import { breadcrumbJsonLd } from "@/components/technology/shared/jsonLd";
import { content } from "@/lib/content";
import type { CategorySlug } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { categoryPath, getCategory, vendorPath } from "@/lib/technology";
import CategoryTemplate from "./CategoryTemplate";
import VendorTemplate from "./VendorTemplate";

/** Category page body, shared by the three category routes. */
export async function CategoryRoute({ locale, slug }: { locale: Locale; slug: CategorySlug }) {
  const category = getCategory(slug);
  const vendors = await content.getVendors(slug, locale);
  return (
    <PageShell page="technology" active="technology" locale={locale} jsonLd={breadcrumbJsonLd(locale, [{ name: category.name, path: categoryPath(slug) }])}>
      <CategoryTemplate locale={locale} category={category} vendors={vendors} />
    </PageShell>
  );
}

/** Vendor page body, shared by the three vendor routes. */
export async function VendorRoute({ locale, category: slug, vendor: vendorSlug }: { locale: Locale; category: CategorySlug; vendor: string }) {
  const vendor = await content.getVendor(slug, vendorSlug, locale);
  if (!vendor) notFound();
  const category = getCategory(slug);
  const [others, pillars] = await Promise.all([content.getVendors(slug, locale), content.getPillars(locale)]);
  const services = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  return (
    <PageShell
      page="technology"
      active="technology"
      locale={locale}
      jsonLd={breadcrumbJsonLd(locale, [{ name: category.name, path: categoryPath(slug) }, { name: vendor.name, path: vendorPath(vendor) }])}
    >
      <VendorTemplate locale={locale} vendor={vendor} category={category} services={services} others={others} />
    </PageShell>
  );
}
