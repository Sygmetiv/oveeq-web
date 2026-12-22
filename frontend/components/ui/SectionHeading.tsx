import type { ReactNode } from "react";

/** Eyebrow + H2 + optional lede. `accent` is the highlighted part of the title. */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  lede,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  accent?: ReactNode;
  lede?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <header className={`ds-heading${center ? " ds-heading--center" : ""}`}>
      {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
      <h2 className="ds-h2" id={id}>
        {title}
        {accent && (
          <>
            {" "}
            <span className="ds-accent">{accent}</span>
          </>
        )}
      </h2>
      {lede && <p className="ds-lede">{lede}</p>}
    </header>
  );
}
