import type { Metadata } from "next";
import PageHeroSection from "@/components/partners/PageHeroSection";
import LandscapeSection from "@/components/partners/LandscapeSection";
import ClosingSection from "@/components/partners/ClosingSection";
import CtaWrapSection from "@/components/partners/CtaWrapSection";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/partners.css";

// ← oveeq-web/partners.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("partners", locale as Locale);
}

export default async function PartnersPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell page="partners" locale={locale} footer="compact">
      <PageHeroSection />
      <LandscapeSection locale={locale} />
      <ClosingSection />
      <CtaWrapSection />
    </PageShell>
  );
}
