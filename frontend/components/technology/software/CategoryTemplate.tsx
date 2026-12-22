import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import VendorThemeProvider, { themeStyle } from "@/components/technology/shared/VendorThemeProvider";
import { content } from "@/lib/content";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref, vendorPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { VendorArtKey } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { getCategory } from "@/lib/technology";
import SoftwareTour from "./SoftwareTour";
import SwFaq from "./SwFaq";
import SwCta from "./SwCta";
import SwRoadmap from "./SwRoadmap";
import SwSectionHead from "./SwSectionHead";
import SwStackScene from "./SwStackScene";
import SwVendorTiles from "./SwVendorTiles";

// one illustration per platform area, in the order of category.pillar.items (licensing, migration, backup, communications)
const AREA_ART: VendorArtKey[] = ["licence-key", "cloud", "backup-vault", "voice-contact"];
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Software & Platforms category page, in the same "product UI" design language as the vendor pages (light, rounded app windows).
 * Order: hero (light, platform-stack illustration) → sticky tab bar (Vendors, Areas, Roadmap) → vendor app tiles with area filter
 * → platform areas (tabbed tour) → licensing-to-adoption roadmap → cta. All text comes from content/categories.ts, the vendor files and the dictionary.
 */
export default async function CategoryTemplate({ locale }: { locale: Locale }) {
  const category = getCategory("software");
  const vendors = await content.getVendors(category.slug, locale);
  const dict = getDictionary(locale);
  const sw = dict.software;
  const l = category.landscape;
  return (
    <VendorThemeProvider className="tx-sw sw-page">
      <PageHero
        tone="light"
        calm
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
          { value: String(vendors.length), label: sw.category.statPlatforms },
          { value: String(category.pillar.items.length), label: sw.category.statAreas },
          { value: String(category.process.steps.length), label: sw.category.statSteps },
        ]}
        media={<SwStackScene dict={dict} />}
      />
      <div className="sw-main">
        <section className="sw-sec" id="vendors" data-nav="light">
          <SwSectionHead icon="cloud-services" eyebrow={l.eyebrow} title={l.title} accent={l.accent} lead={l.body} />
          <SwVendorTiles
            items={vendors.map((v) => ({
              slug: v.slug,
              name: v.name,
              href: `/${locale}${vendorPath(v)}`,
              areaLabel: v.area ? sw.areaNames[v.area] : "",
              logo: v.logo,
              style: v.theme ? themeStyle(deriveTheme(v.theme)) : undefined,
            }))}
          />
        </section>
        <section className="sw-sec sw-sec-tint" id="sw-areas" data-nav="light">
          <SwSectionHead icon="step-design" eyebrow={sw.category.areasEyebrow} title={category.pillar.title} accent={category.pillar.accent} lead={category.pillar.desc} />
          <SoftwareTour
            label={format(sw.tour.aria, { vendor: category.name })}
            cta={sw.tour.cta}
            items={category.pillar.items.map((it, i) => ({
              slug: slugify(it.name),
              title: it.name,
              text: it.desc,
              icon: it.icon,
              tags: [],
              image: { art: AREA_ART[i] },
              href: quoteHref(locale, it.name),
            }))}
          />
        </section>
        <SwRoadmap
          id="sw-roadmap"
          dict={dict}
          process={{
            eyebrow: category.process.eyebrow,
            headline: category.process.title,
            highlight: category.process.accent,
            paragraph: category.process.body,
            steps: category.process.steps.map((s, i) => ({ number: i + 1, title: s.name, text: s.desc })),
          }}
        />
        <SwFaq
          id="sw-faq"
          dict={dict}
          faq={{ eyebrow: dict.categoryFaq.software.eyebrow, headline: dict.categoryFaq.software.title, highlight: dict.categoryFaq.software.accent, paragraph: dict.categoryFaq.software.lead, items: dict.categoryFaq.software.items, verified: false }}
        />
      </div>
      <SwCta href={`/${locale}/contact`} tag={sw.category.ctaTag} title={sw.category.ctaTitle} button={dict.cta.button} dict={dict} />
    </VendorThemeProvider>
  );
}
