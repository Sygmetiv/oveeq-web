import Image from "next/image";
import Link from "next/link";
import { useId, type ReactNode } from "react";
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
import CollapseFaqOnPhones from "../shared/CollapseFaqOnPhones";
import Faq from "../shared/Faq";
import MobileSnapRow from "../shared/MobileSnapRow";
import { ServicePager, SvButton, SvHead } from "../shared/Shell";
import { getVendorTiles } from "../shared/vendors";
import { DsScreen, type DsScreenKind } from "./DsArt";
import { FilterGrid, MapChapters, Picker, PathSwitcher } from "./DsInteractive";

type Scene = Exclude<DeploySceneKey, "hero">;
const Art = ({ k, className = "dp-ico" }: { k: DeploySceneKey; className?: string }) => <SectionArt className={className} icon={DEPLOY_ICONS[k as Scene]} viewBox="0 0 160 130" />;
const Check = () => (
  <svg className="dp-check" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const asHead = (x: DeployHead) => ({ title: x.title, highlight: x.highlight, paragraph: x.paragraph });
const SCREEN: Record<string, DsScreenKind> = { "cloud-services": "cloud", "cyber-software": "security", collaboration: "collab", "data-analytics": "analytics", "system-integration": "integration" };

/** A rounded app-window panel: a pill title bar with two small icon buttons (no traffic-light dots) */
function Win({ title, id, children, className = "" }: { title: string; id?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`ds-win ${className}`.trim()} id={id} aria-label={title}>
      <header className="ds-win-bar"><span className="ds-win-title">{title}</span><span className="ds-win-btns" aria-hidden="true"><i /><i /></span></header>
      <div className="ds-win-body">{children}</div>
    </section>
  );
}

function HeroScreen({ kind, label }: { kind: DsScreenKind; label: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className="sv-art ds-hero-art ds-hero-screen" role="img" aria-label={label}>
      <svg viewBox="0 0 240 170" focusable="false" aria-hidden="true"><DsScreen id={id} kind={kind} /></svg>
    </span>
  );
}

