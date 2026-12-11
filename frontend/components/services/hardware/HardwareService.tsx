import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { HardwareServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import ComposedBody from "../sections/ComposedBody";
import HwSteps from "./HwSteps";

/**
 * Hardware & Infrastructure service page, "detail":
 * hero → what we specify (rounded feature cards) → sizing questions →
 * typical environments → delivery path on a navy band → related technology → FAQ → call to action → previous / next.
 * Service-specific text comes from the service object; section headings and labels come from the dictionary.
 */
export default async function HardwareService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  // A service with composed-page data (service.page) renders the shared section list instead of the spec layout.
  if (service.page) return <ComposedBody locale={locale} pillar={pillar} service={service} siblings={siblings} />;
  const b = service.blocks as HardwareServiceBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.hw;
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  const head = (key: "spec" | "sizing" | "env" | "path" | "tech" | "faq", id: string, extra?: { dark?: boolean; center?: boolean }) => (
    <SvHead label={t[key].label} title={t[key].title} paragraph={t[key].lead} id={id} {...extra} />
  );
  return (
    <>
      <ServiceHero
        template="hardware"
        hero={service.hero}
        art={service.art}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        secondary={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: format(dict.hero.allOf, { pillar: pillar.name }) }}
      />
      <section className="sv-section hw-sec" id="spec" aria-labelledby="hw-spec-title" data-nav="light">
        <div className="sv-wrap">
          {head("spec", "hw-spec-title")}
          <ul className="hw-feats" aria-label={t.spec.tableAria}>
            {b.specs.map((r, i) => (
              <li className="hw-feat" key={r.item}>
                <span className="hw-feat-no" aria-hidden="true">{i + 1}</span>
                <h3 className="hw-feat-title">{r.item}</h3>
                <p className="hw-feat-text">{r.look}</p>
                <ul className="hw-chips" aria-label={t.spec.options}>{r.options.map((o) => <li key={o}>{o}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section hw-sec hw-sec-tint" id="sizing" aria-labelledby="hw-sizing-title" data-nav="light">
        <div className="sv-wrap">
          {head("sizing", "hw-sizing-title")}
          <ol className="hw-checks">
            {b.sizingQuestions.map((q, i) => (
              <li key={q}>
                <span className="hw-check-no" aria-hidden="true">{i + 1}</span>
                <span className="hw-check-q">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section hw-sec" id="environments" aria-labelledby="hw-env-title" data-nav="light">
        <div className="sv-wrap">
          {head("env", "hw-env-title")}
          <ul className="hw-tiles">
            {b.environments.map((e) => (
              <li className="hw-tile" key={e.title}>
                <h3 className="hw-tile-title">{e.title}</h3>
                <p className="hw-tile-text">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section hw-band" id="path" aria-labelledby="hw-path-title" data-nav="dark">
        <div className="sv-wrap">
          {head("path", "hw-path-title", { dark: true, center: true })}
          <HwSteps steps={b.deliveryPath} />
        </div>
      </section>
      <section className="sv-section hw-sec" id="technology" aria-labelledby="hw-tech-title" data-nav="light">
        <div className="sv-wrap">
          {head("tech", "hw-tech-title")}
          {/* TODO(client): confirm the technology brands listed for this service */}
          <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
        </div>
      </section>
      {service.faq && (
        <section className="sv-section hw-sec hw-sec-tint" id="faq" aria-labelledby="hw-faq-title" data-nav="light">
          <div className="sv-wrap">
            {head("faq", "hw-faq-title")}
            {/* TODO(client): approve every answer, then set faq.verified in the service file */}
            <Faq prefix="hw" id="hw-faq" faq={service.faq} locale={locale} />
          </div>
        </section>
      )}
      <SvCta template="hardware" locale={locale} cta={service.cta} topic={service.name} />
      <ServicePager template="hardware" locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </>
  );
}
