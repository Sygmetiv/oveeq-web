import type { ReactNode } from "react";
import Section from "./Section";

/** Closing call-to-action band. Pass the buttons as children (one primary at most). */
export default function ClosingCta({
  title,
  accent,
  text,
  children,
}: {
  title: ReactNode;
  accent?: ReactNode;
  text?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Section tone="dark" className="ds-cta">
      <h2 className="ds-h2">
        {title}
        {accent && (
          <>
            {" "}
            <span className="ds-accent">{accent}</span>
          </>
        )}
      </h2>
      {text && <p className="ds-lede">{text}</p>}
      <div className="ds-actions">{children}</div>
    </Section>
  );
}
