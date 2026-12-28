import GlassCard from "@/components/technology/shared/GlassCard";
import PageHero from "@/components/technology/shared/PageHero";
import HowWeDeliver from "@/components/technology/shared/HowWeDeliver";
import { noBreak } from "@/components/technology/shared/nobreak";
import PillButton from "@/components/technology/shared/PillButton";
import PillCta from "@/components/technology/shared/PillCta";
import VendorFaq from "@/components/technology/shared/VendorFaq";
import VendorGrid from "@/components/technology/shared/VendorGrid";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import { content } from "@/lib/content";
import { getDictionary } from "@/lib/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { getCategory, vendorsInCategory } from "@/lib/technology";
import DataCentreScene from "./DataCentreScene";

/**
 * Infrastructure & Hardware category page.
 * Order: hero → vendor logos → pillar → how we deliver → cta.
 */
export default async function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("infrastructure");
  const vendors = await content.getVendors(category.slug, locale);
  const brands = vendorsInCategory(category.slug).length;
  // keep the "&" on the first line: "Infrastructure &" / "hardware,"
  const [lead, tail] = category.hero.title.split(" & ");
  return (
    <VendorThemeProvider>
      <PageHero
        eyebrow="Technology Landscape"
        titleBefore={
          <>
            <span className="tx-nw">{lead} &amp;</span> {tail}
          </>
        }
        highlight={category.hero.accent}
        sub={noBreak(category.hero.sub)}
        actions={
          <>
            <PillButton href="#vendors">
              View our vendors <span aria-hidden="true">↓</span>
            </PillButton>
            <PillButton href={`/${locale}/contact`} variant="ghost">
              Talk to us
            </PillButton>
          </>
        }
        stats={[
          { value: String(brands), label: "Technology brands" },
          { value: String(category.pillar.items.length), label: "Hardware domains" },
          { value: "100%", label: "Vendor independent" },
        ]}
        media={<DataCentreScene />}
        mediaCards={
          <>
            <GlassCard pos={1} label="Servers" value="Rack to Cloud" live />
            <GlassCard pos={2} label="Storage" value="Built to Scale" />
            <GlassCard pos={3} label="Networking" value="Always Connected" />
            <GlassCard pos={4} label="Data Centre" value="Hybrid Ready" />
          </>
        }
      />
      <VendorGrid locale={locale} category={category} vendors={vendors} />
      <PillarBlock locale={locale} variant={category.variant} image={category.image} {...category.pillar} />
      <div className="tx-end">
      <HowWeDeliver
        eyebrow="How we deliver"
        title="From specification"
        accent="to steady state."
        lead={category.process.body}
        steps={category.process.steps}
      />
      <VendorFaq faq={getDictionary(locale).categoryFaq.infrastructure} aria={getDictionary(locale).faq.aria} />
      <PillCta
        nav="light"
        href={`/${locale}/contact`}
        tag="Ready to get started?"
        title="The right technology exists. Let us find it for you."
      />
      </div>
    </VendorThemeProvider>
  );
}
