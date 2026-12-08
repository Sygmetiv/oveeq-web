import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { DigitalServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, SvCta } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import ArchDiagram from "./ArchDiagram";
import UseCaseTabs from "./UseCaseTabs";

type Sec = { label: string; title: string; lead?: string };
function Head({ s, id }: { s: Sec; id: string }) {
  return (
    <header className="dg-head">
      <div className="dg-head-label"><span className="dg-dot" aria-hidden="true" />{s.label}</div>
      <h2 className="dg-title" id={id}>{s.title}</h2>
      {s.lead && <p className="dg-lead">{s.lead}</p>}
    </header>
  );
}

/**
 * Digital service page, "connected platform":
 * hero → use cases (tabs, accordion on phones) → architecture diagram → capability bento → integrations and platforms → adoption steps → FAQ → call to action → previous / next.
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
      <section className="sv-section dg-sec" aria-labelledby="dg-uc-t">
        <div className="sv-wrap">
          <Head s={t.sections.useCases} id="dg-uc-t" />
          <UseCaseTabs items={b.useCases} ariaLabel={t.tabsAria} chipsAria={t.chipsAria} />
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-arch-t">
        <div className="sv-wrap">
          <Head s={t.sections.architecture} id="dg-arch-t" />
          <ArchDiagram locale={locale} arch={b.architecture} />
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-cap-t">
        <div className="sv-wrap">
          <Head s={t.sections.capabilities} id="dg-cap-t" />
          <ul className="dg-bento dg-caps" data-count={b.capabilities.length}>
            {b.capabilities.map((c, i) => (
              <li className="dg-tile" key={c.title}>
                <span className="dg-tile-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="dg-tile-title">{c.title}</h3>
                <p className="dg-tile-text">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-int-t">
        <div className="sv-wrap">
          <Head s={t.sections.integrations} id="dg-int-t" />
          <ul className="dg-chips dg-chips-lg" aria-label={t.chipsAria}>
            {b.integrations.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <VendorTiles prefix="dg" vendors={vendors} locale={locale} />
        </div>
      </section>
      <section className="sv-section dg-sec" aria-labelledby="dg-adopt-t">
        <div className="sv-wrap">
          <Head s={t.sections.adoption} id="dg-adopt-t" />
          <ol className="dg-steps" aria-label={t.adoptAria}>
            {b.adoptionPath.map((s, i) => (
              <li className="dg-step" key={s.title}>
                <span className="dg-step-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="dg-step-title"><span className="sv-sr">{t.step} {i + 1}: </span>{s.title}</h3>
                <p className="dg-step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {service.faq && (
        <section className="sv-section dg-sec" aria-labelledby="dg-faq-t">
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
