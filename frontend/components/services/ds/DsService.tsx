import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import { noBreak } from "@/components/technology/shared/nobreak";
import { format, getDictionary } from "@/lib/content/dictionary";
import { content } from "@/lib/content";
import { pillarPath, quoteHref, servicePath, vendorPath } from "@/lib/content/links";
import type { DeployHead, DeploySceneKey, DsPage, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { DEPLOY_ICONS } from "../art/DeployIcons";
import BrandCarousel from "../sections/BrandCarousel";
import Section from "../sections/Section";
import SectionArt from "../sections/SectionArt";
import ServiceFaq from "../sections/ServiceFaq";
import MobileSnapRow from "../shared/MobileSnapRow";
import { ServicePager, SvButton, SvHead } from "../shared/Shell";
import { getVendorTiles } from "../shared/vendors";
import { DsScreen, type DsScreenKind } from "./DsArt";
import DsIntegrationMap from "./DsIntegrationMap";
import { MiniWindow } from "./DsCategory";
import { FilterGrid, SituationBoard } from "./DsInteractive";

type Scene = Exclude<DeploySceneKey, "hero">;
const Art = ({ k, className = "dp-ico" }: { k: DeploySceneKey; className?: string }) => <SectionArt className={className} icon={DEPLOY_ICONS[k as Scene]} viewBox="0 0 160 130" />;
const Check = () => (
  <svg className="dp-check" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const asHead = (x: DeployHead) => ({ title: x.title, highlight: x.highlight, paragraph: x.paragraph });
const HERO_PHOTO: Record<string, { src: string; alt: string; width: number; height: number }> = {
  "cloud-services": { src: "/assets/services/ds-cloud-services-hero.jpg", alt: "A laptop showing a cloud connected to devices and servers, with a data centre behind", width: 1400, height: 788 },
  "cyber-software": { src: "/assets/services/ds-cyber-software-hero.jpg", alt: "A person typing on a laptop that shows a padlock inside a shield", width: 1400, height: 700 },
  collaboration: { src: "/assets/services/ds-collaboration-hero.jpg", alt: "A team in a meeting room on a video call with colleagues", width: 1400, height: 700 },
  "data-analytics": { src: "/assets/services/ds-data-analytics-hero.jpg", alt: "A person reviewing analytics dashboards and an AI screen on two monitors", width: 1400, height: 700 },
  "system-integration": { src: "/assets/services/ds-system-integration-hero.jpg", alt: "A person looking at a monitor showing connected business systems", width: 1400, height: 700 },
};
const SCREEN: Record<string, DsScreenKind> = { "cloud-services": "cloud", "cyber-software": "security", collaboration: "collab", "data-analytics": "analytics", "system-integration": "integration" };

function HeroScreen({ kind, label }: { kind: DsScreenKind; label: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className="sv-art ds-hero-art ds-hero-screen" role="img" aria-label={label}>
      <svg viewBox="0 0 240 170" focusable="false" aria-hidden="true"><DsScreen id={id} kind={kind} /></svg>
    </span>
  );
}

/**
 * Digital Solutions service pages (English only): ONE common template for all five services. Same sections, same order, same components;
 * only the data differs (`service.deploy` for the shared text, `service.ds` for paths, situations, filters and hero labels).
 * Section ids are the same on every page (the consistency check compares them):
 * hero, ds-strip, ds-overview, ds-services, ds-paths, ds-start, ds-process, ds-receive, ds-why, ds-sectors, faq, ds-close.
 */
export default async function DsService({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const d = service.deploy!;
  const x = service.ds as DsPage;
  const dict = getDictionary(locale).services;
  const t = dict.ds;
  const td = dict.deploy;
  const nav = { prev: dict.sec.carouselPrev, next: dict.sec.carouselNext };
  const quote = quoteHref(locale, service.name);
  const h = service.hero.headline;
  const kind = SCREEN[service.slug] ?? "cloud";

  const pillars = await content.getPillars(locale);
  const all = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  const related = d.related.slugs.flatMap((s) => bySlug.get(s) ?? []);
  const href = (s: Service) => `/${locale}${servicePath(s)}`;

  /* 2. platforms strip: a slim looping logo band, no heading */
  const strip = vendors.length > 0 && (
    <section className="sv-section hw-sec hw-sec-tint ds-strip" id="ds-strip" aria-label={td.brandsAria} data-nav="light">
      <div className="sv-wrap">
        <BrandCarousel region={td.brandsAria}>
          {vendors.map((v) => (
            <li className="sx-brand" key={v.slug}>
              <Link className="sx-brand-link" href={`/${locale}${vendorPath(v)}`} aria-label={format(dict.sec.exploreVendor, { name: v.name })}>
                <span className="sx-brand-logo"><Image src={v.logo.src} alt="" fill sizes="180px" style={{ objectFit: "contain" }} /></span>
              </Link>
            </li>
          ))}
        </BrandCarousel>
      </div>
    </section>
  );

  /* 3. quick answer: the oval callout and three small cards (System Integration also gets the integration map) */
  const quick = (
    <div className="ds-quick">
      <div className="ds-quick-copy">
        {d.why.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <aside className="dp-quick" aria-label={d.why.quick.label}>
          <Art k="quick" className="dp-quick-art" />
          <div><p className="dp-quick-label">{d.why.quick.label}</p><p className="dp-quick-q">{d.why.quick.question}</p><p className="dp-quick-a">{d.why.quick.answer}</p></div>
        </aside>
      </div>
      <div className="ds-quick-side">
        {x.integration && (
          <div className="ds-imap-card">
            <DsIntegrationMap core={x.integration.core} nodes={x.integration.nodes} label={t.integrationAria} />
            <p className="ds-imap-label">{t.connect}</p>
            <ul className="ds-imap-tags">{x.integration.tags.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
        )}
        <ul className="ds-callout-cards">
          {d.why.blocks.slice(0, 3).map((b) => (
            <li className="ds-callout-card" key={b.title}><span className="dp-hold"><Art k={b.icon} /></span><h3>{b.title}</h3><p>{b.text}</p></li>
          ))}
        </ul>
      </div>
    </div>
  );

  /* 4. what it covers */
  const coverCard = (s: (typeof d.solutions.items)[number], i: number) => {
    const target = s.link ? bySlug.get(s.link) : undefined;
    return (
      <div className="ds-cover-card">
        <span className="ds-cover-n" aria-hidden="true">{i + 1}</span>
        <Art k={s.scene} className="ds-cover-art" />
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
        <ul className="dp-checks">{s.checks.map((c) => <li key={c}><Check />{c}</li>)}</ul>
        <Link className="tx-btn tx-btn-outline dp-more ds-cover-go" href={target ? href(target) : quoteHref(locale, `${service.name}: ${s.title}`)} aria-label={`${target ? td.learnMore : t.learnMore}: ${s.title}`}><span>{target ? td.learnMore : t.learnMore}</span><Arrow /></Link>
      </div>
    );
  };

  /* 7. how a project runs: a connected stepper (vertical on phones) */
  const nSteps = d.steps.items.length;
  const process = (
    <Section id="ds-process" head={asHead(d.steps.head)} tone="dark">
      <ol className="ds-stepper" aria-label={td.stepsAria}>
        {d.steps.items.map((s, i) => (
          <li className="ds-st" key={s.title}>
            <span className="ds-st-n" aria-hidden="true">{i + 1}</span>
            <span className="sv-sr">{format(t.stepsLabel, { n: String(i + 1), total: String(nSteps) })}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="ds-board-note"><Check />{d.steps.note}</p>
    </Section>
  );

  const closing = (
    <section className="sv-section ds-close ds-close-service" id="ds-close" aria-labelledby="ds-close-title" data-nav="dark">
      <div className="sv-wrap">
        <div className="ds-close-banner">
          <div className="ds-close-copy">
            <p className="ds-close-tag">{d.closing.tag}</p>
            <SvHead title={d.closing.head.title} highlight={d.closing.head.highlight} id="ds-close-title" dark />
            <div className="ds-close-pills">
              <PillButton href={quote} variant="ghost" className="tx-btn-on-cta">{d.closing.callback} <span aria-hidden="true">→</span></PillButton>
              <PillButton href={CONTACT.whatsappHref} variant="ghost" className="dp-pill">{d.closing.whatsapp}</PillButton>
              <PillButton href={CONTACT.phoneHref} variant="ghost" className="dp-pill">{d.closing.call}</PillButton>
            </div>
          </div>
          <MiniWindow />
        </div>
        <h3 className="ds-next-head">{d.closing.next.head}</h3>
        <ol className="ds-next" aria-label={td.nextAria}>
          {d.closing.next.steps.map((s, i) => <li key={s.title}><span className="ds-num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.text}</span></li>)}
        </ol>
      </div>
    </section>
  );

  const hero = (
    <PageHero
      tone="dark"
      calm
      eyebrow={service.hero.eyebrow}
      titleBefore={h.before}
      highlight={h.highlight}
      sub={noBreak(service.hero.paragraph)}
      actions={
        <>
          <SvButton href={quote}>{d.hero.callback}</SvButton>
          <PillButton href={CONTACT.whatsappHref} variant="ghost" className="sv-btn sv-btn-2"><span>{d.hero.whatsapp}</span></PillButton>
        </>
      }
      stats={[]}
      media={HERO_PHOTO[service.slug] ? (
        <div className="dp-hero-photo">
          <Image src={HERO_PHOTO[service.slug].src} alt={HERO_PHOTO[service.slug].alt} width={HERO_PHOTO[service.slug].width} height={HERO_PHOTO[service.slug].height} priority sizes="(max-width: 1100px) 92vw, 600px" />
        </div>
      ) : <HeroScreen kind={kind} label={d.hero.sceneLabel} />}
      mediaCards={<ul className="ds-floats" aria-hidden="true">{x.floats.map((f) => <li className="ds-floatcard" key={f}><span className="ds-floatcard-dot" />{f}</li>)}</ul>}
    />
  );

  return (
    <div className="dp ds ds-service">
      {hero}
      {strip}

      <Section id="ds-overview" tone="light">{quick}</Section>

      <Section id="ds-services" head={asHead(d.solutions.head)} tone="tint">
        <FilterGrid
          categories={x.filters?.labels ?? []}
          allLabel={t.all}
          countLabel={t.showing}
          aria={t.filterAria}
          region={td.solutionsAria}
          nav={nav}
          className="ds-cover"
          items={d.solutions.items.map((s, i) => ({ cat: x.filters?.map[i] ?? 0, node: coverCard(s, i) }))}
        />
      </Section>

      <Section id="ds-paths" head={asHead(x.paths.head)} tone="light">
        <MobileSnapRow as="ol" className="ds-track" label={t.pathsAria} labels={nav}>
          {x.paths.items.map((p, n) => (
            <li className="ds-track-stop" key={p.title}>
              <span className="ds-track-node" aria-hidden="true">{n + 1}</span>
              <div className="ds-track-card"><span className="ds-outcome">{p.outcome}</span><h3>{p.title}</h3><p>{p.text}</p></div>
            </li>
          ))}
        </MobileSnapRow>
      </Section>

      <Section id="ds-start" head={asHead(x.situations.head)} tone="tint">
        <SituationBoard
          rows={x.situations.rows.map((r) => ({ ...r, link: r.link ? { href: `/${locale}${r.link}`, label: related.find((s) => r.link!.endsWith(s.slug))?.name ?? bySlug.get(r.link.split("/").pop() ?? "")?.name ?? td.learnMore } : undefined }))}
          labels={{ aria: t.situationsAria, start: t.start, questions: t.questions, get: t.get, first: t.first }}
          nav={nav}
        />
      </Section>

      {process}

      <Section id="ds-receive" head={asHead(d.receive.head)} tone="light">
        <MobileSnapRow className="dp-receive" label={td.receiveAria} labels={nav}>
          {d.receive.items.map((r) => <li className="dp-rcv" key={r.title}><span className="dp-hold"><Art k={r.icon} /></span><div><h3>{r.title}</h3><p>{r.text}</p></div></li>)}
        </MobileSnapRow>
      </Section>


      <Section id="ds-why" head={asHead(d.whyOveeq.head)} tone="light">
        <ul className="dp-feat" aria-label={td.whyAria}>
          {d.whyOveeq.items.map((f) => <li className="dp-feat-item" key={f.title}><span className="dp-hold"><Art k={f.icon} /></span><h3>{f.title}</h3><p>{f.text}</p></li>)}
        </ul>
      </Section>

      <Section id="ds-sectors" head={asHead(d.industries.head)} tone="tint">
        <MobileSnapRow className="dp-industries" label={td.industriesAria} labels={nav}>
          {d.industries.items.map((s) => <li className="dp-ind" key={s.title}><Art k={s.scene} className="dp-ind-art" /><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </MobileSnapRow>
      </Section>

      <ServiceFaq head={{ title: "Common questions", highlight: "questions" }} faq={d.faq} locale={locale} id="faq" tone="light" />

      {closing}

      <ServicePager template={pillar.template} locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </div>
  );
}
