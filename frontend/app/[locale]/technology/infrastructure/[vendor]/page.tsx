import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import VendorTemplate from "@/components/technology/infrastructure/VendorTemplate";
import { breadcrumbJsonLd } from "@/components/technology/shared/jsonLd";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { categoryPath, getCategory, getVendor, isThemed, vendorPath, vendorsInCategory } from "@/lib/technology";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/technology-vendor-detail.css";
import "@/styles/pages/technology-infrastructure.css";

const category = getCategory("infrastructure");
type Props = { params: Promise<{ locale: string; vendor: string }> };

// Only this category's 10 vendors exist; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => vendorsInCategory(category.slug).map((v) => ({ locale, vendor: v.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, vendor: slug } = await params;
  const vendor = getVendor(category.slug, slug);
  if (!vendor) return {};
  return buildMetadata({
    title: `${vendor.name} | ${category.name} | OVEEQ Saudi Arabia`,
    description: vendor.intro,
    path: vendorPath(vendor),
    locale: locale as Locale,
  });
}

export default async function Page({ params }: Props) {
  const { locale: l, vendor: slug } = await params;
  const locale = l as Locale;
  const vendor = getVendor(category.slug, slug);
  if (!vendor || !isThemed(vendor)) notFound();
  return (
    <PageShell
      page="technology"
      locale={locale}
      jsonLd={breadcrumbJsonLd(locale, [
        { name: category.name, path: categoryPath(category.slug) },
        { name: vendor.name, path: vendorPath(vendor) },
      ])}
    >
      <VendorTemplate locale={locale} vendor={vendor} />
    </PageShell>
  );
}
