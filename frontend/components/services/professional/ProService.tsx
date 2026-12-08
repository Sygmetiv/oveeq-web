import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref, servicePath } from "@/lib/content/links";
import type { ProfessionalServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, SvCta } from "../shared/Shell";
import SpyList from "./SpyList";

const Doc = () => (
  <svg className="pro-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Tick = () => (
  <svg className="pro-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 12.5l2.7 2.7L16 9.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Professional service page, "consulting playbook": hero → a story layout with a sticky contents list and the right column
 * (challenge, approach, phases, deliverables, what we need from you, outcomes, related services, FAQ) → call to action → previous / next.
 * Service-specific text comes from the service object; section headings come from the dictionary.
 */
export default function ProService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const b = service.blocks as ProfessionalServiceBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.pro;
  const related = b.relatedServices.flatMap((slug) => siblings.find((s) => s.slug === slug) ?? []);
  const toc = [
    { id: "challenge", label: t.toc.challenge },
    { id: "approach", label: t.toc.approach },
    { id: "phases", label: t.toc.phases },
    { id: "deliverables", label: t.toc.deliverables },
    { id: "need", label: t.toc.need },
    { id: "outcomes", label: t.toc.outcomes },
    { id: "related", label: t.toc.related },
    ...(service.faq ? [{ id: "faq", label: t.toc.faq }] : []),
  ];
  const head = (key: keyof typeof t.sections, id: string) => (
    <div className="pro-s-head">
      <div className="pro-head-label"><span className="pro-rule" aria-hidden="true" />{t.sections[key].label}</div>
      <h2 className="pro-s-title" id={id}>{t.sections[key].title}</h2>
    </div>
  );
  return (
    <>
      <ServiceHero
        template="professional"
        hero={service.hero}
        art={service.art}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        secondary={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: format(dict.hero.allOf, { pillar: pillar.name }) }}
      />
      <div className="sv-section pro-story-wrap">
        <div className="sv-wrap pro-story">
          <aside className="pro-aside">
            <SpyList items={toc} ariaLabel={t.toc.aria} />
          </aside>
          <div className="pro-main">
            <section className="pro-block" id="challenge" aria-labelledby="pro-challenge-t">
              {head("challenge", "pro-challenge-t")}
              {b.challenge.map((p) => <p className="pro-p" key={p}>{p}</p>)}
            </section>
            <section className="pro-block" id="approach" aria-labelledby="pro-approach-t">
              {head("approach", "pro-approach-t")}
              <p className="pro-p pro-p-lead">{b.approach}</p>
            </section>
            <section className="pro-block" id="phases" aria-labelledby="pro-phases-t">
              {head("phases", "pro-phases-t")}
              <ol className="pro-phases">
                {b.phases.map((p, i) => (
                  <li className="pro-pcard" key={p.title}>
                    <span className="pro-pcard-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div className="pro-pcard-body">
                      <h3 className="pro-pcard-title"><span className="sv-sr">{t.phase} {i + 1}: </span>{p.title}</h3>
                      <ul className="pro-dash">{p.activities.map((a) => <li key={a}>{a}</li>)}</ul>
                      <p className="pro-output"><span className="pro-output-label">{t.output}</span>{p.output}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="pro-block" id="deliverables" aria-labelledby="pro-del-t">
              {head("deliverables", "pro-del-t")}
              <ul className="pro-checks pro-checks-2">{b.deliverables.map((d) => <li key={d}><Doc /><span>{d}</span></li>)}</ul>
            </section>
            <section className="pro-block" id="need" aria-labelledby="pro-need-t">
              {head("need", "pro-need-t")}
              <ul className="pro-checks">{b.needFromYou.map((d) => <li key={d}><Tick /><span>{d}</span></li>)}</ul>
            </section>
            <section className="pro-block" id="outcomes" aria-labelledby="pro-out-t">
              {head("outcomes", "pro-out-t")}
              <ul className="pro-outcomes">{b.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            </section>
            <section className="pro-block" id="related" aria-labelledby="pro-rel-t">
              {head("related", "pro-rel-t")}
              <ul className="pro-related">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${locale}${servicePath(s)}`} className="pro-rel-card">
                      <span className="pro-rel-name">{s.name}</span>
                      <span className="pro-rel-text">{s.summary}</span>
                      <span className="pro-rel-go" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            {service.faq && (
              <section className="pro-block" id="faq" aria-labelledby="pro-faq-t">
                {head("faq", "pro-faq-t")}
                {/* TODO(client): approve every answer, then set faq.verified in the service file */}
                <Faq prefix="pro" id="pro-faq" faq={service.faq} locale={locale} />
              </section>
            )}
          </div>
        </div>
      </div>
      <SvCta template="professional" locale={locale} cta={service.cta} topic={service.name} />
      <ServicePager template="professional" locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </>
  );
}
