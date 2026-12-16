import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/technology/shared/PageHero";
import PillButton from "@/components/technology/shared/PillButton";
import { noBreak } from "@/components/technology/shared/nobreak";
import { content } from "@/lib/content";
import { format, getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref, servicePath, vendorPath } from "@/lib/content/links";
import type { DeployHead, DeploySceneKey, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { DEPLOY_ICONS, DeployHero } from "../art/DeployIcons";
import { DigitalScene } from "../art/DigitalScenes";
import BrandCarousel from "../sections/BrandCarousel";
import Section from "../sections/Section";
import ServiceFaq from "../sections/ServiceFaq";
import SectionArt from "../sections/SectionArt";
import MobileSnapRow from "../shared/MobileSnapRow";
import { getVendorTiles } from "../shared/vendors";
import { ServicePager, SvButton, SvHead } from "../shared/Shell";
import { useId } from "react";

/** Circle-check used in the solution lists (no dot bullets). */
const Check = () => (
  <svg className="dp-check" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Art = ({ k, className = "dp-ico" }: { k: Exclude<DeploySceneKey, "hero">; className?: string }) => <SectionArt className={className} icon={DEPLOY_ICONS[k]} viewBox="0 0 160 130" />;
/** Hero scene: the same dark-tone art wrapper the other Services heroes use. */
const SCENE_KIND = { cloud: "cloud", cyber: "cyber", collab: "collab", data: "data", integration: "integration" } as const;
function HeroArt({ label, scene }: { label: string; scene?: keyof typeof SCENE_KIND }) {
  return (
    <span className="sv-art dp-hero-art" data-tone="dark" role="img" aria-label={label}>
      <svg viewBox="0 0 400 340" focusable="false" aria-hidden="true">{scene ? <DigitalHeroScene kind={SCENE_KIND[scene]} /> : <HeroScene />}</svg>
    </span>
  );
}
function DigitalHeroScene({ kind }: { kind: "cloud" | "cyber" | "collab" | "data" | "integration" }) {
  const id = useId().replace(/:/g, "");
  return <DigitalScene id={id} kind={kind} />;
}
function HeroScene() {
  const id = useId().replace(/:/g, "");
  return <DeployHero id={id} />;
}

/**
 * The IT Infrastructure Deployment page: a dedicated layout on the Professional palette (blue / black, pill buttons, oval cards).
 * Text comes from service.deploy; labels from the dictionary. English only: /ar keeps the standard Professional layout.
 */
function QuickAnswer({ d }: { d: NonNullable<Service["deploy"]> }) {
  return (
    <aside className="dp-quick" aria-label={d.why.quick.label}>
      <Art k="quick" className="dp-quick-art" />
      <div>
        <p className="dp-quick-label">{d.why.quick.label}</p>
        <p className="dp-quick-q">{d.why.quick.question}</p>
        <p className="dp-quick-a">{d.why.quick.answer}</p>
      </div>
    </aside>
  );
}

export default async function ItDeploymentPage({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const d = service.deploy!;
  const dict = getDictionary(locale).services;
  const t = dict.deploy;
  const nav = { prev: dict.sec.carouselPrev, next: dict.sec.carouselNext };
  const quote = quoteHref(locale, service.name);
  const h = service.hero.headline;

  const pillars = await content.getPillars(locale);
  const allServices = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  const bySlug = new Map(allServices.map((s) => [s.slug, s]));
  const vendors = await getVendorTiles(service.relatedVendors, locale);
  const related = d.related.slugs.flatMap((s) => bySlug.get(s) ?? []);
  const asHead = (x: DeployHead) => ({ title: x.title, highlight: x.highlight, paragraph: x.paragraph });

  return (
    <div className="dp">
      {/* 1. Hero */}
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
            <PillButton href={`/${locale}${pillarPath(pillar.slug)}`} variant="ghost" className="sv-btn sv-btn-2 sv-back-pill"><span><span className="sv-back-arrow" aria-hidden="true">←</span> {pillar.name}</span></PillButton>
          </>
        }
        below={
          <ul className="dp-callouts" aria-label={service.name}>
            {d.hero.callouts.map((c) => (
              <li className="dp-callout" key={c.label}><Art k={c.icon as Exclude<DeploySceneKey, "hero">} className="dp-callout-ico" /><span>{c.label}</span></li>
            ))}
          </ul>
        }
        stats={[]}
        media={
          d.hero.image ? (
            <div className="dp-hero-photo">
              <Image src={d.hero.image.src} alt={d.hero.image.alt} width={d.hero.image.width} height={d.hero.image.height} priority sizes="(max-width: 1100px) 92vw, 600px" />
            </div>
          ) : (
            <HeroArt label={d.hero.sceneLabel} scene={d.hero.scene} />
          )
        }
      />

      {/* 2. Brand strip */}
      <Section id="dp-brands" head={asHead(d.brands)} tone="tint">
        {vendors.length > 0 && (
          <BrandCarousel region={t.brandsAria}>
            {vendors.map((v) => (
              <li className="sx-brand" key={v.slug}>
                <Link className="sx-brand-link" href={`/${locale}${vendorPath(v)}`} aria-label={format(dict.sec.exploreVendor, { name: v.name })}>
                  <span className="sx-brand-logo"><Image src={v.logo.src} alt="" fill sizes="180px" style={{ objectFit: "contain" }} /></span>
                </Link>
              </li>
            ))}
          </BrandCarousel>
        )}
      </Section>

      {/* 3. Why infrastructure matters */}
      <Section id="dp-why" head={{ title: d.why.head.title, highlight: d.why.head.highlight }} tone="light">
        <div className="dp-why">
          <div className="dp-why-copy">
            {d.why.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <QuickAnswer d={d} />
          </div>
          <ul className="dp-why-grid">
            {d.why.blocks.map((b) => (
              <li className="dp-why-block" key={b.title}>
                <span className="dp-hold"><Art k={b.icon as Exclude<DeploySceneKey, "hero">} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. What we deploy */}
      <Section id="dp-solutions" head={asHead(d.solutions.head)} tone="tint">
        <MobileSnapRow className="dp-solutions" label={t.solutionsAria} labels={nav}>
          {d.solutions.items.map((s) => {
            const target = s.link ? bySlug.get(s.link) : undefined;
            return (
              <li className="dp-card" key={s.title}>
                <Art k={s.scene as Exclude<DeploySceneKey, "hero">} className="dp-card-art" />
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <ul className="dp-checks">{s.checks.map((c) => <li key={c}><Check />{c}</li>)}</ul>
                {target && <Link className="tx-btn tx-btn-outline dp-more" href={`/${locale}${servicePath(target)}`} aria-label={`${t.learnMore}: ${s.title}`}><span>{t.learnMore}</span><Arrow /></Link>}
              </li>
            );
          })}
        </MobileSnapRow>
      </Section>

      {/* 5. Approach (dark) */}
      <Section id="dp-approach" head={asHead(d.approach.head)} tone="dark">
        <ol className="dp-approach" aria-label={t.approachAria}>
          {d.approach.steps.map((s, i) => (
            <li className="dp-appr" key={s.title}>
              <span className="dp-num" aria-hidden="true">{i + 1}</span>
              <Art k={s.icon as Exclude<DeploySceneKey, "hero">} className="dp-appr-art" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 6. How a deployment runs */}
      <Section id="dp-steps" head={asHead(d.steps.head)} tone="light">
        <ol className="dp-timeline" aria-label={t.stepsAria}>
          {d.steps.items.map((s, i) => (
            <li className="dp-step" key={s.title}>
              <span className="dp-badge"><span className="sv-sr">{t.step} </span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="dp-note"><Check />{d.steps.note}</p>
      </Section>

      {/* 7. What you receive */}
      <Section id="dp-receive" head={asHead(d.receive.head)} tone="tint">
        <MobileSnapRow className="dp-receive" label={t.receiveAria} labels={nav}>
          {d.receive.items.map((r) => (
            <li className="dp-rcv" key={r.title}>
              <span className="dp-hold"><Art k={r.icon as Exclude<DeploySceneKey, "hero">} /></span>
              <div><h3>{r.title}</h3><p>{r.text}</p></div>
            </li>
          ))}
        </MobileSnapRow>
      </Section>

      {/* 8. Who it is for */}
      <Section id="dp-industries" head={asHead(d.industries.head)} tone="light">
        <MobileSnapRow className="dp-industries" label={t.industriesAria} labels={nav}>
          {d.industries.items.map((x) => (
            <li className="dp-ind" key={x.title}>
              <Art k={x.scene as Exclude<DeploySceneKey, "hero">} className="dp-ind-art" />
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ul className="dp-tags">{x.tags.map((g) => <li key={g}>{g}</li>)}</ul>
            </li>
          ))}
        </MobileSnapRow>
      </Section>

      {/* 9. Why OVEEQ */}
      <Section id="dp-why-oveeq" head={asHead(d.whyOveeq.head)} tone="tint">
        <ul className="dp-feat" aria-label={t.whyAria}>
          {d.whyOveeq.items.map((f) => (
            <li className="dp-feat-item" key={f.title}>
              <span className="dp-hold"><Art k={f.icon as Exclude<DeploySceneKey, "hero">} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10. FAQ */}
      <ServiceFaq head={asHead({ title: "Common questions", highlight: "questions" })} faq={d.faq} locale={locale} id="faq" tone="light" />

      {/* 11. Closing */}
      <section className="sv-section hw-band dp-close" id="dp-close" aria-labelledby="dp-close-title" data-nav="dark">
        <div className="sv-wrap">
          <p className="dp-close-tag">{d.closing.tag}</p>
          <SvHead title={d.closing.head.title} highlight={d.closing.head.highlight} id="dp-close-title" dark />
          <div className="dp-close-pills">
            <PillButton href={quote} variant="ghost" className="tx-btn-on-cta">{d.closing.callback} <span aria-hidden="true">→</span></PillButton>
            <PillButton href={CONTACT.whatsappHref} variant="ghost" className="dp-pill">{d.closing.whatsapp}</PillButton>
            <PillButton href={CONTACT.phoneHref} variant="ghost" className="dp-pill">{d.closing.call}</PillButton>
          </div>
          <h3 className="dp-next-head">{d.closing.next.head}</h3>
          <ol className="dp-next" aria-label={t.nextAria}>
            {d.closing.next.steps.map((s, i) => (
              <li key={s.title}><span className="dp-num" aria-hidden="true">{i + 1}</span><strong>{s.title}</strong><span>{s.text}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 12. Related services */}
      <Section id="dp-related" head={asHead(d.related.head)} tone="light">
        <MobileSnapRow className="dp-related" label={t.relatedAria} labels={nav}>
          {related.map((s) => (
            <li key={s.slug}>
              <Link href={`/${locale}${servicePath(s)}`} className="dp-rel">
                <span className="dp-rel-name">{s.name}</span>
                <span className="dp-rel-text">{s.summary}</span>
                <span className="dp-rel-go" aria-hidden="true"><Arrow /></span>
              </Link>
            </li>
          ))}
        </MobileSnapRow>
      </Section>

      <ServicePager template={pillar.template} locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </div>
  );
}
