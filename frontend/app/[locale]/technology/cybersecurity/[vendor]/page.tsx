import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import CyberVendorPage from "@/components/technology/cybersecurity/CyberVendorPage";
import { breadcrumbJsonLd } from "@/components/technology/shared/jsonLd";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { content } from "@/lib/content";
import { categoryPath, vendorPath } from "@/lib/content/links";
import { getCategory } from "@/lib/technology";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/technology-vendor-detail.css";
import "@/styles/pages/technology-intro.css";
import "@/styles/pages/technology-cybersecurity.css";
import "@/styles/pages/technology-cyber-console.css";
import "@/styles/pages/technology-cyber-vendor.css";

const category = getCategory("cybersecurity");
type Props = { params: Promise<{ locale: string; vendor: string }> };

// Only this category's vendors exist; anything else is a 404.
export const dynamicParams = false;
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (locale) => (await content.getAllVendorParams(locale)).map((p) => ({ ...p, locale }))));
  return all.flat().filter((p) => p.category === category.slug).map((p) => ({ locale: p.locale, vendor: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, vendor: slug } = await params;
  const vendor = await content.getVendor(category.slug, slug, locale as Locale);
  if (!vendor) return {};
  return buildMetadata({
    title: vendor.seo.title,
    description: vendor.seo.description,
    path: vendorPath(vendor),
    locale: locale as Locale,
  });
}

export default async function Page({ params }: Props) {
  const { locale: l, vendor: slug } = await params;
  const locale = l as Locale;
  const vendor = await content.getVendor(category.slug, slug, locale);
  if (!vendor) notFound();
  const list = await content.getVendors(category.slug, locale);
  const i = list.findIndex((v) => v.slug === vendor.slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return (
    <PageShell
      page="technology"
      locale={locale}
      jsonLd={breadcrumbJsonLd(locale, [
        { name: category.name, path: categoryPath(category.slug) },
        { name: vendor.name, path: vendorPath(vendor) },
      ])}
    >
      <CyberVendorPage locale={locale} vendor={vendor} category={category} prev={prev} next={next} />
    </PageShell>
  );
}
