import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import PillarTemplate from "@/components/services/template/PillarTemplate";
import { getVendorIndex } from "@/components/services/template/vendorIndex";
import { servicesBreadcrumbJsonLd } from "@/components/services/jsonLd";
import { content } from "@/lib/content";
import { pillarPath } from "@/lib/content/links";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; pillar: string }> };

// Only the three pillars exist; anything else is a 404.
export const dynamicParams = false;
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (locale) => (await content.getPillars(locale)).map((p) => ({ locale, pillar: p.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, pillar: slug } = await params;
  const pillar = await content.getPillar(slug, locale as Locale);
  if (!pillar) return {};
  return buildMetadata({ title: pillar.seo.title, description: pillar.seo.description, path: pillarPath(pillar.slug), locale: locale as Locale });
}

export default async function Page({ params }: Props) {
  const { locale: l, pillar: slug } = await params;
  const locale = l as Locale;
  const pillar = await content.getPillar(slug, locale);
  if (!pillar) notFound();
  const services = await content.getServices(pillar.slug, locale);
  const vendors = await getVendorIndex(locale);
  // Brands of the pillar's own services, used when the pillar lists no technology itself
  const serviceVendors = [...new Set(services.flatMap((s) => s.relatedVendors))];
  return (
    <PageShell page="services" active="services" locale={locale} jsonLd={servicesBreadcrumbJsonLd(locale, [{ name: pillar.name, path: pillarPath(pillar.slug) }])}>
      <PillarTemplate locale={locale} pillar={pillar} services={services} vendors={vendors} serviceVendors={serviceVendors} />
    </PageShell>
  );
}
