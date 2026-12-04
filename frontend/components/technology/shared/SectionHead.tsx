import type { ReactNode } from "react";

/** Section heading used below the hero: chip eyebrow (as on the home sections), title, lead text. */
export default function SectionHead({
  eyebrow,
  title,
  accent,
  lead,
  dark = false,
  top = false,
}: {
  eyebrow: string;
  title: ReactNode;
  accent: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  /** Align the lead paragraph with the top of the heading block instead of the bottom */
  top?: boolean;
}) {
  return (
    <div className={`tx-head reveal hidden${dark ? " tx-head-dark" : ""}${top ? " tx-head-top" : ""}`}>
      <div>
        <div className="tx-chip-eyebrow">
          <span className="tx-chip-eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </div>
        <h2 className="tx-title">
          {title} <span className="tx-title-accent">{accent}</span>
        </h2>
      </div>
      {lead && <p className="tx-lead">{lead}</p>}
    </div>
  );
}
