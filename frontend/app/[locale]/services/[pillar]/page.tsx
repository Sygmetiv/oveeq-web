import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import PillarPage from "@/components/services/PillarPage";
import { servicesBreadcrumbJsonLd } from "@/components/services/jsonLd";
import { content } from "@/lib/content";
import { pillarPath } from "@/lib/content/links";
import { locales, type Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import "@/styles/pages/technology.css";
import "@/styles/pages/technology-overrides.css";
import "@/styles/pages/technology-shared.css";
import "@/styles/pages/sv-common.css";
import "@/styles/pages/sv-hw.css";
import "@/styles/pages/sv-sections.css";
import "@/styles/pages/sv-carousel.css";
import "@/styles/pages/sv-pro-journey.css";
import "@/styles/pages/sv-pro.css";
import "@/styles/pages/sv-deploy.css";
import "@/styles/pages/sv-ds.css";
import "@/styles/pages/sv-ds-service.css";
import "@/styles/pages/sv-pro-hub.css";
import "@/styles/pages/sv-dg.css";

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
  return (
    <PageShell page="technology" active="services" locale={locale} jsonLd={servicesBreadcrumbJsonLd(locale, [{ name: pillar.name, path: pillarPath(pillar.slug) }])}>
      <PillarPage locale={locale} pillar={pillar} services={services} />
    </PageShell>
  );
}
