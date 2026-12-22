import GlassCard from "@/components/technology/shared/GlassCard";
import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import { content } from "@/lib/content";
import { getDictionary } from "@/lib/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { getCategory } from "@/lib/technology";
import CyberCta from "./CyberCta";
import CyberDeliver from "./CyberDeliver";
import CyberFaq from "./CyberFaq";
import CyberPillar from "./CyberPillar";
import CyberVendorGrid from "./CyberVendorGrid";
import ShieldScene from "./ShieldScene";

/**
 * Cybersecurity category page.
 * Order: hero → vendor-independence band → vendor logos → pillar → how we deliver → cta.
 * Same "security console" design language as the Cyber vendor pages (chamfered panels, console section heads, dark base),
 * with the shield / radar scene in the hero (the "tx-cy" class).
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
      <div className="cv-shell">
        <div className="cv-main">
          <CyberVendorGrid index={1} locale={locale} category={category} vendors={vendors} dict={dict} />
          <CyberPillar locale={locale} image={category.image} {...category.pillar} dict={dict} />
          {x && <CyberDeliver index={2} eyebrow={x.deliver.eyebrow} title={x.deliver.title} accent={x.deliver.accent} lead={category.process.body} steps={category.process.steps} />}
          <CyberFaq index={x ? 3 : 2} faq={dict.categoryFaq.cybersecurity} aria={dict.faq.aria} />
        </div>
      </div>
      {x && <CyberCta href={`/${locale}/contact`} tag={x.cta.tag} title={x.cta.title} button={dict.cta.button} dict={dict} />}
    </VendorThemeProvider>
  );
}
