import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import { noBreak } from "@/components/technology/shared/nobreak";
import ServiceArt from "@/components/services/ServiceArt";
import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref, servicePath, vendorPath } from "@/lib/content/links";
import type { DeployHead, DeploySceneKey, ProfessionalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { DEPLOY_ICONS } from "../../art/DeployIcons";
import { ProHubHero } from "../../art/HubHero";
import ArrangementCards from "../../journey/ArrangementCards";
import JourneyNode from "../../journey/JourneyNode";
import PhaseTrack from "../../journey/PhaseTrack";
import BrandCarousel from "../../sections/BrandCarousel";
import Section from "../../sections/Section";
import SectionArt from "../../sections/SectionArt";
import ServiceFaq from "../../sections/ServiceFaq";
import MobileSnapRow from "../../shared/MobileSnapRow";
import { SvButton, SvHead } from "../../shared/Shell";
import { getVendorTiles } from "../../shared/vendors";

type Scene = Exclude<DeploySceneKey, "hero">;
const Art = ({ k, className = "dp-ico" }: { k: DeploySceneKey; className?: string }) => <SectionArt className={className} icon={DEPLOY_ICONS[k as Scene]} viewBox="0 0 160 130" />;
const Check = () => (
  <svg className="dp-check" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const asHead = (x: DeployHead) => ({ title: x.title, highlight: x.highlight, paragraph: x.paragraph });

function HeroArt({ label, floats }: { label: string; floats: [string, string, string] }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className="sv-art dp-hero-art" data-tone="dark" role="img" aria-label={label}>
      <svg viewBox="0 0 400 340" focusable="false" aria-hidden="true"><ProHubHero id={id} floats={floats} /></svg>
    </span>
  );
}

/**
 * Professional Services category page as a hub: it helps a visitor pick the right service and shows how the six fit together.
 * Content: pillar.blocks.hub (content/services/pro-hub.ts), the six services and the existing phases / arrangements / FAQ. English only.
 */
export default async function ProHubPage({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as ProfessionalPillarBlocks;
  const hub = b.hub!;
  const dict = getDictionary(locale).services;
  const t = dict.prohub;
  const pro = dict.pro;
  const nav = { prev: dict.sec.carouselPrev, next: dict.sec.carouselNext };
  const quote = quoteHref(locale, pillar.name);
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  const href = (s: Service) => `/${locale}${servicePath(s)}`;

  // Brands: the union of the vendors the six service pages list, in order, without repeats.
  const vendorSlugs = [...new Set(services.flatMap((s) => s.relatedVendors))];
  const vendors = await getVendorTiles(vendorSlugs, locale);
  const h = pillar.hero.headline;

  return (
    <div className="jr dp ph">
      {/* 1. Hero */}
      <PageHero
        tone="dark"
        calm
        eyebrow={pillar.hero.eyebrow}
        titleBefore={h.before}
        highlight={h.highlight}
        sub={noBreak(pillar.hero.paragraph)}
        actions={
          <>
            <SvButton href={quote}>{hub.hero.callback}</SvButton>
            <SvButton href="#lineup" secondary arrow={false}>{dict.hero.viewServices}</SvButton>
          </>
        }
        below={
          <ul className="dp-callouts" aria-label={pillar.name}>
            {hub.hero.callouts.map((c) => (
              <li className="dp-callout" key={c.label}><Art k={c.icon} className="dp-callout-ico" /><span>{c.label}</span></li>
            ))}
          </ul>
        }
        stats={pillar.hero.stats}
        media={<HeroArt label={hub.hero.sceneLabel} floats={hub.hero.floats} />}
      />

      {/* 3. The six services */}
      <Section id="lineup" head={asHead(hub.services.head)} tone="tint">
        <MobileSnapRow as="ol" className="ph-services" label={t.servicesAria} labels={nav}>
          {hub.services.items.map((it, i) => {
            const s = bySlug.get(it.slug);
            if (!s) return null;
            return (
              <li className="ph-svc" id={`svc-${s.slug}`} key={s.slug}>
                <JourneyNode n={i + 1} className="ph-node" />
                <span className="ph-svc-art"><ServiceArt name={s.art} /></span>
                <h3>{s.name}</h3>
                <p className="ph-svc-text">{s.summary}</p>
                <ul className="dp-checks">{it.checks.map((c) => <li key={c}><Check />{c}</li>)}</ul>
                <p className="ph-first"><strong>{hub.services.firstStepLabel}:</strong> {it.firstStep}</p>
                <Link className="tx-btn tx-btn-outline dp-more" href={href(s)} aria-label={`${t.viewService}: ${s.name}`}><span>{t.viewService}</span><Arrow /></Link>
              </li>
            );
          })}
        </MobileSnapRow>
      </Section>

      {/* 4. How the six fit together */}
      <Section id="lifecycle" head={asHead(hub.lifecycle.head)} tone="dark">
        <ol className="ph-life" aria-label={t.lifecycleAria}>
          {hub.lifecycle.groups.map((g, i) => (
            <li className="ph-life-card" key={g.title}>
              <span className="ph-life-n" aria-hidden="true">{i + 1}</span>
              <Art k={g.icon} className="ph-life-art" />
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul>
                {g.slugs.flatMap((sl) => bySlug.get(sl) ?? []).map((s) => (
                  <li key={s.slug}><Link href={href(s)}>{s.name}</Link></li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="ph-life-note">{hub.lifecycle.note}</p>
      </Section>

      {/* 5. Phase by phase */}
      <section className="sv-section pro-sec jr-band jr-phases ph-phases jr-host" id="engagement" aria-labelledby="ph-eng-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead title={b.engagement.title} highlight="phase by phase" paragraph={b.engagement.paragraph} id="ph-eng-title" />
          <PhaseTrack phases={b.engagement.phases} labels={pro.lane} ariaLabel={pro.lane.aria} nav={nav} />
        </div>
      </section>

      {/* 6. Arrangements */}
      <section className="sv-section pro-sec jr-band jr-models-band" id="models" aria-labelledby="ph-models-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead center title={b.engagementModels.title} highlight="the work" paragraph={b.engagementModels.paragraph} id="ph-models-title" />
          <ArrangementCards models={b.engagementModels.models} talk={pro.talk} href={quote} ariaLabel={pro.modelsAria} nav={nav} bestFor={hub.bestFor} />
        </div>
      </section>

      {/* 7. Technology */}
      {vendors.length > 0 && (
        <Section id="technology" head={asHead(hub.technology)} tone="tint">
          <BrandCarousel region={t.brandsAria}>
            {vendors.map((v) => (
              <li className="sx-brand" key={v.slug}>
                <Link className="sx-brand-link" href={`/${locale}${vendorPath(v)}`} aria-label={format(dict.sec.exploreVendor, { name: v.name })}>
                  <span className="sx-brand-logo"><Image src={v.logo.src} alt="" fill sizes="180px" style={{ objectFit: "contain" }} /></span>
                </Link>
              </li>
            ))}
          </BrandCarousel>
        </Section>
      )}

      {/* 8. Sectors */}
      <Section id="sectors" head={asHead(hub.sectors.head)} tone="light">
        <MobileSnapRow className="dp-industries ph-sectors" label={t.sectorsAria} labels={nav}>
          {hub.sectors.items.map((x) => (
            <li className="dp-ind" key={x.title}>
              <Art k={x.scene} className="dp-ind-art" />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </MobileSnapRow>
      </Section>

      {/* 9. Why OVEEQ */}
      <Section id="why-oveeq" head={asHead(hub.whyOveeq.head)} tone="tint">
        <ul className="dp-feat" aria-label={t.whyAria}>
          {hub.whyOveeq.items.map((f) => (
            <li className="dp-feat-item" key={f.title}>
              <span className="dp-hold"><Art k={f.icon} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10. FAQ: the four general questions, then the hub ones */}
      {/* TODO(client): approve every answer, then set blocks.faq.verified in content/services/pillars.ts */}
      <ServiceFaq head={{ title: pro.faq.title, highlight: "questions", paragraph: pro.faq.lead }} faq={{ items: [...b.faq.items, ...hub.moreFaq], verified: b.faq.verified }} locale={locale} id="faq" tone="light" />

      {/* 11. Closing */}
      <section className="sv-section hw-band dp-close" id="close" aria-labelledby="ph-close-title" data-nav="dark">
        <div className="sv-wrap">
          <p className="dp-close-tag">{hub.closing.tag}</p>
          <SvHead title={hub.closing.head.title} highlight={hub.closing.head.highlight} id="ph-close-title" dark />
          <div className="dp-close-pills">
            <PillButton href={quote} variant="ghost" className="tx-btn-on-cta">{hub.closing.callback} <span aria-hidden="true">→</span></PillButton>
            <PillButton href={CONTACT.whatsappHref} variant="ghost" className="dp-pill">{hub.closing.whatsapp}</PillButton>
            <PillButton href={CONTACT.phoneHref} variant="ghost" className="dp-pill">{hub.closing.call}</PillButton>
          </div>
          <h3 className="dp-next-head">{hub.closing.next.head}</h3>
          <ol className="dp-next" aria-label={t.nextAria}>
            {hub.closing.next.steps.map((s, i) => (
              <li key={s.title}><span className="dp-num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.text}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 12. Explore more */}
      <Section id="explore" head={asHead(hub.explore.head)} tone="light">
        <MobileSnapRow className="dp-related ph-explore" label={t.exploreAria} labels={nav}>
          {hub.explore.items.map((x) => {
            const to = x.target === "technology" ? `/${locale}/technology` : `/${locale}${pillarPath(x.target)}`;
            return (
              <li key={x.target}>
                <Link href={to} className="dp-rel ph-explore-card">
                  <Art k={x.scene} className="ph-explore-art" />
                  <span className="dp-rel-name">{x.title}</span>
                  <span className="dp-rel-text">{x.text}</span>
                  <span className="dp-rel-go" aria-hidden="true"><Arrow /></span>
                </Link>
              </li>
            );
          })}
        </MobileSnapRow>
      </Section>
    </div>
  );
}
