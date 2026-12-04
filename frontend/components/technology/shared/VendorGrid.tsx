import LogoCard from "@/components/technology/shared/LogoCard";
import SectionHead from "@/components/technology/shared/SectionHead";
import type { Locale } from "@/lib/i18n";
import { vendorPath, vendorsInCategory, type Category } from "@/lib/technology";

/** The vendor logos: two rows of five on desktop, two per row on mobile. */
export default function VendorGrid({ locale, category }: { locale: Locale; category: Category }) {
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
        {vendorsInCategory(category.slug).map((v) => (
          <li key={v.slug}>
            <LogoCard href={`/${locale}${vendorPath(v)}`} logo={v.logo} alt={v.logoAlt} name={v.name} theme={v.theme} />
          </li>
        ))}
      </ul>
    </section>
  );
}
