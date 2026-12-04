import VendorPageTemplate from "@/components/technology/shared/VendorPageTemplate";
import type { Locale } from "@/lib/i18n";
import type { ThemedVendor } from "@/lib/technology";

/** Infrastructure vendor page: the shared vendor layout, themed from vendor.theme. */
export default function VendorTemplate({ locale, vendor }: { locale: Locale; vendor: ThemedVendor }) {
  return <VendorPageTemplate locale={locale} vendor={vendor} categorySlug="infrastructure" backLabel="Infrastructure" />;
}
