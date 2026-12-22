import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import ServiceTemplate from "@/components/services/template/ServiceTemplate";
import { getVendorIndex } from "@/components/services/template/vendorIndex";
import { servicesBreadcrumbJsonLd } from "@/components/services/jsonLd";
import { content } from "@/lib/content";
import { pillarPath, servicePath } from "@/lib/content/links";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; pillar: string; service: string }> };

// Only the 17 services exist; a service under the wrong pillar is a 404.
export const dynamicParams = false;
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (locale) => (await content.getAllServiceParams(locale)).map((p) => ({ locale, pillar: p.pillar, service: p.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, pillar, service: slug } = await params;
  const service = await content.getService(pillar, slug, locale as Locale);
  if (!service) return {};
  return buildMetadata({ title: service.seo.title, description: service.seo.description, path: servicePath(service), locale: locale as Locale });
}

export default async function Page({ params }: Props) {
  const { locale: l, pillar: pillarSlug, service: slug } = await params;
  const locale = l as Locale;
  const [pillar, service] = await Promise.all([content.getPillar(pillarSlug, locale), content.getService(pillarSlug, slug, locale)]);
  if (!pillar || !service) notFound();
  const siblings = await content.getServices(pillar.slug, locale);
  const allServices = (await Promise.all((await content.getPillars(locale)).map((p) => content.getServices(p.slug, locale)))).flat();
  const vendors = await getVendorIndex(locale);
  return (
    <PageShell
      page="services"
      active="services"
      locale={locale}
      jsonLd={servicesBreadcrumbJsonLd(locale, [{ name: pillar.name, path: pillarPath(pillar.slug) }, { name: service.name, path: servicePath(service) }])}
    >
      <ServiceTemplate locale={locale} pillar={pillar} service={service} siblings={siblings} allServices={allServices} vendors={vendors} />
    </PageShell>
  );
}
