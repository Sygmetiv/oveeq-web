import type { ReactNode } from "react";
import { format, getDictionary } from "@/lib/content/dictionary";
import { categoryPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, Vendor, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import PillCta from "@/components/technology/shared/PillCta";
import VendorLogo from "@/components/technology/shared/VendorLogo";
import VendorPager from "@/components/technology/shared/VendorPager";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import CyberCapabilities from "./CyberCapabilities";
import CyberCoverage from "./CyberCoverage";
import CyberLifecycle from "./CyberLifecycle";
import CyberPlatforms from "./CyberPlatforms";
import CyberThreatMap from "./CyberThreatMap";
import CyberWhy from "./CyberWhy";

/**
 * Cybersecurity vendor page: renders one Vendor object (lib/content/types.ts), nothing else. Fixed section order:
 * hero → coverage → capabilities → threat to control → why us → security lifecycle → featured platforms → cta → previous / next.
 * A section renders only if its data exists. No page text lives here: it comes from the vendor file and the dictionary.
 */
export default function CyberVendorPage({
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
  const h = vendor.hero;
  const title: { before?: ReactNode; highlight: ReactNode; after?: ReactNode } = {
    before: h.headline.before,
    highlight: h.headline.highlight,
    after: h.headline.after ? noBreak(h.headline.after) : undefined,
  };
  return (
    <VendorThemeProvider theme={vendor.theme ? deriveTheme(vendor.theme) : undefined} className="tx-cy cv-page">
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
              {format(dict.hero.talkAbout, { vendor: vendor.name })} <span aria-hidden="true">→</span>
            </PillButton>
            <PillButton href={`/${locale}${categoryPath(category.slug)}`} variant="ghost">
              <span aria-hidden="true">←</span> {dict.hero.back[category.slug]}
            </PillButton>
          </>
        }
        stats={h.stats}
        media={<VendorLogo logo={vendor.logo.darkSrc ?? vendor.logo.src} alt={`${vendor.logo.alt} logo`} treatment={vendor.logo.treatment} />}
        calm
      />
      {vendor.intro && vendor.coverage && <CyberCoverage intro={vendor.intro} coverage={vendor.coverage} vendorName={vendor.name} dict={dict} />}
      {vendor.productFamilies && <CyberCapabilities families={vendor.productFamilies} vendorName={vendor.name} dict={dict} />}
      {vendor.threatMap && <CyberThreatMap threatMap={vendor.threatMap} labels={dict.cyber.threats} />}
      {vendor.whyUs && <CyberWhy whyUs={vendor.whyUs} dict={dict} />}
      {vendor.process && <CyberLifecycle process={vendor.process} dict={dict} />}
      {vendor.featuredPlatforms && <CyberPlatforms platforms={vendor.featuredPlatforms} locale={locale} dict={dict} />}
      <PillCta
        href={`/${locale}/contact`}
        tag={vendor.cta?.tag ?? format(dict.cta.defaultTag, { vendor: vendor.name })}
        title={vendor.cta?.title ?? dict.cta.defaultTitle}
        button={dict.cta.button}
      />
      <VendorPager locale={locale} category={category} prev={prev} next={next} dict={dict} />
    </VendorThemeProvider>
  );
}
