import Link from "next/link";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { ProfessionalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { SvCta, SvHead } from "../shared/Shell";

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Professional Services pillar page, "consulting playbook":
 * hero → service lineup (editorial index) → how an engagement runs (two lanes) → ways to work with us → FAQ → closing call to action.
 * All text comes from the pillar object (content/services/pillars.ts) and the services; UI labels come from the dictionary.
 */
export default function ProPillar({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as ProfessionalPillarBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.pro;
  return (
    <>
      <ServiceHero
        template="professional"
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#lineup", label: dict.hero.viewServices }}
      />
      <section className="sv-section pro-sec" id="lineup" aria-labelledby="pro-lineup-title">
        <div className="sv-wrap">
          <SvHead template="professional" locale={locale} label={b.lineup.label} title={b.lineup.title} paragraph={b.lineup.paragraph} id="pro-lineup-title" />
          <ol className="pro-lineup" aria-label={t.lineupAria}>
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/${locale}${servicePath(s)}`} className="pro-row">
                  <span className="pro-row-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pro-row-main">
                    <span className="pro-row-title">{s.name}</span>
                    <span className="pro-row-line">{s.summary}</span>
                    <span className="pro-row-more" aria-hidden="true"><span>{s.hero.paragraph}</span></span>
                  </span>
                  <span className="pro-row-go"><span className="sv-sr">{t.viewService}</span><Arrow /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section pro-sec pro-sec-white" id="engagement" aria-labelledby="pro-eng-title">
        <div className="sv-wrap">
          <SvHead template="professional" locale={locale} label={b.engagement.label} title={b.engagement.title} paragraph={b.engagement.paragraph} id="pro-eng-title" />
          <ol className="pro-lanes" aria-label={t.lane.aria}>
            {b.engagement.phases.map((p, i) => (
              <li className="pro-phase" key={p.title}>
                <div className="pro-phase-head">
                  <span className="pro-phase-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="pro-phase-title">{p.title}</h3>
                </div>
                <div className="pro-lane pro-lane-you">
                  <div className="pro-lane-label">{t.lane.you}</div>
                  <ul>{p.you.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="pro-lane pro-lane-oveeq">
                  <div className="pro-lane-label">{t.lane.oveeq}</div>
                  <ul>{p.oveeq.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section pro-sec" id="models" aria-labelledby="pro-models-title">
        <div className="sv-wrap">
          <SvHead template="professional" locale={locale} label={b.engagementModels.label} title={b.engagementModels.title} paragraph={b.engagementModels.paragraph} id="pro-models-title" />
          <ul className="pro-models">
            {b.engagementModels.models.map((m, i) => (
              <li className="pro-model" key={m.title}>
                <span className="pro-model-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="pro-model-title">{m.title}</h3>
                <p className="pro-model-text">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section pro-sec pro-sec-white" id="faq" aria-labelledby="pro-faq-title">
        <div className="sv-wrap">
          <SvHead template="professional" locale={locale} label={t.faq.label} title={t.faq.title} paragraph={t.faq.lead} id="pro-faq-title" />
          {/* TODO(client): approve every answer, then set blocks.faq.verified in content/services/pillars.ts */}
          <Faq prefix="pro" id="pro-faq" faq={b.faq} locale={locale} />
        </div>
      </section>
      <SvCta template="professional" locale={locale} cta={pillar.cta} topic={pillar.name} />
    </>
  );
}
