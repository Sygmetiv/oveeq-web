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
  lede,
  actions,
  media,
  mediaBelow = false,
  id,
}: {
  tone?: "dark" | "light";
  eyebrow?: string;
  title: ReactNode;
  accent?: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  /** Wide banner images: show the media under the text instead of beside it */
  mediaBelow?: boolean;
  id?: string;
}) {
  return (
    <section className={`ds-hero ds-hero--${tone}`} id={id} data-nav={tone === "dark" ? "dark" : "light"}>
      <div className="ds-container">
        <div className={`ds-hero__grid${media && !mediaBelow ? " ds-hero__grid--media" : ""}`}>
          <div>
            {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
            <h1 className="ds-h1">
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="ds-accent">{accent}</span>
                </>
              )}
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
