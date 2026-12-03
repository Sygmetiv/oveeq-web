import type { ReactNode } from "react";

/** Partners-page hero (page-hero / ph-inner / ind-note), without the pill row. */
export default function TechPageHero({
  tag,
  title,
  accent,
  sub,
  note,
}: {
  tag: string;
  title: string;
  accent: string;
  sub: string;
  /** Text after the bold "Vendor independent by design." */
  note: ReactNode;
}) {
  return (
    <section className="page-hero" data-nav="dark">
      <div className="ph-orb ph-orb1" />
      <div className="ph-inner">
        <div>
          <div className="ph-tag">{tag}</div>
          <h1 className="ph-title">
            {title}
            <br />
            <span className="accent">{accent}</span>
          </h1>
        </div>
        <div>
          <p className="ph-sub">{sub}</p>
          <div className="ind-note">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>{" "}
            <div className="ind-note-text">
              <strong>Vendor independent by design.</strong> {note}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
