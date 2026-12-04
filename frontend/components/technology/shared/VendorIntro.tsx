import Image from "next/image";
import type { VendorDetail } from "@/lib/technology";
import { ICONS } from "./icons";

/**
 * Intro under the hero: balanced headline and a coverage panel on the left; paragraph and compact pills on the right
 * (both columns top-aligned), then one wide oval panel with the two value points split by a thin divider.
 * Optional partner badge (see VendorDetail.partnerBadge).
 */
export default function VendorIntro({ detail }: { detail: VendorDetail }) {
  const { positioning: p, partnerBadge: badge, categories } = detail;
  return (
    <section className="tx-section tx-intro" data-nav="light">
      <div className="tx-grid-orb" aria-hidden="true" />
      <div className="tx-intro-grid">
        <div className="tx-intro-left reveal hidden">
          <div className="tx-chip-eyebrow">
            <span className="tx-chip-eyebrow-dot" aria-hidden="true" />
            {p.eyebrow}
          </div>
          <h2 className="tx-title tx-intro-title">
            {p.title} <span className="tx-title-accent tx-nw">{p.accent}</span>
          </h2>
          <ul className="tx-coverage" aria-label="Product areas">
            {categories.map((c) => (
              <li key={c.slug}>
                <span className="tx-coverage-icon">{ICONS[c.icon]}</span>
                <span>{c.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="tx-intro-right reveal d1 hidden">
          <p className="tx-intro-para">{p.body}</p>
          <ul className="tx-intro-pills">
            {p.pills.map((pill) => (
              <li className="tx-intro-pill" key={pill.label}>
                <span className="tx-intro-pill-icon">{ICONS[pill.icon]}</span>
                {pill.label}
              </li>
            ))}
          </ul>
          {badge?.src && (
            <Image className="tx-badge-img" src={badge.src} alt={badge.alt ?? badge.label} width={badge.width ?? 160} height={badge.height ?? 64} sizes="160px" />
          )}
        </div>
      </div>
      <ul className="tx-points-panel reveal d2 hidden">
        {p.points.map((pt) => (
          <li className="tx-points-item" key={pt.title}>
            <span className="tx-points-icon">{ICONS[pt.icon]}</span>
            <div>
              <h3 className="tx-points-title">{pt.title}</h3>
              <p className="tx-points-desc">{pt.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
