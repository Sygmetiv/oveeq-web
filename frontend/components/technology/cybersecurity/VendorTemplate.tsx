import VendorPageTemplate from "@/components/technology/shared/VendorPageTemplate";
import type { Locale } from "@/lib/i18n";
import type { ThemedVendor } from "@/lib/technology";

/** Cybersecurity vendor page: the shared vendor layout, themed from vendor.theme ("tx-cy" tunes it for security brands). */
export default function VendorTemplate({ locale, vendor }: { locale: Locale; vendor: ThemedVendor }) {
  return <VendorPageTemplate locale={locale} vendor={vendor} categorySlug="cybersecurity" backLabel="Back to Cybersecurity" themeClass="tx-cy" />;
}
