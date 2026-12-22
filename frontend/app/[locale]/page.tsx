import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import { HOME_FAQ, HOME_STEPS } from "@/components/home/content";
import HomeHero from "@/components/home/HomeHero";
import { HomeBrands, HomeCta, HomeFaq, HomePillars, HomeProcess, HomeWhy } from "@/components/home/HomeSections";
import { content } from "@/lib/content";
import type { CategorySlug } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { PAGE_JSON_LD } from "@/lib/jsonld";
import { generatePageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("home", locale as Locale);
}

const CATEGORIES: CategorySlug[] = ["infrastructure", "cybersecurity", "software"];

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;

  const [categories, pillars, vendorsByCategory] = await Promise.all([
    content.getCategories(locale),
    content.getPillars(locale),
    Promise.all(CATEGORIES.map((c) => content.getVendors(c, locale))),
  ]);
  const pillarServices = await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)));
  // Every number on this page is counted from the content, never typed in.
  const vendorCount = vendorsByCategory.reduce((n, v) => n + v.length, 0);
  const serviceCount = pillarServices.reduce((n, s) => n + s.length, 0);

  // The FAQPage structured data is built from the same list as the visible FAQ.
  const jsonLd = PAGE_JSON_LD.home.map((o) =>
    (o as { "@type"?: string })["@type"] === "FAQPage"
      ? {
          ...o,
          mainEntity: HOME_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }
      : o,
  );

  return (
    <PageShell page="home" locale={locale} jsonLd={jsonLd}>
      <HomeHero locale={locale} />
      <HomeBrands locale={locale} categories={categories} vendorsByCategory={vendorsByCategory} />
      <HomePillars locale={locale} pillars={pillars} pillarServices={pillarServices} />
      <HomeProcess steps={HOME_STEPS}>
        <HomeWhy vendorCount={vendorCount} pillarCount={pillars.length} serviceCount={serviceCount} />
      </HomeProcess>
      <HomeFaq locale={locale} items={HOME_FAQ} />
      <HomeCta locale={locale} />
    </PageShell>
  );
}
