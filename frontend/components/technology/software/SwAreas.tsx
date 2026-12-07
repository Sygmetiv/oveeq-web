import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import SoftwareTour from "./SoftwareTour";
import SwSectionHead from "./SwSectionHead";

/** Section 2: the platform areas as a tabbed product tour (accordion on phones). Heading text is shared dictionary text; the areas are vendor data. */
export default function SwAreas({ id, families, vendorName, locale, dict }: { id: string; families: NonNullable<Vendor["productFamilies"]>; vendorName: string; locale: string; dict: Dictionary }) {
  return (
    <section className="sw-sec sw-sec-tint" id={id} data-nav="light">
      <SwSectionHead icon="cloud-services" eyebrow={dict.families.eyebrow} title={dict.families.title} accent={`${vendorName}.`} lead={dict.families.lead} />
      <SoftwareTour
        label={format(dict.software.tour.aria, { vendor: vendorName })}
        windowTitle={dict.software.tour.windowTitle}
        cta={dict.software.tour.cta}
        items={families.map((f) => ({ slug: f.slug, title: f.title, text: f.text, icon: f.icon, tags: f.tags, image: f.image, href: quoteHref(locale, `${vendorName} ${f.title}`) }))}
      />
    </section>
  );
}
