import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import type { CoverageLevel, Vendor } from "@/lib/content/types";
import { ICONS } from "@/components/technology/shared/icons";

const LEVELS: CoverageLevel[] = ["core", "supported", "not-offered"];

/**
 * Section 2: "<Vendor> in Saudi Arabia". Left: eyebrow, headline, paragraph and three benefit rows (`vendor.intro`).
 * Right: the coverage map (`vendor.coverage`): six security domains around a shield. The level is always written
 * out as a word and drawn with a different outline (solid, dashed, dotted), never by colour alone.
 * Wide screens: ring layout. Narrow screens: a 2 x 3 grid below the text (see technology-cyber-vendor.css).
 */
export default function CyberCoverage({
  intro,
  coverage,
  vendorName,
  dict,
}: {
  intro: NonNullable<Vendor["intro"]>;
  coverage: NonNullable<Vendor["coverage"]>;
  vendorName: string;
  dict: Dictionary;
}) {
  const t = dict.cyber.coverage;
  const R = 37; // ring radius in % of the box
  const points = coverage.map((_, i) => {
    const a = (Math.PI / 180) * (i * (360 / coverage.length) - 90);
    return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
  });
  return (
    <section className="cv-sec cv-coverage" data-nav="dark">
      <div className="cv-coverage-grid">
        <div className="cv-coverage-text reveal hidden">
          <div className="cv-eyebrow">
            <span className="cv-eyebrow-dot" aria-hidden="true" />
            {intro.eyebrow}
          </div>
          <h2 className="cv-title">
            {intro.headline} <span className="cv-title-accent">{intro.highlight}</span>
          </h2>
          <p className="cv-lead">{intro.paragraph}</p>
          <ul className="cv-benefits">
            {intro.benefits.slice(0, 3).map((b) => (
              <li className="cv-benefit" key={b.title}>
                <span className="cv-hex" aria-hidden="true">{ICONS[b.icon]}</span>
                <div>
                  <h3 className="cv-benefit-title">{b.title}</h3>
                  <p className="cv-benefit-text">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="cv-map reveal d1 hidden" role="group" aria-label={format(t.aria, { vendor: vendorName })}>
          <div className="cv-ring-box">
            <svg className="cv-ring-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
              <circle cx="50" cy="50" r={R} className="cv-ring-track" />
              <circle cx="50" cy="50" r={R - 14} className="cv-ring-inner" />
              {points.map((p, i) => (
                <line key={coverage[i].domain} x1="50" y1="50" x2={p.x} y2={p.y} className={`cv-spoke cv-spoke-${coverage[i].level}`} />
              ))}
            </svg>
            <span className="cv-sweep" aria-hidden="true" />
            <span className="cv-core" aria-hidden="true">{ICONS["data-shield"]}</span>
            <ol className="cv-nodes">
              {coverage.map((c, i) => (
                <li
                  className={`cv-node cv-node-${c.level}`}
                  key={c.domain}
                  style={{ "--x": `${points[i].x.toFixed(1)}%`, "--y": `${points[i].y.toFixed(1)}%` } as CSSProperties}
                >
                  <span className="cv-node-icon" aria-hidden="true">{ICONS[c.icon]}</span>
                  <span className="cv-node-text">
                    <span className="cv-node-label">{c.label}</span>
                    <span className="cv-node-level">{t.level[c.level]}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="cv-legend" aria-label={t.legendTitle}>
            {LEVELS.map((l) => (
              <li className="cv-legend-item" key={l}>
                <span className={`cv-legend-swatch cv-node-${l}`} aria-hidden="true" />
                <span>
                  <strong>{t.level[l]}</strong> <span className="cv-legend-hint">{t.levelHint[l]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
