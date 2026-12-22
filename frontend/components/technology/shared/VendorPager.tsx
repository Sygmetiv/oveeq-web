import Link from "next/link";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import { categoryPath, vendorPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { themeStyle } from "./VendorThemeProvider";

/** (A div with role=navigation: the site's header CSS styles every <nav> element as the fixed header.) Back-to-category link plus previous / next vendor (wraps around). */
export default function VendorPager({
  locale,
  category,
  prev,
  next,
  dict,
}: {
  locale: Locale;
  category: Pick<Category, "slug" | "name">;
  prev: VendorSummary;
  next: VendorSummary;
  dict: Dictionary;
}) {
  const style = (v: VendorSummary) => (v.theme ? themeStyle(deriveTheme(v.theme)) : undefined);
  return (
    <div className="tx-pager" role="navigation" aria-label={format(dict.pager.aria, { category: category.name })} data-nav="light">
      <Link href={`/${locale}${vendorPath(prev)}`} className="tx-pager-link tx-pager-prev" style={style(prev)} rel="prev">
        <span className="tx-pager-kicker">{dict.pager.previous}</span>
        <span className="tx-pager-name">{prev.name}</span>
      </Link>
      <Link href={`/${locale}${categoryPath(category.slug)}#vendors`} className="tx-pager-link tx-pager-back">
        <span className="tx-pager-kicker">{dict.pager.all}</span>
        <span className="tx-pager-name">{category.name}</span>
      </Link>
      <Link href={`/${locale}${vendorPath(next)}`} className="tx-pager-link tx-pager-next" style={style(next)} rel="next">
        <span className="tx-pager-kicker">{dict.pager.next}</span>
        <span className="tx-pager-name">{next.name}</span>
      </Link>
    </div>
  );
}
