import type { ReactNode } from "react";

/**
 * Console-style section head used by every Cyber section: an index label ("01 / <label>") with a thin line running
 * to the right, the title below it, and the paragraph directly under the title in a narrow column.
 * The index comes from the section order (CyberVendorPage / category template); the words come from the data.
 */
export default function CyberSectionHead({
  index,
  eyebrow,
  title,
  accent,
  lead,
  size = "md",
}: {
  index: number;
  eyebrow: string;
  title: ReactNode;
  accent: ReactNode;
  lead?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <header className="cv-head">
      <p className="cv-head-meta">
        <span className="cv-head-idx">{String(index).padStart(2, "0")} /</span>
        <span className="cv-head-label">{eyebrow}</span>
        <span className="cv-head-line" aria-hidden="true" />
      </p>
      <h2 className={size === "lg" ? "cv-title cv-title-lg" : "cv-title"}>
        {title} <span className="cv-title-accent">{accent}</span>
      </h2>
      {lead && <p className="cv-lead">{lead}</p>}
    </header>
  );
}
