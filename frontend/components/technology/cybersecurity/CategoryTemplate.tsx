import CtaStrip from "@/components/technology/shared/CtaStrip";
import VendorLandscape from "@/components/technology/shared/VendorLandscape";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import ProcessSteps from "@/components/technology/shared/ProcessSteps";
import TechPageHero from "@/components/technology/shared/TechPageHero";
import type { Locale } from "@/lib/i18n";
import { getCategory } from "@/lib/technology";

/**
 * Cybersecurity: navy pillar with coverage areas, then the NCA-aligned process. The category page leads with the risk-first approach before the vendors.
 * Category page order: hero → pillar → process → landscape → cta.
 */
export default function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("cybersecurity");
  return (
    <>
      <TechPageHero
        tag="Technology Landscape"
        title={category.hero.title}
        accent={category.hero.accent}
        sub={category.hero.sub}
        note="We are not contracted to promote any brand. Every technology here was selected on one criterion: does it genuinely serve our clients?"
      />
      <PillarBlock locale={locale} variant={category.variant} image={category.image} {...category.pillar} />
      <ProcessSteps {...category.process} />
      <VendorLandscape locale={locale} category={category} {...category.landscape} />
      <CtaStrip />
    </>
  );
}
