import CtaStrip from "@/components/technology/shared/CtaStrip";
import VendorLandscape from "@/components/technology/shared/VendorLandscape";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import ProcessSteps from "@/components/technology/shared/ProcessSteps";
import TechPageHero from "@/components/technology/shared/TechPageHero";
import type { Locale } from "@/lib/i18n";
import { getCategory, type Vendor } from "@/lib/technology";

/**
 * Software & Platforms: light pillar with platform areas, then the licensing-to-adoption lifecycle. The category page shows the lifecycle before the platform areas.
 * Vendor page order: hero → pillar → process → landscape → cta.
 */
export default function VendorTemplate({ locale, vendor }: { locale: Locale; vendor: Vendor }) {
  const category = getCategory("software");
  return (
    <>
      <TechPageHero
        tag={category.name}
        title={vendor.name}
        accent={vendor.accent}
        sub={vendor.intro}
        note={`We recommend ${vendor.name} only where it is the right fit for your environment, and compare alternatives where it is not.`}
      />
      <PillarBlock
        locale={locale}
        variant={category.variant}
        image={category.image}
        title={`${vendor.name},`}
        accent="delivered right."
        desc={vendor.overview}
        items={vendor.items}
      />
      <ProcessSteps {...category.process} />
      <VendorLandscape
        locale={locale}
        category={category}
        eyebrow={category.name}
        title="Explore the"
        accent="whole category."
        body={`${vendor.name} is one of ten ${category.name.toLowerCase()} platforms we work with. Compare it with the others.`}
      />
      <CtaStrip />
    </>
  );
}
