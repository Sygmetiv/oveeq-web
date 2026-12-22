import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/content/dictionary";
import { vendorPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { VendorSummary } from "@/lib/content/types";
import type { Category } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { themeStyle } from "@/components/technology/shared/VendorThemeProvider";
import CyberSectionHead from "./CyberSectionHead";

/**
 * Category page: the vendor logos as chamfered cards with a status LED in the vendor colour. Logos are shown as white
 * silhouettes on the dark card; on hover and keyboard focus they return to their own colours on a pale plate.
 */
export default function CyberVendorGrid({ index, locale, category, vendors, dict }: { index: number; locale: Locale; category: Pick<Category, "landscape" | "slug">; vendors: VendorSummary[]; dict: Dictionary }) {
  const l = category.landscape;
  return (
    <section className="cv-sec cv-vendors" id="vendors" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={l.eyebrow} title={l.title} accent={l.accent} lead={l.body} />
      <ul className="cv-vgrid reveal d1 hidden">
        {vendors.map((v) => (
          <li key={v.slug}>
            <Link href={`/${locale}${vendorPath(v)}`} className="cv-vcard cv-panel" style={v.theme ? themeStyle(deriveTheme(v.theme)) : undefined}>
              <span className="cv-vcard-logo">
                <Image src={v.logo.src} alt={v.logo.alt} fill sizes="(max-width: 860px) 45vw, 200px" style={{ objectFit: "contain" }} />
              </span>
              <span className="cv-vcard-foot">
                <span className="cv-vcard-name">
                  <i className="cv-led" aria-hidden="true" />
                  {v.name}
                </span>
                <span className="cv-vcard-go" aria-hidden="true">{dict.card.explore} →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
