import type { Metadata } from "next";
import PageHeroSection from "@/components/services/PageHeroSection";
import PillarNavWrapSection from "@/components/services/PillarNavWrapSection";
import HardwareSection from "@/components/services/HardwareSection";
import ProfessionalSection from "@/components/services/ProfessionalSection";
import DigitalSection from "@/components/services/DigitalSection";
import ProcessSection from "@/components/services/ProcessSection";
import CtaWrapSection from "@/components/services/CtaWrapSection";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/services.css";

// ← oveeq-web/services.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("services", locale as Locale);
}

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell page="services" locale={locale} footer="full" effects={{ pillarNav: true }}>
      <PageHeroSection />
      <PillarNavWrapSection />
      <HardwareSection locale={locale} />
      <ProfessionalSection locale={locale} />
      <DigitalSection locale={locale} />
      <ProcessSection />
      <CtaWrapSection />
    </PageShell>
  );
}
