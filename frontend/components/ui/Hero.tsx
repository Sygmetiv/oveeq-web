import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Page hero. Two tones only: `dark` (navy) and `light` (pale blue).
 * `media` is an optional image/illustration shown beside the text (below it on phones).
 */
export default function Hero({
  tone = "dark",
  eyebrow,
  title,
  accent,
  after,
  lede,
  actions,
  media,
  mediaBelow = false,
  crumb,
  top,
  id,
}: {
  tone?: "dark" | "light";
  eyebrow?: string;
  title: ReactNode;
  accent?: ReactNode;
  /** Text that follows the accent phrase in the headline */
  after?: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  /** Wide banner images: show the media under the text instead of beside it */
  mediaBelow?: boolean;
  /** Link back to the parent page, shown above the eyebrow */
  crumb?: { href: string; label: string };
  /** Anything to show above the eyebrow (a breadcrumb trail) */
  top?: ReactNode;
  id?: string;
}) {
  return (
    <section className={`ds-hero ds-hero--${tone}`} id={id} data-nav={tone === "dark" ? "dark" : "light"}>
      <div className="ds-container">
        <div className={`ds-hero__grid${media && !mediaBelow ? " ds-hero__grid--media" : ""}`}>
          <div>
            {top}
            {crumb && (
              <Link href={crumb.href} className="ds-crumb">
                <span aria-hidden="true">← </span>
                {crumb.label}
              </Link>
            )}
            {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
            <h1 className="ds-h1">
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="ds-accent">{accent}</span>
                </>
              )}
              {after && <> {after}</>}
            </h1>
            {lede && <p className="ds-lede">{lede}</p>}
            {actions && <div className="ds-actions">{actions}</div>}
          </div>
          {media && <figure className="ds-hero__media">{media}</figure>}
        </div>
      </div>
    </section>
  );
}
