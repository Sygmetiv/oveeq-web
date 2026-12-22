import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";
import StatsStrip from "./StatsStrip";

/**
 * Shared hero for technology pages: same container as the header, same height, same type scale and the
 * same position for eyebrow, heading, paragraph, buttons and stats. Only the data and the `media` slot differ.
 * The media slot is a fixed square box; whatever goes in scales to fit it.
 * Used by the Infrastructure category page and its vendor pages.
 */
export default function PageHero({
  eyebrow,
  eyebrowTone = "gold",
  titleBefore,
  highlight,
  titleAfter,
  sub,
  actions,
  stats,
  media,
  mediaCards,
  calm = false,
  strip,
  tone = "dark",
  crumbs,
  below,
}: {
  eyebrow: string;
  eyebrowTone?: "gold" | "vendor";
  /** Text before the highlight, on its own line */
  titleBefore?: ReactNode;
  /** The highlighted phrase: never wraps, never splits */
  highlight: ReactNode;
  titleAfter?: ReactNode;
  /** Keep to about 3 to 4 lines (max 60ch wide) */
  sub: ReactNode;
  actions: ReactNode;
  /** Exactly three items */
  stats: { value: string; label: string }[];
  media: ReactNode;
  /** Floating glass cards, positioned inside the media box */
  mediaCards?: ReactNode;
  /** No ambient motion: static glow, no light streaks */
  calm?: boolean;
  /** Optional slim band directly below the hero (a sibling, not part of the hero): it never changes the hero's height */
  strip?: ReactNode;
  /** "light" gives a pale hero with dark text (Software pages); the default "dark" output is unchanged */
  tone?: "dark" | "light";
  /** Optional row above the eyebrow (Services breadcrumb) */
  crumbs?: ReactNode;
  /** Optional row under the buttons (Services topic chips) */
  below?: ReactNode;
}) {
  return (
    <>
    <section className={["pg-hero", calm && "pg-hero-calm", tone === "light" && "pg-hero-light"].filter(Boolean).join(" ")} data-nav={tone}>
      <div className="tx-orb tx-orb-a" aria-hidden="true" />
      <div className="tx-orb tx-orb-b" aria-hidden="true" />
      {!calm && (
        <div className="tx-streaks" aria-hidden="true">
          <i className="tx-streak tx-streak-1" />
          <i className="tx-streak tx-streak-2" />
          <i className="tx-streak tx-streak-3" />
        </div>
      )}
      <div className="pg-hero-container">
        <div className="pg-hero-main">
          <div className="pg-hero-copy">
            {crumbs}
            <div className="tx-in tx-in-1">
              <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
            </div>
            <h1 className="pg-hero-title tx-in tx-in-2">
              {titleBefore && <span className="tx-title-line">{titleBefore}</span>}
              <span className="tx-title-line">
                <span className="tx-highlight">{highlight}</span>
                {titleAfter && <> {titleAfter}</>}
              </span>
            </h1>
            <p className="pg-hero-sub tx-in tx-in-3">{sub}</p>
            <div className="pg-hero-actions tx-in tx-in-4">{actions}</div>
            {below}
          </div>
          <div className={calm ? "pg-hero-media" : "pg-hero-media tx-in tx-in-3"}>
            <div className="pg-hero-media-box">
              {media}
              {mediaCards}
            </div>
          </div>
        </div>
        <div className="pg-hero-stats tx-in tx-in-5">
          <StatsStrip items={stats} />
        </div>
      </div>
    </section>
    {strip && (
      <div className="pg-strip" role="note">
        <div className="pg-strip-inner">{strip}</div>
      </div>
    )}
    </>
  );
}
