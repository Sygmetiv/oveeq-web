import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import TechSection from "@/components/home/TechSection";
import FaqSection from "@/components/home/FaqSection";
import ContactCtaSection from "@/components/home/ContactCtaSection";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/home.css";

// ← oveeq-web/index.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("home", locale as Locale);
}

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell page="home" locale={locale} effects={{ countUp: true, magnetic: true }}>
      <HeroSection locale={locale} />
      <ServicesSection locale={locale} />
      <AboutSection />
      <TechSection locale={locale} />
      <FaqSection locale={locale} />
      <ContactCtaSection locale={locale} />
    </PageShell>
  );
}
