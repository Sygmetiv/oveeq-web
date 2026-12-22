import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import TechnologyHub from "@/components/technology/template/TechnologyHub";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("partners", locale as Locale);
}

// /partners keeps working (old links and search results) and shows the same overview as /technology.
export default async function PartnersPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const categories = await content.getCategories(locale);
  const vendors = await Promise.all(categories.map((c) => content.getVendors(c.slug, locale)));
  return (
    <PageShell page="partners" active="technology" locale={locale}>
      <TechnologyHub locale={locale} categories={categories} vendors={vendors} eyebrow="Partners & technology" />
    </PageShell>
  );
}
