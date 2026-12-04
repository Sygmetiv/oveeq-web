import GlassCard from "@/components/technology/shared/GlassCard";
import HeroShell from "@/components/technology/shared/HeroShell";
import HowWeDeliver from "@/components/technology/shared/HowWeDeliver";
import { noBreak } from "@/components/technology/shared/nobreak";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import PillButton from "@/components/technology/shared/PillButton";
import PillCta from "@/components/technology/shared/PillCta";
import VendorGrid from "@/components/technology/shared/VendorGrid";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import type { Locale } from "@/lib/i18n";
import { getCategory, vendorsInCategory } from "@/lib/technology";
import ShieldScene from "./ShieldScene";

/**
 * Cybersecurity category page.
 * Order: hero (+ overlapping vendor-independence strip) → vendor logos → pillar → how we deliver → cta.
 * Identity: shield / radar / hex grid in ice-cyan over the OVEEQ navy (the "tx-cy" class), unlike Infrastructure's racks.
 */
export default function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("cybersecurity");
  const brands = vendorsInCategory(category.slug).length;
  return (
    <VendorThemeProvider className="tx-cy">
      <HeroShell
        eyebrow="Technology Landscape"
        titleBefore={category.hero.title}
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
          // TODO(content): client to confirm "security domains" is the third stat they want (counted from the pillar copy)
          { value: String(category.pillar.items.length), label: "Security domains" },
          { value: "100%", label: "Vendor independent" },
        ]}
        visual={<ShieldScene />}
        cards={
          <>
            <GlassCard pos={1} label="Network security" value="Firewalls & SD-WAN" live />
            <GlassCard pos={2} label="Endpoint protection" value="EDR & anti-malware" />
            <GlassCard pos={3} label="Identity and access" value="Privileged access" />
            <GlassCard pos={4} label="Email and data protection" value="Email security" />
          </>
        }
        strip={
          <>
            <span className="tx-strip-icon" aria-hidden="true" />
            <span>
              <strong>Vendor independent by design.</strong> We are not contracted to promote any brand.
            </span>
          </>
        }
      />
      <VendorGrid locale={locale} category={category} />
      <PillarBlock locale={locale} variant={category.variant} image={category.image} {...category.pillar} />
      <HowWeDeliver
        eyebrow="How we deliver"
        title="Compliance built in,"
        accent="not bolted on."
        lead={category.process.body}
        steps={category.process.steps}
      />
      <PillCta
        href={`/${locale}/contact`}
        tag="Ready to get started?"
        title="Tell us about your risks and we will match the right controls to them."
      />
    </VendorThemeProvider>
  );
}
