import type { Dictionary } from "@/lib/content/dictionary";
import PillButton from "@/components/technology/shared/PillButton";

/**
 * Closing call to action as a full-width angular "alert strip": an accent edge on the left, a small status line
 * (dictionary), the existing tag and title, and the chamfered button. Same data and link as the shared CTA it replaces.
 */
export default function CyberCta({ href, tag, title, button, dict }: { href: string; tag: string; title: string; button: string; dict: Dictionary }) {
  return (
    <section className="cv-alert" data-nav="dark">
      <div className="cv-alert-inner">
        <div className="cv-alert-body">
          <p className="cv-alert-status">
            <i className="cv-led" aria-hidden="true" />
            {dict.cyber.alert.status}
          </p>
          <p className="cv-alert-tag">{tag}</p>
          <h2 className="cv-alert-title">{title}</h2>
        </div>
        <PillButton href={href}>
          {button} <span aria-hidden="true">→</span>
        </PillButton>
      </div>
    </section>
  );
}