/**
 * Digital Solutions service pages (English only), three layouts on the shared service data (`service.deploy` for the shared text, `service.ds` for the rest):
 * "tour" (sticky rail, app-window panels, paths, picker), "catalogue" (filter bar, bento, comparison, board) and "map" (sticky integration map with chapters).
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
  const dark = false;

  const pillars = await content.getPillars(locale);
  const all = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  const related = d.related.slugs.flatMap((s) => bySlug.get(s) ?? []);

  const brands = vendors.length > 0 && (
    <Section id="ds-brands" head={asHead(d.brands)} tone="tint">
      <BrandCarousel region={td.brandsAria}>
        {vendors.map((v) => (
          <li className="sx-brand" key={v.slug}>
            <Link className="sx-brand-link" href={`/${locale}${vendorPath(v)}`} aria-label={format(dict.sec.exploreVendor, { name: v.name })}>
              <span className="sx-brand-logo"><Image src={v.logo.src} alt="" fill sizes="180px" style={{ objectFit: "contain" }} /></span>
            </Link>
          </li>
        ))}
      </BrandCarousel>
    </Section>
  );

  const quick = (
    <div className="ds-quick" id="ds-overview">
      <div className="ds-quick-copy">
        {d.why.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <aside className="dp-quick" aria-label={d.why.quick.label}>
          <Art k="quick" className="dp-quick-art" />
          <div><p className="dp-quick-label">{d.why.quick.label}</p><p className="dp-quick-q">{d.why.quick.question}</p><p className="dp-quick-a">{d.why.quick.answer}</p></div>
        </aside>
      </div>
      <ul className="ds-callout-cards">
        {d.why.blocks.slice(0, 3).map((b) => (
          <li className="ds-callout-card" key={b.title}><span className="dp-hold"><Art k={b.icon} /></span><h3>{b.title}</h3><p>{b.text}</p></li>
        ))}
      </ul>
    </div>
  );

  const coverCard = (s: (typeof d.solutions.items)[number], i: number) => (
    <div className="ds-cover-card">
      <span className="ds-cover-n" aria-hidden="true">{i + 1}</span>
      <Art k={s.scene} className="ds-cover-art" />
      <h3>{s.title}</h3>
      <p>{s.summary}</p>
      <ul className="dp-checks">{s.checks.map((c) => <li key={c}><Check />{c}</li>)}</ul>
    </div>
  );
  const coverage = (
    <ol className="ds-cover" aria-label={td.solutionsAria}>
      {d.solutions.items.map((s, i) => <li className="ds-bento-item" key={s.title}>{coverCard(s, i)}</li>)}
    </ol>
  );
  const nSteps = d.steps.items.length;
  const board = (
    <Section id="ds-process" head={asHead(d.steps.head)} tone="dark">
      <ol className={`ds-board ${nSteps === 5 ? "ds-board-5" : ""}`.trim()} aria-label={td.stepsAria}>
        {d.steps.items.map((s, i) => <li className="ds-board-card" key={s.title}><span className="ds-board-n" aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
      </ol>
      <div className="ds-board-progress" aria-hidden="true"><span /></div>
      <p className="ds-board-note"><Check />{d.steps.note}</p>
    </Section>
  );

  const receive = (
    <Section id="ds-receive" head={asHead(d.receive.head)} tone="light">
      <MobileSnapRow className="dp-receive" label={td.receiveAria} labels={nav}>
        {d.receive.items.map((r) => <li className="dp-rcv" key={r.title}><span className="dp-hold"><Art k={r.icon} /></span><div><h3>{r.title}</h3><p>{r.text}</p></div></li>)}
      </MobileSnapRow>
    </Section>
  );
  const why = (
    <Section id="ds-why" head={asHead(d.whyOveeq.head)} tone="tint">
      <ul className="dp-feat" aria-label={td.whyAria}>
        {d.whyOveeq.items.map((f) => <li className="dp-feat-item" key={f.title}><span className="dp-hold"><Art k={f.icon} /></span><h3>{f.title}</h3><p>{f.text}</p></li>)}
      </ul>
    </Section>
  );
  const sectors = (
    <Section id="ds-sectors" head={asHead(d.industries.head)} tone="light">
      <MobileSnapRow className="dp-industries" label={td.industriesAria} labels={nav}>
        {d.industries.items.map((s) => <li className="dp-ind" key={s.title}><Art k={s.scene} className="dp-ind-art" /><h3>{s.title}</h3><p>{s.text}</p></li>)}
      </MobileSnapRow>
    </Section>
  );
  const faq = <ServiceFaq head={{ title: "Common questions", highlight: "questions" }} faq={d.faq} locale={locale} id="faq" tone="tint" />;
  const closing = (
    <section className="sv-section ds-close ds-close-service" id="ds-close" aria-labelledby="ds-close-title" data-nav="dark">
      <div className="sv-wrap">
        <p className="ds-close-tag">{d.closing.tag}</p>
        <SvHead title={d.closing.head.title} highlight={d.closing.head.highlight} id="ds-close-title" dark />
        <div className="ds-close-pills">
          <PillButton href={quote} variant="ghost" className="tx-btn-on-cta">{d.closing.callback} <span aria-hidden="true">→</span></PillButton>
          <PillButton href={CONTACT.whatsappHref} variant="ghost" className="dp-pill">{d.closing.whatsapp}</PillButton>
          <PillButton href={CONTACT.phoneHref} variant="ghost" className="dp-pill">{d.closing.call}</PillButton>
        </div>
        <h3 className="ds-next-head">{d.closing.next.head}</h3>
        <ol className="ds-next" aria-label={td.nextAria}>
          {d.closing.next.steps.map((s, i) => <li key={s.title}><span className="ds-num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.text}</span></li>)}
        </ol>
      </div>
    </section>
  );
  const relatedSec = (
    <Section id="ds-related" head={asHead(d.related.head)} tone="light">
      <MobileSnapRow className="dp-related" label={td.relatedAria} labels={nav}>
        {related.map((s) => (
          <li key={s.slug}><Link href={`/${locale}${servicePath(s)}`} className="dp-rel"><span className="dp-rel-name">{s.name}</span><span className="dp-rel-text">{s.summary}</span><span className="dp-rel-go" aria-hidden="true"><Arrow /></span></Link></li>
        ))}
      </MobileSnapRow>
    </Section>
  );
  const pager = <ServicePager template={pillar.template} locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />;

  const hero = (
    <PageHero
      tone={dark ? "dark" : "light"}
      calm
      eyebrow={service.hero.eyebrow}
      titleBefore={h.before}
      highlight={h.highlight}
      sub={noBreak(service.hero.paragraph)}
      actions={
        <>
          <SvButton href={quote}>{d.hero.callback}</SvButton>
          <PillButton href={CONTACT.whatsappHref} variant={dark ? "ghost" : "outline"} className="sv-btn sv-btn-2"><span>{d.hero.whatsapp}</span></PillButton>
          <PillButton href={`/${locale}${pillarPath(pillar.slug)}`} variant={dark ? "ghost" : "outline"} className="sv-btn sv-btn-2 sv-back-pill"><span><span className="sv-back-arrow" aria-hidden="true">←</span> {pillar.name}</span></PillButton>
        </>
      }
      below={<ul className="dp-callouts" aria-label={service.name}>{d.hero.callouts.map((c) => <li className="dp-callout" key={c.label}><Art k={c.icon} className="dp-callout-ico" /><span>{c.label}</span></li>)}</ul>}
      stats={[]}
      media={<HeroScreen kind={kind} label={d.hero.sceneLabel} />}
    />
  );

  return (
    <div className="dp ds ds-service">
      {hero}

      <Section id="ds-overview" tone="light">{quick}</Section>

      <Section id="ds-services" head={asHead(x.catalogue ? x.catalogue.head : d.solutions.head)} tone="tint">
        {x.catalogue ? (
          <FilterGrid
            categories={x.catalogue.categories}
            allLabel={t.all}
            countLabel={t.showing}
            aria={t.filterAria}
            className="ds-cover"
            items={d.solutions.items.map((s, i) => ({ cat: x.catalogue!.map[i] ?? 0, node: coverCard(s, i) }))}
          />
        ) : coverage}
      </Section>

      {x.map && (
        <Section id="ds-chapters" head={asHead({ title: "How the pieces connect", highlight: "connect" })} tone="light">
          <MapChapters nodes={x.map.nodes} chapters={x.map.chapters} aria={t.mapAria} />
        </Section>
      )}

      {x.paths && (
        <Section id="ds-paths" head={asHead(x.paths.head)} tone="light">
          <PathSwitcher items={x.paths.items} aria={t.pathsAria} />
        </Section>
      )}

      {x.picker && (
        <Section id="ds-start" head={asHead(x.picker.head)} tone="tint">
          <Picker rows={x.picker.rows} labels={{ aria: t.pickerAria, start: t.start, questions: t.questions, get: t.get }} />
        </Section>
      )}

      {x.compare && (
        <Section id="ds-compare" head={asHead(x.compare.head)} tone="light">
          <ul className="ds-compare" aria-label={t.compareAria}>
            {x.compare.items.map((c, i) => (
              <li className="ds-compare-card" data-main={i === 1 ? "" : undefined} key={c.title}>
                <h3>{c.title}</h3><p>{c.text}</p>
                <ul className="dp-checks">{c.points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
                {c.link && <Link className="tx-btn tx-btn-outline dp-more" href={`/${locale}${c.link}`}><span>{related.find((r) => c.link!.endsWith(r.slug))?.name ?? "Learn more"}</span><Arrow /></Link>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {x.map && (
        <Section id="ds-ba" head={asHead(x.map.chips.head)} tone="tint">
          <div className="ds-ba">
            {[x.map.before, x.map.after].map((b, i) => (
              <div className="ds-ba-card" data-after={i === 1 ? "" : undefined} key={i}>
                <h3>{b.title}</h3>
                <ul className="dp-checks">{b.points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
              </div>
            ))}
          </div>
          <ul className="ds-chip-cloud">{x.map.chips.items.map((c) => <li key={c}>{c}</li>)}</ul>
        </Section>
      )}

      {board}
      {brands}
      {receive}
      {why}
      {sectors}
      {faq}
      {closing}
      {relatedSec}
      {pager}
    </div>
  );
}
