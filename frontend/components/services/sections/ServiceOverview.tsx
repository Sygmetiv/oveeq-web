import Image from "next/image";
import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { ICONS } from "@/components/technology/shared/icons";
import { OVERVIEW_ART } from "../art/OverviewScene";
import SectionArt from "./SectionArt";
import type { SectionTone } from "./Section";

/**
 * Overview, in the style of the Technology vendor intro ("Dell, specified and supported in Saudi Arabia"): heading with an accent phrase,
 * an intro, four icon points and an optional callout on the left; a filled illustration in a large oval panel with floating pills on the right;
 * a slim dark banner with a button underneath. It shares the vendor intro's `tx-intro-*` styles (styles/pages/technology-intro.css).
 * Renders nothing on /ar until Arabic text exists (`lang`).
 */
export default function ServiceOverview({ data, locale, topic, id = "overview", tone = "light" }: { data: NonNullable<ServicePage["overview"]>; locale: Locale; topic: string; id?: string; tone?: SectionTone }) {
  if (locale === "ar" && data.lang !== "ar") return null;
  const t = getDictionary(locale).services.sec;
  const Scene = OVERVIEW_ART[data.illustration];
  return (
    <section className={`sv-section tx-intro sx-ovw${tone === "tint" ? " sx-ovw-tint" : ""}`} id={id} aria-labelledby={`${id}-title`} data-nav="light">
      <div className="sv-wrap">
        <div className="tx-intro-grid">
          <div className="tx-intro-left reveal">
            <h2 className="tx-title tx-intro-title" id={`${id}-title`}>
              {data.heading} <span className="tx-title-accent tx-nw">{data.highlight}</span>
            </h2>
            <p className="tx-intro-para">{data.intro}</p>
            <ul className="tx-intro-benefits">
              {data.points.map((b) => (
                <li className="tx-intro-benefit" key={b.title}>
                  <span className="tx-intro-benefit-icon" aria-hidden="true">{ICONS[b.icon]}</span>
                  <div>
                    <h3 className="tx-intro-benefit-title">{b.title}</h3>
                    <p className="tx-intro-benefit-text">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            {data.callout && (
              <p className="sx-ovw-callout">
                <span className="tx-intro-benefit-icon" aria-hidden="true">{ICONS["managed-it"]}</span>
                <span>{data.callout}</span>
              </p>
            )}
          </div>
          {data.image ? (
            <div className="tx-intro-visual has-img reveal sx-ovw-visual sx-ovw-photo">
              <Image className="tx-intro-visual-img" src={data.image.src} alt={data.image.alt} width={data.image.width ?? 1536} height={data.image.height ?? 1024} sizes="(max-width: 1024px) 480px, 45vw" />
            </div>
          ) : (
            <div className="tx-intro-visual reveal sx-ovw-visual" role="img" aria-label={data.illustrationLabel}>
              <SectionArt className="sx-ovw-scene" icon={Scene} viewBox="0 0 400 340" />
              {data.pills.map((label) => (
                <span className="tx-float-pill" key={label} aria-hidden="true">{label}</span>
              ))}
            </div>
          )}
        </div>
        {data.banner && (
          <div className="sx-ovw-banner reveal">
            <p className="sx-ovw-banner-text">{data.banner.tagline}</p>
            <Link href={quoteHref(locale, format(t.consultTopic, { name: topic }))} className="tx-btn tx-btn-on-cta sv-btn sx-ovw-banner-btn"><span>{data.banner.cta}</span></Link>
          </div>
        )}
      </div>
    </section>
  );
}
