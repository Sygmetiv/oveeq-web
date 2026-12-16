import Link from "next/link";
import type { ReactNode } from "react";
import PillButton from "@/components/technology/shared/PillButton";
import PillCta from "@/components/technology/shared/PillCta";
import { getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref, servicePath } from "@/lib/content/links";
import type { ProfessionalServiceBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { PRO_PANEL_ICONS } from "../art/ProSetIcons";
import JourneyNode from "../journey/JourneyNode";
import JourneyThread from "../journey/JourneyThread";
import SectionArt from "../sections/SectionArt";
import Faq from "../shared/Faq";
import MobileSnapRow from "../shared/MobileSnapRow";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager, splitAccent } from "../shared/Shell";
import { proLayout } from "./proLayout";
import SpyList from "./SpyList";

const Doc = () => (
  <svg className="pro-ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" fill="currentColor" opacity="0.22" /><path d="M14 3v4h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.500 12h7M8.500 16h5" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" /></svg>
);
const Tick = () => (
  <svg className="pro-ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * Professional service page, "the connected journey". One data template, three layouts (design only, see proLayout.ts):
 *  A  tab bar: dark hero, sticky pill tabs, a connected four-step track, deliverable cards, related snap row
 *  B  story: a sticky summary card beside chapters joined by a vertical thread, outcome cards
 *  C  showcase: alternating illustration / text panels on the thread, a "what you get" bento, a checklist panel
 * All three share the dark hero, the blue thread, the FAQ and the closing banner. Text comes from the service object; headings from the dictionary.
 */
export default function ProService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const b = service.blocks as ProfessionalServiceBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.pro;
  const nav = { prev: dict.sec.carouselPrev, next: dict.sec.carouselNext };
  const layout = proLayout(service.slug);
  const related = b.relatedServices.flatMap((slug) => siblings.find((s) => s.slug === slug) ?? []);
  const quote = quoteHref(locale, service.name);

  const head = (key: keyof typeof t.sections, id: string, dark = false) => {
    const [before, accent] = splitAccent(t.sections[key].title);
    return (
      <div className={`pro-s-head${dark ? " pro-s-head-dark" : ""}`}>
        <h2 className="pro-s-title sv-title" id={id}>{before}<span className="sv-title-accent">{accent}</span></h2>
      </div>
    );
  };

  /* ----- shared blocks ----- */
  const challenge = (
    <>{b.challenge.map((p) => <p className="pro-p" key={p}>{p}</p>)}</>
  );
  const stepItems = b.phases.map((p, i) => (
    <li className="pro-step" key={p.title}>
      <div className="pro-step-head"><JourneyNode n={i + 1} /><h3 className="pro-step-title"><span className="sv-sr">{t.phase} {i + 1}: </span>{p.title}</h3></div>
      <ul className="pro-step-list">{p.activities.map((a) => <li key={a}><Tick />{a}</li>)}</ul>
      <p className="pro-output"><span className="pro-output-label">{t.output}</span>{p.output}</p>
    </li>
  ));
  const delivers = (
    <ul className="pro-deliver">{b.deliverables.map((d, i) => <li className={`pro-deliver-item${i === 0 ? " is-first" : ""}`} key={d}><span className="pro-deliver-ico"><Doc /></span><span>{d}</span></li>)}</ul>
  );
  const need = <ul className="pro-checks">{b.needFromYou.map((d) => <li key={d}><Tick /><span>{d}</span></li>)}</ul>;
  const outcomes = <ul className="pro-outcomes">{b.outcomes.map((o) => <li key={o}><Tick />{o}</li>)}</ul>;
  const relatedBlock = (
    <section className="pro-block" id="related" aria-labelledby="pro-rel-t">
      {head("related", "pro-rel-t")}
      <MobileSnapRow className="pro-related" label={t.sections.related.title} labels={nav}>
        {related.map((s) => (
          <li key={s.slug}>
            <Link href={`/${locale}${servicePath(s)}`} className="pro-rel-card">
              <span className="pro-rel-name">{s.name}</span>
              <span className="pro-rel-text">{s.summary}</span>
              <span className="pro-rel-go" aria-hidden="true"><Arrow /></span>
            </Link>
          </li>
        ))}
      </MobileSnapRow>
    </section>
  );
  const faqBlock = service.faq && (
    <section className="pro-block" id="faq" aria-labelledby="pro-faq-t">
      {head("faq", "pro-faq-t")}
      {/* TODO(client): approve every answer, then set faq.verified in the service file */}
      <Faq prefix="pro" id="pro-faq" faq={service.faq} locale={locale} collapsed />
    </section>
  );
  const wrap = (children: ReactNode, cls = "") => (
    <div className={`sv-section pro-body pro-body-${layout} ${cls}`.trim()} data-nav="light"><div className="sv-wrap">{children}</div></div>
  );

  let body: ReactNode;
  if (layout === "A") {
    const tabs = [
      { id: "overview", label: t.tabs.overview },
      { id: "phases", label: t.tabs.approach },
      { id: "deliverables", label: t.tabs.deliverables },
      ...(service.faq ? [{ id: "faq", label: t.tabs.faq }] : []),
    ];
    body = (
      <>
        <div className="pro-tabbar" data-nav="light"><div className="sv-wrap"><SpyList items={tabs} ariaLabel={t.tabs.aria} /></div></div>
        {wrap(
          <div className="pro-main">
            <section className="pro-block pro-ov" id="overview" aria-labelledby="pro-challenge-t">
              <div className="pro-ov-card">{head("challenge", "pro-challenge-t")}{challenge}</div>
              <div className="pro-ov-card pro-ov-dark">{head("approach", "pro-approach-t", true)}<p className="pro-p pro-p-lead">{b.approach}</p></div>
            </section>
            <section className="pro-block jr-host" id="phases" aria-labelledby="pro-phases-t">
              {head("phases", "pro-phases-t")}
              <div className="pro-track"><JourneyThread axis="x" /><MobileSnapRow as="ol" className="pro-steps pro-steps-row" label={t.sections.phases.title} labels={nav}>
                {stepItems}
              </MobileSnapRow></div>
            </section>
            <section className="pro-block" id="deliverables" aria-labelledby="pro-del-t">
              {head("deliverables", "pro-del-t")}
              {delivers}
              <div className="pro-pair">
                <div className="pro-card" id="need"><h3 className="pro-card-title">{t.sections.need.title}</h3>{need}</div>
                <div className="pro-card pro-card-dark" id="outcomes"><h3 className="pro-card-title">{t.sections.outcomes.title}</h3>{outcomes}</div>
              </div>
            </section>
            {relatedBlock}
            {faqBlock}
          </div>,
        )}
      </>
    );
  } else if (layout === "B") {
    body = wrap(
      <div className="pro-story">
        <aside className="pro-aside" aria-label={t.glance}>
          <div className="pro-glance">
            <h2 className="pro-glance-title">{t.glance}</h2>
            <p className="pro-glance-text">{service.summary}</p>
            <ul className="pro-glance-stats">{service.hero.stats.map((s) => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}</ul>
            <PillButton href={quote} variant="primary" className="pro-glance-cta">{service.cta.button} <span aria-hidden="true">→</span></PillButton>
          </div>
        </aside>
        <div className="pro-main">
          <section className="pro-block pro-panel" id="challenge" aria-labelledby="pro-challenge-t">
            {head("challenge", "pro-challenge-t")}{challenge}
            <div className="pro-panel-split">{head("approach", "pro-approach-t")}<p className="pro-p pro-p-lead">{b.approach}</p></div>
          </section>
          <section className="pro-block jr-host pro-chapters" id="phases" aria-labelledby="pro-phases-t">
            {head("phases", "pro-phases-t")}
            <div className="pro-chapters-list"><JourneyThread /><MobileSnapRow as="ol" className="pro-steps pro-steps-col" label={t.sections.phases.title} labels={nav}>{stepItems}</MobileSnapRow></div>
          </section>
          <div className="pro-pair">
            <section className="pro-card" id="deliverables" aria-labelledby="pro-del-t">{head("deliverables", "pro-del-t")}<ul className="pro-checks">{b.deliverables.map((d) => <li key={d}><Doc /><span>{d}</span></li>)}</ul></section>
            <section className="pro-card" id="need" aria-labelledby="pro-need-t">{head("need", "pro-need-t")}{need}</section>
          </div>
          <section className="pro-block pro-results" id="outcomes" aria-labelledby="pro-out-t">{head("outcomes", "pro-out-t", true)}{outcomes}</section>
          {relatedBlock}
          {faqBlock}
        </div>
      </div>,
    );
  } else {
    body = wrap(
      <div className="pro-main pro-show">
        <div className="pro-duo jr-host">
          <JourneyThread className="pro-duo-line" />
          <section className="pro-panelrow" id="challenge" aria-labelledby="pro-challenge-t">
            <div className="pro-panelrow-art"><SectionArt className="pro-panelrow-ico" icon={PRO_PANEL_ICONS[0]} viewBox="0 0 160 130" /></div>
            <JourneyNode n={1} />
            <div className="pro-panelrow-text">{head("challenge", "pro-challenge-t")}{challenge}</div>
          </section>
          <section className="pro-panelrow pro-panelrow-rev" id="approach" aria-labelledby="pro-approach-t">
            <div className="pro-panelrow-art"><SectionArt className="pro-panelrow-ico" icon={PRO_PANEL_ICONS[1]} viewBox="0 0 160 130" /></div>
            <JourneyNode n={2} />
            <div className="pro-panelrow-text">{head("approach", "pro-approach-t")}<p className="pro-p pro-p-lead">{b.approach}</p></div>
          </section>
        </div>
        <section className="pro-block" id="phases" aria-labelledby="pro-phases-t">
          {head("phases", "pro-phases-t")}
          <MobileSnapRow as="ol" className="pro-steps pro-steps-grid" label={t.sections.phases.title} labels={nav}>
            {stepItems}
          </MobileSnapRow>
        </section>
        <section className="pro-block" id="deliverables" aria-labelledby="pro-del-t">{head("deliverables", "pro-del-t")}<ul className="pro-bento">{b.deliverables.map((d, i) => <li className={`pro-bento-item${i === 0 ? " is-feat" : ""}`} key={d}><span className="pro-deliver-ico"><Doc /></span><span>{d}</span></li>)}</ul></section>
        <section className="pro-block pro-compare" id="outcomes" aria-labelledby="pro-need-t">
          <div className="pro-compare-col"><h2 className="pro-card-title" id="pro-need-t">{t.sections.need.title}</h2>{need}</div>
          <div className="pro-compare-col pro-compare-dark"><h2 className="pro-card-title">{t.sections.outcomes.title}</h2>{outcomes}</div>
        </section>
        {relatedBlock}
        {faqBlock}
      </div>,
    );
  }

  return (
    <div className="jr">
      <ServiceHero
        template="professional"
        tone="dark"
        hero={service.hero}
        art={service.art}
        primary={{ href: quote, label: service.cta.button }}
        back={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: pillar.name }}
      />
      {body}
      <PillCta href={quote} tag={service.cta.tag} title={service.cta.title} button={service.cta.button} />
      <ServicePager template="professional" locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </div>
  );
}
