import Link from "next/link";
import type { CSSProperties } from "react";
import ServiceArt from "@/components/services/ServiceArt";
import { ICONS } from "@/components/technology/shared/icons";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { DigitalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import ServiceHero from "../shared/ServiceHero";
import { SvCta, SvHead } from "../shared/Shell";
import VendorTiles from "../shared/VendorTiles";
import { getVendorTiles } from "../shared/vendors";

/**
 * Digital Solutions pillar page, "connected platform":
 * hero (dark) → bento mosaic of the solutions → integration map (hub and nodes) → three value cards → platforms we work with → aurora call to action.
 * Bento sizes and map positions are data (content/services/pillars.ts). On phones the map becomes a vertical list.
 */
export default async function DgPillar({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as DigitalPillarBlocks;
  const dict = getDictionary(locale).services;
  const t = dict.dg;
  const vendors = await getVendorTiles(pillar.relatedVendors, locale);
  const by = new Map(services.map((s) => [s.slug, s]));
  const href = (s: Service) => `/${locale}${servicePath(s)}`;
  const nodes = b.map.nodes.flatMap((n) => { const s = by.get(n.serviceSlug); return s ? [{ ...n, s }] : []; });
  return (
    <>
      <ServiceHero
        template="digital"
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#solutions", label: dict.hero.viewServices }}
      />
      <section className="sv-section dg-sec" id="solutions" aria-labelledby="dg-bento-t">
        <div className="sv-wrap">
          <SvHead template="digital" locale={locale} label={b.heads.bento.label} title={b.heads.bento.title} paragraph={b.heads.bento.paragraph} id="dg-bento-t" />
          <ul className="dg-bento dg-solutions" aria-label={t.bentoAria}>
            {b.bento.flatMap((x, i) => {
              const s = by.get(x.serviceSlug);
              return s ? [(
                <li className={`dg-tile dg-tile-${x.size}`} key={s.slug}>
                  <ServiceArt name={s.art} className="dg-tile-art" />
                  <span className="dg-tile-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="dg-tile-title"><Link href={href(s)} className="dg-tile-link">{s.name}</Link></h3>
                  <p className="dg-tile-text">{s.summary}</p>
                  <span className="dg-tile-go" aria-hidden="true">{t.viewService} →</span>
                </li>
              )] : [];
            })}
          </ul>
        </div>
      </section>
      <section className="sv-section dg-sec" id="connect" aria-labelledby="dg-map-t">
        <div className="sv-wrap">
          <SvHead template="digital" locale={locale} label={b.heads.map.label} title={b.heads.map.title} paragraph={b.heads.map.paragraph} id="dg-map-t" />
          <div className="dg-map" role="group" aria-label={t.mapAria}>
            <svg className="dg-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              {nodes.map((n) => <line key={n.serviceSlug} x1="50" y1="50" x2={n.x} y2={n.y} vectorEffect="non-scaling-stroke" />)}
            </svg>
            <div className="dg-map-hub"><span>{b.map.hubLabel}</span></div>
            {nodes.map((n) => (
              <Link key={n.serviceSlug} href={href(n.s)} className="dg-map-node" style={{ "--x": `${n.x}%`, "--y": `${n.y}%` } as CSSProperties}>
                <span className="dg-map-ico" aria-hidden="true">{ICONS[n.s.icon]}</span>
                <span>{n.s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sv-section dg-sec" id="value" aria-labelledby="dg-val-t">
        <div className="sv-wrap">
          <SvHead template="digital" locale={locale} label={b.heads.value.label} title={b.heads.value.title} paragraph={b.heads.value.paragraph} id="dg-val-t" />
          <ul className="dg-values">
            {b.valueCards.map((c) => (
              <li className="dg-value" key={c.title}>
                <span className="dg-value-ico" aria-hidden="true">{ICONS[c.icon]}</span>
                <h3 className="dg-value-title">{c.title}</h3>
                <p className="dg-value-text">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* TODO(client): confirm which Software brands are shown here (see content/services/pillars.ts) */}
      <section className="sv-section dg-sec" id="platforms" aria-labelledby="dg-plat-t">
        <div className="sv-wrap">
          <SvHead template="digital" locale={locale} label={b.heads.platforms.label} title={b.heads.platforms.title} paragraph={b.heads.platforms.paragraph} id="dg-plat-t" />
          <VendorTiles prefix="dg" vendors={vendors} locale={locale} />
        </div>
      </section>
      <SvCta template="digital" locale={locale} cta={pillar.cta} topic={pillar.name} />
    </>
  );
}
