import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { DigitalServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceArt from "@/components/services/ServiceArt";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import ArchDiagram from "./ArchDiagram";

type Sec = { label: string; title: string; lead?: string };
function Head({ s, id, dark = false, center = false }: { s: Sec; id: string; dark?: boolean; center?: boolean }) {
  return <SvHead label={s.label} title={s.title} paragraph={s.lead} id={id} dark={dark} center={center} />;
}

/**
 * Digital service page, "showcase":
 * hero → use cases as alternating illustration panels → architecture diagram on a navy band → capability cards → integrations and platforms → adoption path → FAQ → call to action → previous / next.
 * Service-specific text comes from the service object; section headings come from the dictionary.
 */
export default async function DgService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const b = service.blocks as DigitalServiceBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.dg;
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  return (
    <>
      <ServiceHero
        template="digital"
        hero={service.hero}
        art={service.art}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        secondary={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: format(dict.hero.allOf, { pillar: pillar.name }) }}
      />
      <section className="sv-section dg-sec" aria-labelledby="dg-uc-t" data-nav="light">
        <div className="sv-wrap">
          <Head s={t.sections.useCases} id="dg-uc-t" />
          <ul className="dg-feats dg-cases" aria-label={t.tabsAria}>
            {b.useCases.map((u, i) => (
              <li className="dg-feat" key={u.title} data-tint={i % 3}>
                <div className="dg-feat-art"><ServiceArt name={service.art} /></div>
                <div className="dg-feat-body">
                  <span className="dg-feat-no" aria-hidden="true">{i + 1}</span>
                  <h3 className="dg-feat-title">{u.title}</h3>
                  <p className="dg-feat-text">{u.story}</p>
                  <ul className="dg-chips" aria-label={t.chipsAria}>{u.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section dg-band" aria-labelledby="dg-arch-t" data-nav="dark">
        <div className="sv-wrap">
          <Head s={t.sections.architecture} id="dg-arch-t" dark center />
          <ArchDiagram locale={locale} arch={b.architecture} />
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-cap-t" data-nav="light">
        <div className="sv-wrap">
          <Head s={t.sections.capabilities} id="dg-cap-t" />
          <ul className="dg-caps" data-count={b.capabilities.length}>
            {b.capabilities.map((c, i) => (
              <li className="dg-cap" key={c.title}>
                <span className="dg-cap-no" aria-hidden="true">{i + 1}</span>
                <h3 className="dg-cap-title">{c.title}</h3>
                <p className="dg-cap-text">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section dg-sec dg-sec-tint" aria-labelledby="dg-int-t" data-nav="light">
        <div className="sv-wrap">
          <Head s={t.sections.integrations} id="dg-int-t" />
          <ul className="dg-chips dg-chips-lg" aria-label={t.chipsAria}>
            {b.integrations.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <VendorTiles prefix="dg" vendors={vendors} locale={locale} />
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-adopt-t" data-nav="light">
        <div className="sv-wrap">
          <Head s={t.sections.adoption} id="dg-adopt-t" />
          <ol className="dg-steps" aria-label={t.adoptAria}>
            {b.adoptionPath.map((s, i) => (
              <li className="dg-step" key={s.title}>
                <span className="dg-step-no" aria-hidden="true">{i + 1}</span>
                <h3 className="dg-step-title"><span className="sv-sr">{t.step} {i + 1}: </span>{s.title}</h3>
                <p className="dg-step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {service.faq && (
        <section className="sv-section dg-sec dg-sec-tint" aria-labelledby="dg-faq-t" data-nav="light">
          <div className="sv-wrap">
            <Head s={t.sections.faq} id="dg-faq-t" />
            {/* TODO(client): approve every answer, then set faq.verified in the service file */}
            <Faq prefix="dg" id="dg-faq" faq={service.faq} locale={locale} />
          </div>
        </section>
      )}
      <SvCta template="digital" locale={locale} cta={service.cta} topic={service.name} />
      <ServicePager template="digital" locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </>
  );
}
