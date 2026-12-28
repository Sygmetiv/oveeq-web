import type { ReactNode } from "react";
import { getDictionary, format } from "@/lib/content/dictionary";
import { categoryPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, Vendor, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import HowWeDeliver from "./HowWeDeliver";
import { noBreak } from "./nobreak";
import PageHero from "./PageHero";
import TalkLabel from "./TalkLabel";
import PillButton from "./PillButton";
import PillCta from "./PillCta";
import VendorBenefits from "./VendorBenefits";
import VendorCategoryBlocks from "./VendorCategoryBlocks";
import VendorIntro from "./VendorIntro";
import VendorLogo from "./VendorLogo";
import VendorPager from "./VendorPager";
import VendorProcess from "./VendorProcess";
import VendorFaq from "./VendorFaq";
import VendorProducts from "./VendorProducts";
import { VendorFamilies, VendorOverview, VendorWhy } from "./VendorSections";
import VendorThemeProvider from "./VendorThemeProvider";

/**
 * Vendor page: renders one Vendor object (lib/content/types.ts), nothing else. Fixed section order:
 * hero → intro → product families → why us → how we work → featured platforms → FAQ → cta → previous / next.
 * A section renders only if its data exists. Sections a vendor has no data for fall back to the generic versions
 * (temporary, until every vendor has full content).
 */
export default function VendorPage({
  locale,
  vendor,
  category,
  prev,
  next,
}: {
  locale: Locale;
  vendor: Vendor;
  category: Category;
  prev: VendorSummary;
  next: VendorSummary;
}) {
  const dict = getDictionary(locale);
  const g = vendor.generic;
  const h = vendor.hero;
  const title: { before?: ReactNode; highlight: ReactNode; after?: ReactNode } = {
    before: h.headline.before,
    highlight: h.headline.highlight,
    after: h.headline.after ? noBreak(h.headline.after) : undefined,
  };
  return (
    <VendorThemeProvider theme={vendor.theme ? deriveTheme(vendor.theme) : undefined} className={category.slug === "cybersecurity" ? "tx-cy" : vendor.slug === "f5" ? "tx-hero-brand" : undefined}>
      <PageHero
        eyebrow={h.eyebrow}
        eyebrowTone="vendor"
        titleBefore={title.before}
        highlight={title.highlight}
        titleAfter={title.after}
        sub={noBreak(h.paragraph)}
        actions={
          <>
            <PillButton href={`/${locale}/contact`}>
              <TalkLabel long={dict.hero.talkAbout} short={dict.hero.talkShort} vendor={vendor.name} /> <span aria-hidden="true">→</span>
            </PillButton>
            <PillButton href={`/${locale}${categoryPath(category.slug)}`} variant="ghost">
              <span aria-hidden="true">←</span> {dict.hero.back[category.slug]}
            </PillButton>
          </>
        }
        stats={h.stats}
        media={<VendorLogo logo={vendor.slug === "f5" ? vendor.logo.src : (vendor.logo.darkSrc ?? vendor.logo.src)} alt={`${vendor.logo.alt} logo`} treatment={vendor.slug === "f5" ? "original" : vendor.logo.treatment} />}
        calm
      />
      {vendor.intro ? <VendorIntro intro={vendor.intro} /> : g && <VendorOverview name={vendor.name} overview={g.overview} capabilities={g.capabilities} dict={dict} />}
      {vendor.productFamilies ? (
        <VendorCategoryBlocks families={vendor.productFamilies} vendorName={vendor.name} locale={locale} dict={dict} />
      ) : (
        g && <VendorFamilies name={vendor.name} items={g.items} dict={dict} />
      )}
      {vendor.whyUs ? <VendorBenefits whyUs={vendor.whyUs} /> : g && <VendorWhy name={vendor.name} why={g.why} dict={dict} />}
      {vendor.process ? (
        <VendorProcess process={vendor.process} />
      ) : (
        <HowWeDeliver
          eyebrow={dict.generic.deliver.eyebrow}
          title={dict.generic.deliver.title}
          accent={vendor.name}
          lead={category.process.body}
          steps={category.process.steps}
          note={g?.approach}
        />
      )}
      {vendor.featuredPlatforms && <VendorProducts platforms={vendor.featuredPlatforms} locale={locale} dict={dict} />}
      {vendor.faq && <VendorFaq faq={{ eyebrow: vendor.faq.eyebrow, title: vendor.faq.headline, accent: vendor.faq.highlight, lead: vendor.faq.paragraph, items: vendor.faq.items, verified: vendor.faq.verified }} aria={dict.faq.aria} />}
      <PillCta
        nav="light"
        href={`/${locale}/contact`}
        tag={vendor.cta?.tag ?? format(dict.cta.defaultTag, { vendor: vendor.name })}
        title={vendor.cta?.title ?? dict.cta.defaultTitle}
        button={dict.cta.button}
      />
      <VendorPager locale={locale} category={category} prev={prev} next={next} dict={dict} />
    </VendorThemeProvider>
  );
}
