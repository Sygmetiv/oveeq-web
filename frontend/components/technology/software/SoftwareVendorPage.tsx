import type { ReactNode } from "react";
import { format, getDictionary } from "@/lib/content/dictionary";
import { categoryPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, Vendor, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import TalkLabel from "@/components/technology/shared/TalkLabel";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import SwAreas from "./SwAreas";
import SwCta from "./SwCta";
import SwFaq from "./SwFaq";
import SwHeroTile from "./SwHeroTile";
import SwOverview from "./SwOverview";
import SwPager from "./SwPager";
import SwPlatforms from "./SwPlatforms";
import SwRoadmap from "./SwRoadmap";
import SwWhy from "./SwWhy";

/**
 * Software & Platforms vendor page: renders one Vendor object (lib/content/types.ts), nothing else. Fixed section order:
 * hero (light) → overview → areas (tabbed tour) → roadmap → why us → featured platforms → FAQ → cta → previous / next.
 * A sticky tab bar lists the sections that render. A section renders only if its data exists. No page text lives here:
 * it comes from the vendor file and the dictionary.
 */
export default function SoftwareVendorPage({ locale, vendor, category, prev, next }: { locale: Locale; vendor: Vendor; category: Category; prev: VendorSummary; next: VendorSummary }) {
  const dict = getDictionary(locale);
  const h = vendor.hero;
  const tabs = dict.software.tabs;
  const parts: { id: string; label: string; node: ReactNode }[] = [];
  if (vendor.intro) parts.push({ id: "sw-overview", label: tabs.overview, node: <SwOverview key="o" id="sw-overview" intro={vendor.intro} vendor={vendor} dict={dict} /> });
  if (vendor.productFamilies) parts.push({ id: "sw-areas", label: tabs.areas, node: <SwAreas key="a" id="sw-areas" families={vendor.productFamilies} vendorName={vendor.name} locale={locale} dict={dict} /> });
  if (vendor.process) parts.push({ id: "sw-roadmap", label: tabs.roadmap, node: <SwRoadmap key="r" id="sw-roadmap" process={vendor.process} dict={dict} /> });
  if (vendor.whyUs) parts.push({ id: "sw-why", label: tabs.why, node: <SwWhy key="w" id="sw-why" whyUs={vendor.whyUs} /> });
  if (vendor.featuredPlatforms) parts.push({ id: "sw-platforms", label: tabs.platforms, node: <SwPlatforms key="p" id="sw-platforms" platforms={vendor.featuredPlatforms} locale={locale} dict={dict} /> });
  if (vendor.faq) parts.push({ id: "sw-faq", label: tabs.faq, node: <SwFaq key="f" id="sw-faq" faq={vendor.faq} dict={dict} /> });
  return (
    <VendorThemeProvider theme={vendor.theme ? deriveTheme(vendor.theme) : undefined} className="tx-sw sw-page">
      <PageHero
        tone="light"
        eyebrow={h.eyebrow}
        eyebrowTone="vendor"
        titleBefore={h.headline.before}
        highlight={h.headline.highlight}
        titleAfter={h.headline.after ? noBreak(h.headline.after) : undefined}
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
        media={<SwHeroTile logo={vendor.logo} name={vendor.name} dict={dict} />}
        calm
      />
      <div className="sw-main">{parts.map((p) => p.node)}</div>
      <SwCta
        href={`/${locale}/contact`}
        tag={vendor.cta?.tag ?? format(dict.cta.defaultTag, { vendor: vendor.name })}
        title={vendor.cta?.title ?? dict.cta.defaultTitle}
        button={dict.cta.button}
        dict={dict}
      />
      <SwPager locale={locale} category={category} prev={prev} next={next} dict={dict} />
    </VendorThemeProvider>
  );
}
