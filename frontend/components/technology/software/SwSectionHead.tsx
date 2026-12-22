import { ICONS, type IconKey } from "@/components/technology/shared/icons";

/**
 * Software section head: a small icon chip with an uppercase label, a large title and a short paragraph directly below
 * (max 60ch), left-aligned. Shared by every section of the Software template.
 */
export default function SwSectionHead({ icon, eyebrow, title, accent, lead }: { icon: IconKey; eyebrow: string; title: string; accent?: string; lead?: string }) {
  return (
    <header className="sw-head">
      <p className="sw-head-label">
        <span className="sw-chip" aria-hidden="true">
          {ICONS[icon]}
        </span>
        <span>{eyebrow}</span>
      </p>
      <h2 className="sw-title">
        {title}
        {accent && (
          <>
            {" "}
            <span className="sw-title-accent">{accent}</span>
          </>
        )}
      </h2>
      {lead && <p className="sw-lead">{lead}</p>}
    </header>
  );
}
