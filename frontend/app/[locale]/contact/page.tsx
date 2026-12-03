import type { Metadata } from "next";
import PageHeroSection from "@/components/contact/PageHeroSection";
import ContactMainSection from "@/components/contact/ContactMainSection";
import MapSection from "@/components/contact/MapSection";
import LocationBannerSection from "@/components/contact/LocationBannerSection";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/contact.css";

// ← oveeq-web/contact.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("contact", locale as Locale);
}

export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell page="contact" locale={locale} footer="compact">
      <PageHeroSection />
      <ContactMainSection />
      <MapSection />
      <LocationBannerSection />
    </PageShell>
  );
}
