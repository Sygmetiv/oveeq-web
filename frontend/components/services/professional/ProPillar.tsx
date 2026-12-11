import Link from "next/link";
import ServiceArt from "@/components/services/ServiceArt";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { ProfessionalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { SvCta, SvHead } from "../shared/Shell";

const Arrow = () => (
  <svg className="sv-btn-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Professional Services pillar page, "journey" (warm, people-first):
 * hero → the services as a story timeline (numbered circles on a soft path, cards alternating sides) → how an engagement runs
 * (four phase cards, what you do and what OVEEQ does) → ways to work with us (three oval cards) → FAQ → closing banner.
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
      <section className="sv-section pro-sec" id="lineup" aria-labelledby="pro-lineup-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead center label={b.lineup.label} title={b.lineup.title} paragraph={b.lineup.paragraph} id="pro-lineup-title" />
          <ol className="pro-path" aria-label={t.lineupAria}>
            {services.map((s, i) => (
              <li className="pro-stop" key={s.slug}>
                <span className="pro-stop-no" aria-hidden="true">{i + 1}</span>
                <Link href={`/${locale}${servicePath(s)}`} className="pro-stop-card">
                  <span className="pro-stop-art"><ServiceArt name={s.art} /></span>
                  <span className="pro-stop-main">
                    <span className="pro-stop-title">{s.name}</span>
                    <span className="pro-stop-text">{s.summary}</span>
                    <span className="pro-stop-go">{t.viewService}<Arrow /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sv-section pro-sec pro-sec-tint" id="engagement" aria-labelledby="pro-eng-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={b.engagement.label} title={b.engagement.title} paragraph={b.engagement.paragraph} id="pro-eng-title" />
          <ol className="pro-phases-grid" aria-label={t.lane.aria}>
            {b.engagement.phases.map((p, i) => (
              <li className="pro-phase" key={p.title}>
                <div className="pro-phase-head">
                  <span className="pro-phase-no" aria-hidden="true">{i + 1}</span>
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
      <section className="sv-section pro-sec" id="models" aria-labelledby="pro-models-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead center label={b.engagementModels.label} title={b.engagementModels.title} paragraph={b.engagementModels.paragraph} id="pro-models-title" />
          <ul className="pro-models">
            {b.engagementModels.models.map((m, i) => (
              <li className="pro-model" key={m.title}>
                <span className="pro-model-no" aria-hidden="true">{i + 1}</span>
                <h3 className="pro-model-title">{m.title}</h3>
                <p className="pro-model-text">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sv-section pro-sec pro-sec-tint" id="faq" aria-labelledby="pro-faq-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={t.faq.label} title={t.faq.title} paragraph={t.faq.lead} id="pro-faq-title" />
          {/* TODO(client): approve every answer, then set blocks.faq.verified in content/services/pillars.ts */}
          <Faq prefix="pro" id="pro-faq" faq={b.faq} locale={locale} />
        </div>
      </section>
      <SvCta template="professional" locale={locale} cta={pillar.cta} topic={pillar.name} />
    </>
  );
}
