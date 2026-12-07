import type { Dictionary } from "@/lib/content/dictionary";
import PillButton from "@/components/technology/shared/PillButton";

/** Closing call to action: a light split banner over a vendor-tinted mesh. Text from the vendor's `cta` (or the dictionary default). */
export default function SwCta({ href, tag, title, button, dict }: { href: string; tag: string; title: string; button: string; dict: Dictionary }) {
  return (
    <section className="sw-cta" data-nav="light">
      <div className="sw-cta-inner">
        <div className="sw-cta-body">
          <p className="sw-cta-tag">{tag}</p>
          <h2 className="sw-cta-title">{title}</h2>
          <p className="sw-cta-status">
            <i className="sw-dot" aria-hidden="true" />
            {dict.software.cta.status}
          </p>
        </div>
        <PillButton href={href}>
          {button} <span aria-hidden="true">→</span>
        </PillButton>
      </div>
    </section>
  );
}
