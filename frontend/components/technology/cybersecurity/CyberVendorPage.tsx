import type { ReactNode } from "react";
import { format, getDictionary } from "@/lib/content/dictionary";
import { categoryPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, Vendor, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import TalkLabel from "../shared/TalkLabel";
import PillButton from "@/components/technology/shared/PillButton";
import VendorLogo from "@/components/technology/shared/VendorLogo";
import VendorPager from "@/components/technology/shared/VendorPager";
import VendorThemeProvider from "@/components/technology/shared/VendorThemeProvider";
import CyberCapabilities from "./CyberCapabilities";
import CyberCoverage from "./CyberCoverage";
import CyberCta from "./CyberCta";
import CyberFaq from "./CyberFaq";
import CyberHud from "./CyberHud";
import CyberLifecycle from "./CyberLifecycle";
import CyberPlatforms from "./CyberPlatforms";
import CyberRail from "./CyberRail";
import CyberThreatMap from "./CyberThreatMap";
import CyberWhy from "./CyberWhy";

/**
 * Cybersecurity vendor page: renders one Vendor object (lib/content/types.ts), nothing else. Fixed section order:
 * hero → coverage → capabilities → threat to control → why us → security lifecycle → featured platforms → FAQ → cta → previous / next.
 * The sections sit in a console shell (a sticky section rail on wide screens, a continuous dark base); the index in each
 * section head and in the rail is the position among the sections that render.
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
  const rail = dict.cyber.rail;
  // fixed section order; a section is listed only if its data exists
  const parts: { id: string; label: string; render: (index: number) => ReactNode }[] = [];
  if (vendor.intro && vendor.coverage) {
    const { intro, coverage } = vendor;
    parts.push({ id: "cv-coverage", label: rail.coverage, render: (i) => <CyberCoverage key="coverage" index={i} intro={intro} coverage={coverage} vendorName={vendor.name} dict={dict} /> });
  }
  if (vendor.productFamilies) {
    const families = vendor.productFamilies;
    parts.push({ id: "cv-capabilities", label: rail.capabilities, render: (i) => <CyberCapabilities key="capabilities" index={i} families={families} vendorName={vendor.name} dict={dict} /> });
  }
  if (vendor.threatMap) {
    const threatMap = vendor.threatMap;
    parts.push({ id: "cv-threats", label: rail.threats, render: (i) => <CyberThreatMap key="threats" index={i} threatMap={threatMap} labels={dict.cyber.threats} /> });
  }
  if (vendor.whyUs) {
    const whyUs = vendor.whyUs;
    parts.push({ id: "cv-why", label: rail.why, render: (i) => <CyberWhy key="why" index={i} whyUs={whyUs} dict={dict} /> });
  }
  if (vendor.process) {
    const process = vendor.process;
    parts.push({ id: "cv-lifecycle", label: rail.lifecycle, render: (i) => <CyberLifecycle key="lifecycle" index={i} process={process} dict={dict} /> });
  }
  if (vendor.featuredPlatforms) {
    const platforms = vendor.featuredPlatforms;
    parts.push({ id: "cv-platforms", label: rail.platforms, render: (i) => <CyberPlatforms key="platforms" index={i} platforms={platforms} locale={locale} dict={dict} /> });
  }
  if (vendor.faq) {
    const f = vendor.faq;
    parts.push({ id: "cv-faq", label: rail.faq, render: (i) => <CyberFaq key="faq" index={i} faq={{ eyebrow: f.eyebrow, title: f.headline, accent: f.highlight, lead: f.paragraph, items: f.items, verified: f.verified }} aria={dict.faq.aria} /> });
  }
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
              <TalkLabel long={dict.hero.talkAbout} short={dict.hero.talkShort} vendor={vendor.name} /> <span aria-hidden="true">→</span>
            </PillButton>
            <PillButton href={`/${locale}${categoryPath(category.slug)}`} variant="ghost">
              <span aria-hidden="true">←</span> {dict.hero.back[category.slug]}
            </PillButton>
          </>
        }
        stats={h.stats}
        media={
          <CyberHud dict={dict}>
            <VendorLogo logo={vendor.logo.darkSrc ?? vendor.logo.src} alt={`${vendor.logo.alt} logo`} treatment={vendor.logo.treatment} />
          </CyberHud>
        }
        calm
      />
      <div className="cv-shell cv-shell-rail">
        <CyberRail items={parts.map(({ id, label }) => ({ id, label }))} aria={rail.aria} />
        <div className="cv-main">{parts.map((p, i) => p.render(i + 1))}</div>
      </div>
      <div className="cv-end">
        <CyberCta
          href={`/${locale}/contact`}
          tag={vendor.cta?.tag ?? format(dict.cta.defaultTag, { vendor: vendor.name })}
          title={vendor.cta?.title ?? dict.cta.defaultTitle}
          button={dict.cta.button}
          dict={dict}
        />
        <VendorPager locale={locale} category={category} prev={prev} next={next} dict={dict} />
      </div>
    </VendorThemeProvider>
  );
}
