import type { ReactNode } from "react";

export type SectionTone = "light" | "pale" | "dark";

/** A page band: consistent vertical rhythm, one 1200px container, light / pale / dark surface. */
export default function Section({
  tone = "light",
  id,
  label,
  className = "",
  fade = true,
  children,
}: {
  tone?: SectionTone;
  id?: string;
  /** Accessible name when the section has no visible heading to point at */
  label?: string;
  className?: string;
  fade?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`ds-section ds-section--${tone}${className ? " " + className : ""}`}
      data-nav={tone === "dark" ? "dark" : "light"}
    >
      <div className={`ds-container${fade ? " ds-fade" : ""}`}>{children}</div>
    </section>
  );
}
