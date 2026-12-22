import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";
import StatsStrip from "./StatsStrip";

/**
 * Hero in the structure of the home hero: dark cinematic background (gradient, dot grid, radial
 * glows, light streaks), eyebrow line, headline with ONE unbroken highlighted phrase, sub text,
 * pill buttons and a stats strip on the left; the visual with floating glass cards on the right.
 */
export default function HeroShell({
  eyebrow,
  eyebrowTone = "gold",
  titleBefore,
  highlight,
  titleAfter,
  sub,
  actions,
  stats,
  visual,
  cards,
  calm = false,
  strip,
}: {
  eyebrow: string;
  eyebrowTone?: "gold" | "vendor";
  /** Text before the highlight, on its own line(s) */
  titleBefore?: ReactNode;
  /** The highlighted phrase: never wraps, never splits */
  highlight: ReactNode;
  /** Text after the highlight */
  titleAfter?: ReactNode;
  sub: ReactNode;
  actions: ReactNode;
  stats: { value: string; label: string }[];
  visual: ReactNode;
  cards?: ReactNode;
  /** No ambient motion: static glows, no light streaks, no entrance animation on the visual */
  calm?: boolean;
  /** Optional slim glass strip that overlaps the hero's lower edge (rendered outside the clipped hero) */
  strip?: ReactNode;
}) {
  return (
    <>
      <section className={calm ? "tx-hero tx-hero-calm" : "tx-hero"} data-nav="dark">
        <div className="tx-orb tx-orb-a" aria-hidden="true" />
        <div className="tx-orb tx-orb-b" aria-hidden="true" />
        {!calm && (
          <div className="tx-streaks" aria-hidden="true">
            <i className="tx-streak tx-streak-1" />
            <i className="tx-streak tx-streak-2" />
            <i className="tx-streak tx-streak-3" />
          </div>
        )}
        <div className="tx-hero-inner">
          <div className="tx-hero-copy">
            <div className="tx-in tx-in-1">
              <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
            </div>
            <h1 className="tx-hero-title tx-in tx-in-2">
              {titleBefore && <span className="tx-title-line">{titleBefore}</span>}
              <span className="tx-title-line">
                <span className="tx-highlight">{highlight}</span>
                {titleAfter && <> {titleAfter}</>}
              </span>
            </h1>
            <p className="tx-hero-sub tx-in tx-in-3">{sub}</p>
            <div className="tx-hero-actions tx-in tx-in-4">{actions}</div>
            <div className="tx-in tx-in-5">
              <StatsStrip items={stats} />
            </div>
          </div>
          <div className={calm ? "tx-hero-visual" : "tx-hero-visual tx-in tx-in-3"}>
            {visual}
            {cards}
          </div>
        </div>
      </section>
      {strip && (
        <div className="tx-strip-wrap tx-in tx-in-5">
          <div className="tx-strip">{strip}</div>
        </div>
      )}
    </>
  );
}
