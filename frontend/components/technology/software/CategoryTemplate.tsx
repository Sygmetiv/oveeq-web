import CtaStrip from "@/components/technology/shared/CtaStrip";
import VendorLandscape from "@/components/technology/shared/VendorLandscape";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import ProcessSteps from "@/components/technology/shared/ProcessSteps";
import TechPageHero from "@/components/technology/shared/TechPageHero";
import type { Locale } from "@/lib/i18n";
import { getCategory } from "@/lib/technology";

/**
 * Software & Platforms: light pillar with platform areas, then the licensing-to-adoption lifecycle. The category page shows the lifecycle before the platform areas.
 * Category page order: hero → landscape → process → pillar → cta.
 */
export default function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("software");
  return (
    <>
      <TechPageHero
        tag="Technology Landscape"
        title={category.hero.title}
        accent={category.hero.accent}
        sub={category.hero.sub}
        note="We are not contracted to promote any brand. Every technology here was selected on one criterion: does it genuinely serve our clients?"
      />
      <VendorLandscape locale={locale} category={category} {...category.landscape} />
      <ProcessSteps {...category.process} />
      <PillarBlock locale={locale} variant={category.variant} image={category.image} {...category.pillar} />
      <CtaStrip />
    </>
  );
}
