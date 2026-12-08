import { quoteHref } from "@/lib/content/links";
import type { HardwarePillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/content/dictionary";
import ServiceHero from "../shared/ServiceHero";
import { SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import HwRack from "./HwRack";
import HwSlots from "./HwSlots";

/**
 * Hardware & Infrastructure pillar page, "engineering spec sheet":
 * hero → rack elevation index → specify, source, supply → from requirement to rack → technology we work with → closing call to action.
 * All text comes from the pillar object (content/services/pillars.ts); the vendor logos come from the content provider.
 */
export default async function HardwarePillar({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as HardwarePillarBlocks;
  const t = getDictionary(locale).services;
  const vendors = await getVendorTiles(pillar.relatedVendors, locale);
  const total = 4;
  return (
    <>
      <ServiceHero
        template="hardware"
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#rack", label: t.hero.viewServices }}
      />
      <section className="sv-section hw-sec" id="rack" aria-labelledby="hw-rack-title">
        <div className="sv-wrap">
          <SvHead template="hardware" locale={locale} label={b.rackIndex.label} title={b.rackIndex.title} paragraph={b.rackIndex.paragraph} index={1} total={total} id="hw-rack-title" />
          <HwRack locale={locale} bays={b.rackIndex.bays} services={services} />
        </div>
      </section>
      <section className="sv-section hw-sec hw-sec-alt" id="supply" aria-labelledby="hw-supply-title">
        <div className="sv-wrap">
          <SvHead template="hardware" locale={locale} label={b.specify.label} title={b.specify.title} paragraph={b.specify.paragraph} index={2} total={total} id="hw-supply-title" />
          <ol className="hw-cols">
            {b.specify.columns.map((c, i) => (
              <li className="hw-col" key={c.title}>
                <span className="hw-col-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="hw-col-title">{c.title}</h3>
                <p className="hw-col-text">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section hw-sec" id="path" aria-labelledby="hw-path-title">
        <div className="sv-wrap">
          <SvHead template="hardware" locale={locale} label={b.path.label} title={b.path.title} paragraph={b.path.paragraph} index={3} total={total} id="hw-path-title" />
          <HwSlots steps={b.path.steps} />
        </div>
      </section>
      {/* TODO(client): confirm which Infrastructure brands are shown here (see content/services/pillars.ts) */}
      <section className="sv-section hw-sec hw-sec-alt" id="technology" aria-labelledby="hw-tech-title">
        <div className="sv-wrap">
          <SvHead template="hardware" locale={locale} label={b.technology.label} title={b.technology.title} paragraph={b.technology.paragraph} index={4} total={total} id="hw-tech-title" />
          <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
        </div>
      </section>
      <SvCta template="hardware" locale={locale} cta={pillar.cta} topic={pillar.name} />
    </>
  );
}
