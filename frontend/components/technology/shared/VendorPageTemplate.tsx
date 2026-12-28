import HowWeDeliver from "./HowWeDeliver";
import { noBreak } from "./nobreak";
import PageHero from "./PageHero";
import TalkLabel from "./TalkLabel";
import PillButton from "./PillButton";
import PillCta from "./PillCta";
import VendorLogo from "./VendorLogo";
import VendorPager from "./VendorPager";
import VendorThemeProvider from "./VendorThemeProvider";
import { format, getDictionary } from "@/lib/content/dictionary";
import type { VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { categoryPath, getCategory, isThemed, vendorsInCategory, type CategorySlug, type ThemedVendor } from "@/lib/technology";
import { VendorFamilies, VendorOverview, VendorWhy } from "./VendorSections";

/**
 * LEGACY vendor page, used only by Cybersecurity until its vendors move to content/vendors/.
 * Infrastructure uses VendorPage (typed Vendor from the content provider).
 */
export default function VendorPageTemplate({
  locale,
  vendor,
  categorySlug,
  backLabel,
  themeClass,
}: {
  locale: Locale;
  vendor: ThemedVendor;
  categorySlug: CategorySlug;
  backLabel: string;
  themeClass?: string;
}) {
  const category = getCategory(categorySlug);
  const dict = getDictionary(locale);
  const list = vendorsInCategory(category.slug).filter(isThemed);
  const i = list.findIndex((v) => v.slug === vendor.slug);
  const summary = (v: ThemedVendor, order: number): VendorSummary => ({
    slug: v.slug,
    category: v.category,
    order,
    name: v.name,
    logo: { src: v.logo, darkSrc: v.logoDark, alt: v.logoAlt, treatment: v.logoTreatment ?? "original" },
    theme: { accent: v.theme.accent, accentLight: v.theme.accentLight, deep: v.theme.accentDeep, glow: v.theme.glow },
  });
  const pi = (i - 1 + list.length) % list.length;
  const ni = (i + 1) % list.length;

  return (
    <VendorThemeProvider theme={vendor.theme} className={themeClass}>
      <PageHero
        eyebrow={category.name}
        eyebrowTone="vendor"
        highlight={vendor.name}
        titleAfter={noBreak(vendor.tagline)}
        sub={noBreak(vendor.intro)}
        actions={
          <>
            <PillButton href={`/${locale}/contact`}>
              <TalkLabel long={dict.hero.talkAbout} short={dict.hero.talkShort} vendor={vendor.name} /> <span aria-hidden="true">→</span>
            </PillButton>
            <PillButton href={`/${locale}${categoryPath(category.slug)}`} variant="ghost">
              <span aria-hidden="true">←</span> {backLabel}
            </PillButton>
          </>
        }
        stats={[
          { value: String(vendor.items.length), label: "Product families" },
          { value: String(category.process.steps.length), label: "Delivery steps" },
          { value: "100%", label: "Vendor independent" },
        ]}
        media={<VendorLogo logo={vendor.logoDark ?? vendor.logo} alt={`${vendor.logoAlt} logo`} treatment={vendor.logoTreatment} />}
        calm
      />
      <VendorOverview name={vendor.name} overview={vendor.overview} capabilities={vendor.capabilities} dict={dict} />
      <VendorFamilies name={vendor.name} items={vendor.items} dict={dict} />
      <VendorWhy name={vendor.name} why={vendor.why} dict={dict} />
      <HowWeDeliver
        eyebrow={dict.generic.deliver.eyebrow}
        title={dict.generic.deliver.title}
        accent={vendor.name}
        lead={category.process.body}
        steps={category.process.steps}
        note={vendor.approach}
      />
      <PillCta
        nav="light"
        href={`/${locale}/contact`}
        tag={format(dict.cta.defaultTag, { vendor: vendor.name })}
        title={dict.cta.defaultTitle}
        button={dict.cta.button}
      />
      <VendorPager locale={locale} category={category} prev={summary(list[pi], pi)} next={summary(list[ni], ni)} dict={dict} />
    </VendorThemeProvider>
  );
}
