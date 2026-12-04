import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { categoryPath, vendorPath, type Category, type ThemedVendor } from "@/lib/technology";
import { themeStyle } from "./VendorThemeProvider";

/** (A div with role=navigation: the site's header CSS styles every <nav> element as the fixed header.) Back-to-category link plus previous / next vendor (wraps around). */
export default function VendorPager({
  locale,
  category,
  prev,
  next,
}: {
  locale: Locale;
  category: Category;
  prev: ThemedVendor;
  next: ThemedVendor;
}) {
  return (
    <div className="tx-pager" role="navigation" aria-label={`More ${category.name} vendors`} data-nav="light">
      <Link href={`/${locale}${vendorPath(prev)}`} className="tx-pager-link tx-pager-prev" style={themeStyle(prev.theme)} rel="prev">
        <span className="tx-pager-kicker">← Previous</span>
        <span className="tx-pager-name">{prev.name}</span>
      </Link>
      <Link href={`/${locale}${categoryPath(category.slug)}#vendors`} className="tx-pager-link tx-pager-back">
        <span className="tx-pager-kicker">All vendors</span>
        <span className="tx-pager-name">{category.name}</span>
      </Link>
      <Link href={`/${locale}${vendorPath(next)}`} className="tx-pager-link tx-pager-next" style={themeStyle(next.theme)} rel="next">
        <span className="tx-pager-kicker">Next →</span>
        <span className="tx-pager-name">{next.name}</span>
      </Link>
    </div>
  );
}
