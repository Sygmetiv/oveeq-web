import type { Dictionary } from "@/lib/content/dictionary";
import type { Vendor } from "@/lib/content/types";

/**
 * Section 5: why work with us (`vendor.whyUs`). One dark panel: a large lead statement on the left, four numbered
 * trust rows with hex check bullets on the right. Stacks on narrow screens. The card flagged `featured` is listed first.
 */
export default function CyberWhy({ whyUs, dict }: { whyUs: NonNullable<Vendor["whyUs"]>; dict: Dictionary }) {
  const lead = whyUs.cards.find((c) => c.featured) ?? whyUs.cards[0];
  const rows = [lead, ...whyUs.cards.filter((c) => c !== lead)].slice(0, 4);
  return (
    <section className="cv-sec cv-why" data-nav="dark">
      <div className="cv-why-panel reveal hidden">
        <div className="cv-why-lead">
          <div className="cv-eyebrow">
            <span className="cv-eyebrow-dot" aria-hidden="true" />
            {whyUs.eyebrow}
          </div>
          <h2 className="cv-why-title">
            {whyUs.headline} <span className="cv-title-accent">{whyUs.highlight}</span>
          </h2>
          <p className="cv-lead">{whyUs.paragraph}</p>
        </div>
        <ol className="cv-why-rows" aria-label={dict.cyber.why.listAria}>
          {rows.map((r, i) => (
            <li className="cv-why-row" key={r.title}>
              <span className="cv-why-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="cv-why-row-title">
                  <span className="cv-check" aria-hidden="true" />
                  {r.title}
                </h3>
                <p className="cv-why-row-text">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
