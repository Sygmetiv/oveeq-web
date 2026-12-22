import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import TechnologyHub from "@/components/technology/template/TechnologyHub";
import { breadcrumbJsonLd } from "@/components/technology/shared/jsonLd";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

// NEW DRAFT COPY (title and description) for the owner to review.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: "Technology | OVEEQ Technologies",
    description: "The infrastructure, cybersecurity and software brands OVEEQ works with, from Riyadh. Vendor-independent: we recommend what fits your requirement.",
    path: "/technology",
    locale: locale as Locale,
  });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  const categories = await content.getCategories(locale);
  const vendors = await Promise.all(categories.map((c) => content.getVendors(c.slug, locale)));
  return (
    <PageShell page="technology" active="technology" locale={locale} jsonLd={breadcrumbJsonLd(locale, [{ name: "Technology", path: "/technology" }])}>
      <TechnologyHub locale={locale} categories={categories} vendors={vendors} />
    </PageShell>
  );
}
