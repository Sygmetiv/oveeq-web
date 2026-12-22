import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import { noBreak } from "@/components/technology/shared/nobreak";
import ServiceArt from "@/components/services/ServiceArt";
import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref, servicePath, vendorPath } from "@/lib/content/links";
import type { DeployHead, DeploySceneKey, DigitalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { DEPLOY_ICONS } from "../art/DeployIcons";
import BrandCarousel from "../sections/BrandCarousel";
import Section from "../sections/Section";
import SectionArt from "../sections/SectionArt";
import ServiceFaq from "../sections/ServiceFaq";
import { SvButton, SvHead } from "../shared/Shell";
import { getVendorTiles } from "../shared/vendors";
import { DsHero, type DsScreenKind } from "./DsArt";
import { StackBuilder, TabWorkspace } from "./DsInteractive";

type Scene = Exclude<DeploySceneKey, "hero">;
const Art = ({ k, className = "dp-ico" }: { k: DeploySceneKey; className?: string }) => <SectionArt className={className} icon={DEPLOY_ICONS[k as Scene]} viewBox="0 0 160 130" />;
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const asHead = (x: DeployHead) => ({ title: x.title, highlight: x.highlight, paragraph: x.paragraph });
const SCREEN: Record<string, DsScreenKind> = { "cloud-services": "cloud", "cyber-software": "security", collaboration: "collab", "data-analytics": "analytics", "system-integration": "integration" };

function HeroArt({ label, floats, metrics }: { label: string; floats: [string, string, string, string, string]; metrics: { value: string; label: string }[] }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className="sv-art ds-hero-art" data-tone="dark" role="img" aria-label={label}>
      <svg viewBox="0 0 440 360" focusable="false" aria-hidden="true"><DsHero id={id} floats={floats} metrics={metrics} /></svg>
    </span>
  );
}

/**
 * Digital Solutions category page, "the platform workspace" (English only): an app-window hero, a stack builder, a tabbed solutions explorer,
 * a bento of connections, a two-row brand marquee, an adoption board, FAQ and a closing banner. Content: pillar.blocks.hub (content/services/digital-hub.ts).
 */
