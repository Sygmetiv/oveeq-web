import type { Metadata } from "next";
import { VendorRoute } from "@/components/technology/template/routes";
import { content } from "@/lib/content";
import { vendorPath } from "@/lib/content/links";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; vendor: string }> };

// Only this category's 10 vendors exist; anything else is a 404.
export const dynamicParams = false;
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (locale) => (await content.getAllVendorParams(locale)).map((p) => ({ ...p, locale }))));
  return all.flat().filter((p) => p.category === "infrastructure").map((p) => ({ locale: p.locale, vendor: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, vendor: slug } = await params;
  const vendor = await content.getVendor("infrastructure", slug, locale as Locale);
  if (!vendor) return {};
  return buildMetadata({ title: vendor.seo.title, description: vendor.seo.description, path: vendorPath(vendor), locale: locale as Locale });
}

export default async function Page({ params }: Props) {
  const { locale, vendor } = await params;
  return <VendorRoute locale={locale as Locale} category="infrastructure" vendor={vendor} />;
}
