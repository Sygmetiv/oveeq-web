import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { HardwareServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";
import HwSlots from "./HwSlots";

/**
 * Hardware & Infrastructure service page, "engineering spec sheet":
 * hero → spec sheet (sticky title block + specification table) → sizing questions → typical environments → delivery path →
 * related technology → FAQ → call to action → previous / next.
 * Service-specific text comes from the service object; section headings and table labels come from the dictionary.
 */
export default async function HardwareService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const b = service.blocks as HardwareServiceBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.hw;
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  const total = 6;
  const code = (n: number) => `${b.code}.${n}`;
  const head = (n: number, key: "spec" | "sizing" | "env" | "path" | "tech" | "faq", id: string) => (
    <SvHead template="hardware" locale={locale} label={t[key].label} title={t[key].title} paragraph={t[key].lead} index={n} total={total} code={code(n)} id={id} />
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
      <section className="sv-section hw-sec" id="spec" aria-labelledby="hw-spec-title">
        <div className="sv-wrap">
          {head(1, "spec", "hw-spec-title")}
          <div className="hw-spec-layout">
            <aside className="hw-titlecard" aria-label={service.name}>
              <dl>
                <div><dt>{t.code}</dt><dd className="hw-tc-code">{b.code}</dd></div>
                <div><dt>{t.category}</dt><dd>{pillar.name}</dd></div>
                <div>
                  <dt>{t.appliesTo}</dt>
                  <dd>
                    <ul>{b.appliesTo.map((a) => <li key={a}>{a}</li>)}</ul>
                  </dd>
                </div>
              </dl>
            </aside>
            <table className="hw-spec">
              <caption className="sv-sr">{t.spec.tableAria}</caption>
              <thead>
                <tr>
                  <th scope="col">{t.spec.item}</th>
                  <th scope="col">{t.spec.look}</th>
                  <th scope="col">{t.spec.options}</th>
                </tr>
              </thead>
              <tbody>
                {b.specs.map((r) => (
                  <tr key={r.item}>
                    <th scope="row" data-label={t.spec.item}>{r.item}</th>
                    <td data-label={t.spec.look}>{r.look}</td>
                    <td data-label={t.spec.options}>
                      <ul className="hw-chips">{r.options.map((o) => <li key={o}>{o}</li>)}</ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sv-section hw-sec hw-sec-alt" id="sizing" aria-labelledby="hw-sizing-title">
        <div className="sv-wrap">
          {head(2, "sizing", "hw-sizing-title")}
          <ol className="hw-checks">
            {b.sizingQuestions.map((q, i) => (
              <li key={q}>
                <span className="hw-check-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="hw-check-q">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section hw-sec" id="environments" aria-labelledby="hw-env-title">
        <div className="sv-wrap">
          {head(3, "env", "hw-env-title")}
          <ul className="hw-tiles">
            {b.environments.map((e, i) => (
              <li className="hw-tile" key={e.title}>
                <span className="hw-tile-tag" aria-hidden="true">{`ENV-${String.fromCharCode(65 + i)}`}</span>
                <h3 className="hw-tile-title">{e.title}</h3>
                <p className="hw-tile-text">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section hw-sec hw-sec-alt" id="path" aria-labelledby="hw-path-title">
        <div className="sv-wrap">
          {head(4, "path", "hw-path-title")}
          <HwSlots steps={b.deliveryPath} />
        </div>
      </section>
      <section className="sv-section hw-sec" id="technology" aria-labelledby="hw-tech-title">
        <div className="sv-wrap">
          {head(5, "tech", "hw-tech-title")}
          {/* TODO(client): confirm the technology brands listed for this service */}
          <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
        </div>
      </section>
      {service.faq && (
        <section className="sv-section hw-sec hw-sec-alt" id="faq" aria-labelledby="hw-faq-title">
          <div className="sv-wrap">
            {head(6, "faq", "hw-faq-title")}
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