export default async function DsCategory({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as DigitalPillarBlocks;
  const hub = b.hub!;
  const dict = getDictionary(locale).services;
  const t = dict.ds;
  const quote = quoteHref(locale, pillar.name);
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  const href = (s: Service) => `/${locale}${servicePath(s)}`;
  const vendors = await getVendorTiles(pillar.relatedVendors, locale);
  const h = pillar.hero.headline;

  const stackServices = hub.stack.chips.flatMap((c) => bySlug.get(c.serviceSlug) ?? []).map((s) => ({ slug: s.slug, name: s.name, summary: s.summary, href: href(s), art: s.art }));
  const tabs = await Promise.all(hub.explorer.items.map(async (it) => {
    const s = bySlug.get(it.serviceSlug);
    if (!s) return null;
    const vs = await getVendorTiles(s.relatedVendors.slice(0, 5), locale);
    return { slug: s.slug, name: s.name, summary: s.summary, href: href(s), checks: it.checks, screen: SCREEN[s.slug] ?? "cloud", vendors: vs.map((v) => ({ slug: v.slug, name: v.name, logo: v.logo.src, href: `/${locale}${vendorPath(v)}` })) };
  }));
  const nodes = b.map.nodes.flatMap((n) => { const s = bySlug.get(n.serviceSlug); return s ? [{ ...n, s }] : []; });

  return (
    <div className="dp ds ds-category">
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
            <SvButton href={quote}>{pillar.hubCta}</SvButton>
            <SvButton href="#explorer" secondary arrow={false}>{dict.hero.viewServices}</SvButton>
          </>
        }
        stats={[]}
        media={<HeroArt label={hub.hero.sceneLabel} floats={hub.hero.floats} metrics={pillar.hero.stats} />}
      />

      {/* 2. Build your stack */}
      <Section id="stack" head={asHead(hub.stack.head)} tone="light">
        <StackBuilder
          chips={hub.stack.chips}
          services={stackServices}
          labels={{ panelTitle: hub.stack.panelTitle, talk: hub.stack.talk, summary: hub.stack.summary, empty: hub.stack.empty, clear: hub.stack.clear, view: hub.stack.viewLabel, aria: hub.stack.head.title }}
          quoteBase={`/${locale}/contact`}
          topic={pillar.name}
        />
      </Section>

      {/* 3. Solutions explorer */}
      <Section id="explorer" head={asHead(hub.explorer.head)} tone="dark">
        <TabWorkspace tabs={tabs.filter((x): x is NonNullable<typeof x> => !!x)} aria={t.explorerAria} viewLabel={hub.explorer.viewLabel} nav={{ prev: dict.sec.carouselPrev, next: dict.sec.carouselNext }} />
      </Section>

      {/* 4. Plugs into everything: bento */}
      <Section id="bento" head={asHead(hub.bento.head)} tone="light">
        <div className="ds-bento">
          <div className="ds-bento-tile ds-bento-map">
            <h3 className="ds-bento-title">{hub.bento.connectTitle}</h3>
            <div className="ds-map ds-bento-mapbox" role="group" aria-label={dict.dg.mapAria}>
              <svg className="ds-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                {nodes.map((n) => <line key={n.serviceSlug} data-s={n.serviceSlug} x1="50" y1="50" x2={n.x} y2={n.y} vectorEffect="non-scaling-stroke" />)}
              </svg>
              <div className="ds-map-core"><span>{b.map.hubLabel}</span></div>
              {nodes.map((n) => (
                <Link key={n.serviceSlug} href={href(n.s)} className="ds-map-node ds-map-link" style={{ insetInlineStart: `${n.x}%`, insetBlockStart: `${n.y}%` }}>{n.s.name}</Link>
              ))}
            </div>
          </div>
          {hub.bento.tiles.map((x) => (
            <div className="ds-bento-tile" key={x.title}>
              <span className="dp-hold"><Art k={x.icon} /></span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
          <div className="ds-bento-tile ds-bento-fit">
            <h3>{hub.bento.fit.title}</h3>
            <p>{hub.bento.fit.text}</p>
          </div>
        </div>
      </Section>

      {/* 5. Brands */}
      {/* TODO(client): confirm which Software brands are shown here */}
      {vendors.length > 0 && (
        <Section id="brands" head={asHead(hub.brands)} tone="tint">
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

      {/* 6. Adoption board */}
      <Section id="adoption" head={asHead(hub.board.head)} tone="light">
        <ol className="ds-board" aria-label={t.boardAria}>
          {hub.board.steps.map((s, i) => (
            <li className="ds-board-card" key={s.title}>
              <span className="ds-board-n" aria-hidden="true">{i + 1}</span>
              <Art k={s.icon} className="ds-board-art" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="ds-board-get"><strong>{hub.board.getLabel}:</strong> {s.get}</p>
            </li>
          ))}
        </ol>
        <div className="ds-board-progress" aria-hidden="true"><span /></div>
      </Section>

      {/* 7. FAQ */}
      <ServiceFaq head={{ title: "Common questions", highlight: "questions" }} faq={hub.faq} locale={locale} id="faq" tone="tint" />

      {/* 8. Closing banner */}
      <section className="sv-section ds-close" id="close" aria-labelledby="ds-close-title" data-nav="dark">
        <div className="sv-wrap">
          <div className="ds-close-banner">
            <div className="ds-close-copy">
              <p className="ds-close-tag">{hub.closing.tag}</p>
              <SvHead title={hub.closing.head.title} highlight={hub.closing.head.highlight} id="ds-close-title" dark />
              <div className="ds-close-pills">
                <PillButton href={quote} variant="ghost" className="tx-btn-on-cta">{hub.closing.callback} <span aria-hidden="true">→</span></PillButton>
                <PillButton href={CONTACT.whatsappHref} variant="ghost" className="dp-pill">{hub.closing.whatsapp}</PillButton>
                <PillButton href={CONTACT.phoneHref} variant="ghost" className="dp-pill">{hub.closing.call}</PillButton>
              </div>
            </div>
            <MiniWindow />
          </div>
          <h3 className="ds-next-head">{hub.closing.next.head}</h3>
          <ol className="ds-next" aria-label={t.nextAria}>
            {hub.closing.next.steps.map((s, i) => (
              <li key={s.title}><span className="ds-num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.text}</span></li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/** A small decorative app window for the closing banner */
export function MiniWindow() {
  return (
    <svg className="ds-mini" viewBox="0 0 220 150" aria-hidden="true" focusable="false">
      <rect x="6" y="6" width="208" height="138" rx="24" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
      <rect x="18" y="18" width="70" height="16" rx="8" fill="var(--vendor-accent)" /><rect x="150" y="18" width="16" height="16" rx="8" fill="var(--vendor-glow)" /><rect x="172" y="18" width="16" height="16" rx="8" fill="rgba(255,255,255,0.5)" />
      {[24, 40, 30, 52, 38].map((v, i) => <rect key={i} x={26 + i * 22} y={118 - v} width="12" height={v} rx="6" fill={i % 2 ? "var(--vendor-glow)" : "var(--vendor-accent)"} />)}
      <circle cx="170" cy="92" r="24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="9" /><circle cx="170" cy="92" r="24" fill="none" stroke="var(--vendor-glow)" strokeWidth="9" strokeLinecap="round" strokeDasharray="90 200" transform="rotate(-90 170 92)" />
    </svg>
  );
}
