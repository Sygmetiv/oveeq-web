import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import ServicePage from "@/components/services/ServicePage";
import ServiceTemplate from "@/components/services/template/ServiceTemplate";
import { getVendorIndex } from "@/components/services/template/vendorIndex";
import { servicesBreadcrumbJsonLd } from "@/components/services/jsonLd";
import { content } from "@/lib/content";
import { pillarPath, servicePath } from "@/lib/content/links";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/technology-intro.css";
import "@/styles/pages/sv-common.css";
import "@/styles/pages/sv-hw.css";
import "@/styles/pages/sv-pro.css";
import "@/styles/pages/sv-dg.css";
import "@/styles/pages/sv-sections.css";
import "@/styles/pages/sv-carousel.css";
import "@/styles/pages/sv-pro-journey.css";
import "@/styles/pages/sv-mobile.css";
import "@/styles/pages/sv-deploy.css";
import "@/styles/pages/sv-ds.css";
import "@/styles/pages/sv-ds-service.css";

/** Services already on the new shared template. The rest still use their pillar's older layout until the template is approved. */
const NEW_TEMPLATE = new Set(["it-deployment"]);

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
  if (NEW_TEMPLATE.has(service.slug)) {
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
  return (
    <PageShell
      page="technology"
      active="services"
      locale={locale}
      jsonLd={servicesBreadcrumbJsonLd(locale, [{ name: pillar.name, path: pillarPath(pillar.slug) }, { name: service.name, path: servicePath(service) }])}
    >
      <ServicePage locale={locale} pillar={pillar} service={service} siblings={siblings} />
    </PageShell>
  );
}
