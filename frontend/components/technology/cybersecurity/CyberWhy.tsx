import type { Dictionary } from "@/lib/content/dictionary";
import type { Vendor } from "@/lib/content/types";
import CyberSectionHead from "./CyberSectionHead";

/**
 * Section 5: why work with us (`vendor.whyUs`). One dark panel: a large lead statement on the left, four numbered
 * trust rows with hex check bullets on the right. Stacks on narrow screens. The card flagged `featured` is listed first.
 */
export default function CyberWhy({ index, whyUs, dict }: { index: number; whyUs: NonNullable<Vendor["whyUs"]>; dict: Dictionary }) {
  const lead = whyUs.cards.find((c) => c.featured) ?? whyUs.cards[0];
  const rows = [lead, ...whyUs.cards.filter((c) => c !== lead)].slice(0, 4);
  return (
    <section className="cv-sec cv-why" id="cv-why" data-nav="dark">
      <div className="cv-why-panel cv-panel reveal hidden">
        <div className="cv-why-lead">
          <CyberSectionHead index={index} eyebrow={whyUs.eyebrow} title={whyUs.headline} accent={whyUs.highlight} lead={whyUs.paragraph} size="lg" />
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
