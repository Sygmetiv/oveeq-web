import MobileSnapRow from "../shared/MobileSnapRow";
import Link from "next/link";
import ServiceArt from "@/components/services/ServiceArt";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { HardwarePillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import ServiceHero from "../shared/ServiceHero";
import { SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import HwSteps from "./HwSteps";

const Arrow = () => (
  <svg className="sv-btn-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Hardware & Infrastructure pillar page, "showroom" (light):
 * hero → the six services as oval cards → what we specify, source and supply (three panels) → delivery path on a navy band →
 * technology brands as soft tiles → closing banner. All text comes from the pillar object (content/services/pillars.ts).
 */
export default async function HardwarePillar({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as HardwarePillarBlocks;
  const t = getDictionary(locale).services;
  const vendors = await getVendorTiles(pillar.relatedVendors, locale);
  const items = b.rackIndex.bays.flatMap((x) => services.find((s) => s.slug === x.serviceSlug) ?? []);
  return (
    <>
      <ServiceHero
        template="hardware"
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#services", label: t.hero.viewServices }}
      />
      <section className="sv-section hw-sec hw-sec-tint" id="services" aria-labelledby="hw-rack-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={b.rackIndex.label} title={b.rackIndex.title} paragraph={b.rackIndex.paragraph} id="hw-rack-title" />
          <ul className="hw-cards" aria-label={t.hw.indexAria}>
            {items.map((s) => (
              <li key={s.slug}>
                <Link href={`/${locale}${servicePath(s)}`} className="hw-card">
                  <span className="hw-card-art"><ServiceArt name={s.art} /></span>
                  <span className="hw-card-name">{s.name}</span>
                  <span className="hw-card-text">{s.summary}</span>
                  <span className="hw-card-go">{t.hw.viewSpec}<Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section hw-sec" id="supply" aria-labelledby="hw-supply-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={b.specify.label} title={b.specify.title} paragraph={b.specify.paragraph} id="hw-supply-title" />
          <MobileSnapRow as="ol" className="hw-panels" label={b.specify.title} labels={{ prev: t.sec.carouselPrev, next: t.sec.carouselNext }} autoAdvance={4500}>
            {b.specify.columns.map((c, i) => (
              <li className="hw-panel" key={c.title}>
                <span className="hw-panel-no" aria-hidden="true">{i + 1}</span>
                <h3 className="hw-panel-title">{c.title}</h3>
                <p className="hw-panel-text">{c.text}</p>
              </li>
            ))}
          </MobileSnapRow>
        </div>
      </section>
      <section className="sv-section hw-band" id="path" aria-labelledby="hw-path-title" data-nav="dark">
        <div className="sv-wrap">
          <SvHead dark center label={b.path.label} title={b.path.title} paragraph={b.path.paragraph} id="hw-path-title" />
          <HwSteps steps={b.path.steps} />
        </div>
      </section>
      {/* TODO(client): confirm which Infrastructure brands are shown here (see content/services/pillars.ts) */}
      <section className="sv-section hw-sec hw-sec-tint" id="technology" aria-labelledby="hw-tech-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={b.technology.label} title={b.technology.title} paragraph={b.technology.paragraph} id="hw-tech-title" />
          <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
        </div>
      </section>
      <SvCta template="hardware" locale={locale} cta={pillar.cta} topic={pillar.name} merged />
    </>
  );
}
