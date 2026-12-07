import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import { categoryPath, vendorPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { themeStyle } from "@/components/technology/shared/VendorThemeProvider";

/** Previous / all / next cards with the vendor logo, name and an arrow. (A div with role=navigation: the header CSS styles every <nav> element.) */
export default function SwPager({ locale, category, prev, next, dict }: { locale: Locale; category: Pick<Category, "slug" | "name">; prev: VendorSummary; next: VendorSummary; dict: Dictionary }) {
  const card = (v: VendorSummary, dir: "prev" | "next") => (
    <Link href={`/${locale}${vendorPath(v)}`} className={`sw-pg sw-pg-${dir}`} style={v.theme ? themeStyle(deriveTheme(v.theme)) : undefined} rel={dir}>
      <span className="sw-pg-logo">
        <Image src={v.logo.src} alt="" fill sizes="64px" style={{ objectFit: "contain" }} loading="lazy" />
      </span>
      <span className="sw-pg-text">
        <span className="sw-pg-kicker">{dir === "prev" ? dict.pager.previous : dict.pager.next}</span>
        <span className="sw-pg-name">{v.name}</span>
      </span>
      <span className="sw-pg-arrow" aria-hidden="true">
        {dir === "prev" ? "←" : "→"}
      </span>
    </Link>
  );
  return (
    <div className="sw-pager" role="navigation" aria-label={format(dict.pager.aria, { category: category.name })} data-nav="light">
      {card(prev, "prev")}
      <Link href={`/${locale}${categoryPath(category.slug)}#vendors`} className="sw-pg sw-pg-all">
        <span className="sw-pg-text">
          <span className="sw-pg-kicker">{dict.pager.all}</span>
          <span className="sw-pg-name">{category.name}</span>
        </span>
      </Link>
      {card(next, "next")}
    </div>
  );
}
