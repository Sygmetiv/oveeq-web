import HeroShell from "./HeroShell";
import HowWeDeliver from "./HowWeDeliver";
import { noBreak } from "./nobreak";
import PillButton from "./PillButton";
import PillCta from "./PillCta";
import VendorBenefits from "./VendorBenefits";
import VendorCategoryBlocks from "./VendorCategoryBlocks";
import VendorIntro from "./VendorIntro";
import VendorLogo from "./VendorLogo";
import VendorProcess from "./VendorProcess";
import VendorProducts from "./VendorProducts";
import VendorShortcutTiles from "./VendorShortcutTiles";
import VendorPager from "./VendorPager";
import VendorThemeProvider from "./VendorThemeProvider";
import type { Locale } from "@/lib/i18n";
import { categoryPath, getCategory, isThemed, vendorsInCategory, type CategorySlug, type ThemedVendor } from "@/lib/technology";
import { VendorFamilies, VendorOverview, VendorWhy } from "./VendorSections";

/**
 * Vendor page shared by the Infrastructure and Cybersecurity templates: one layout, the colours come from vendor.theme.
 * Order: hero → overview → product families → why we recommend → how we work → cta → previous / next.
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
  /** Label of the secondary hero button, e.g. "Infrastructure" or "Back to Cybersecurity" */
  backLabel: string;
  /** Extra class on the theme wrapper for category-specific CSS (e.g. "tx-cy") */
  themeClass?: string;
}) {
  const category = getCategory(categorySlug);
  const detail = vendor.detail;
  const list = vendorsInCategory(category.slug).filter(isThemed);
  const i = list.findIndex((v) => v.slug === vendor.slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];

  return (
    <VendorThemeProvider theme={vendor.theme} className={themeClass}>
      <HeroShell
        eyebrow={category.name}
        eyebrowTone="vendor"
        highlight={vendor.name}
        titleAfter={noBreak(vendor.tagline)}
        sub={noBreak(vendor.intro)}
        actions={
          <>
            <PillButton href={`/${locale}/contact`}>
              Talk to us about {vendor.name} <span aria-hidden="true">→</span>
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
        visual={<VendorLogo logo={vendor.logoDark ?? vendor.logo} alt={`${vendor.logoAlt} logo`} treatment={vendor.logoTreatment} />}
        calm
      />
      {detail ? (
        <>
          <VendorIntro detail={detail} />
          <VendorCategoryBlocks detail={detail} vendorName={vendor.name} locale={locale} />
          <VendorBenefits detail={detail} />
        </>
      ) : (
        <>
          <VendorOverview vendor={vendor} />
          <VendorFamilies vendor={vendor} />
          <VendorWhy vendor={vendor} />
        </>
      )}
      {detail?.process ? (
        <VendorProcess process={detail.process} />
      ) : (
        <HowWeDeliver
          eyebrow="How we work"
          title="How we work with"
          accent={vendor.name}
          lead={category.process.body}
          steps={category.process.steps}
          note={vendor.approach}
        />
      )}
      {detail && (
        <>
          <VendorProducts detail={detail} locale={locale} />
          <VendorShortcutTiles detail={detail} locale={locale} />
        </>
      )}
      <PillCta
        href={`/${locale}/contact`}
        tag={detail?.cta.tag ?? `Considering ${vendor.name}?`}
        title={detail?.cta.title ?? "Tell us about your environment and we will tell you honestly if it fits."}
      />
      <VendorPager locale={locale} category={category} prev={prev} next={next} />
    </VendorThemeProvider>
  );
}
