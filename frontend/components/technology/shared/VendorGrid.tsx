import LogoCard from "@/components/technology/shared/LogoCard";
import SectionHead from "@/components/technology/shared/SectionHead";
import type { Dictionary } from "@/lib/content/dictionary";
import { vendorPath } from "@/lib/content/links";
import { deriveTheme } from "@/lib/content/theme";
import type { Category, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/** The vendor logos: two rows of five on desktop, two per row on mobile. */
export default function VendorGrid({ locale, category, vendors, dict }: { locale: Locale; category: Category; vendors: VendorSummary[]; dict: Dictionary }) {
  return (
    <section className="tx-grid-sec" id="vendors" data-nav="light">
      <div className="tx-grid-orb" aria-hidden="true" />
      <SectionHead
        eyebrow={category.landscape.eyebrow}
        title={category.landscape.title}
        accent={category.landscape.accent}
        lead={category.landscape.body}
      />
      <ul className="tx-grid reveal d1 hidden">
        {vendors.map((v) => (
          <li key={v.slug}>
            <LogoCard href={`/${locale}${vendorPath(v)}`} logo={v.logo.src} alt={v.logo.alt} name={v.name} theme={v.theme ? deriveTheme(v.theme) : undefined} explore={dict.card.explore} />
          </li>
        ))}
      </ul>
    </section>
  );
}
