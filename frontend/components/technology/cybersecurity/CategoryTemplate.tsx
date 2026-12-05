import GlassCard from "@/components/technology/shared/GlassCard";
import HowWeDeliver from "@/components/technology/shared/HowWeDeliver";
import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import PillarBlock from "@/components/technology/shared/PillarBlock";
import PillButton from "@/components/technology/shared/PillButton";
import PillCta from "@/components/technology/shared/PillCta";
import VendorGrid from "@/components/technology/shared/VendorGrid";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import { content } from "@/lib/content";
import { getDictionary } from "@/lib/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { getCategory } from "@/lib/technology";
import ShieldScene from "./ShieldScene";

/**
 * Cybersecurity category page.
 * Order: hero → vendor-independence band → vendor logos → pillar → how we deliver → cta.
 * Identity: shield / radar / hex grid in ice-cyan over the OVEEQ navy (the "tx-cy" class), unlike Infrastructure's racks.
 * All text comes from the category data (content/categories.ts) and the dictionary.
 */
export default async function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("cybersecurity");
  const vendors = await content.getVendors(category.slug, locale);
  const dict = getDictionary(locale);
  const x = category.extras;
  return (
    <VendorThemeProvider className="tx-cy">
      <PageHero
        eyebrow={dict.categoryHero.eyebrow}
        titleBefore={category.hero.title}
        highlight={category.hero.accent}
        sub={noBreak(category.hero.sub)}
        actions={
          <>
            <PillButton href="#vendors">
              {dict.categoryHero.viewVendors} <span aria-hidden="true">↓</span>
            </PillButton>
            <PillButton href={`/${locale}/contact`} variant="ghost">
              {dict.categoryHero.talk}
            </PillButton>
          </>
        }
        stats={[
          { value: String(vendors.length), label: x?.stats.brands ?? "" },
          { value: String(category.pillar.items.length), label: x?.stats.domains ?? "" },
          { value: x?.stats.third.value ?? "", label: x?.stats.third.label ?? "" },
        ]}
        media={<ShieldScene />}
        mediaCards={x?.cards.slice(0, 4).map((c, i) => (
          <GlassCard key={c.label} pos={(i + 1) as 1 | 2 | 3 | 4} label={c.label} value={c.value} live={c.live} />
        ))}
        strip={
          x?.strip && (
            <>
              <span className="tx-strip-icon" aria-hidden="true" />
              <span>
                <strong>{x.strip.title}</strong> {x.strip.text}
              </span>
            </>
          )
        }
      />
      <VendorGrid locale={locale} category={category} vendors={vendors} dict={dict} />
      <PillarBlock locale={locale} variant={category.variant} image={category.image} {...category.pillar} />
      <HowWeDeliver
        eyebrow={x?.deliver.eyebrow ?? ""}
        title={x?.deliver.title ?? ""}
        accent={x?.deliver.accent ?? ""}
        lead={category.process.body}
        steps={category.process.steps}
      />
      {x && <PillCta href={`/${locale}/contact`} tag={x.cta.tag} title={x.cta.title} />}
    </VendorThemeProvider>
  );
}
