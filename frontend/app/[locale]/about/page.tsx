import type { Metadata } from "next";
import PageHeroSection from "@/components/about/PageHeroSection";
import StorySection from "@/components/about/StorySection";
import ValuesSection from "@/components/about/ValuesSection";
import DifferentSection from "@/components/about/DifferentSection";
import CommitmentSection from "@/components/about/CommitmentSection";
import CtaWrapSection from "@/components/about/CtaWrapSection";
import PageShell from "@/components/layout/PageShell";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import "@/styles/pages/about.css";

// ← oveeq-web/about.html
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("about", locale as Locale);
}

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <PageShell page="about" locale={locale} footer="compact">
      <PageHeroSection />
      <StorySection />
      <ValuesSection />
      <DifferentSection />
      <CommitmentSection />
      <CtaWrapSection />
    </PageShell>
  );
}
