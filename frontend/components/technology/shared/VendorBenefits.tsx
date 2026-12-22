import type { Vendor } from "@/lib/content/types";
import { ICONS } from "./icons";
import SectionHead from "./SectionHead";

/** "Why work with us": one large dark lead card (the card flagged `featured`) beside two lighter cards, numbered 01 to 03. */
export default function VendorBenefits({ whyUs }: { whyUs: NonNullable<Vendor["whyUs"]> }) {
  const lead = whyUs.cards.find((i) => i.featured) ?? whyUs.cards[0];
  const ordered = [lead, ...whyUs.cards.filter((i) => i !== lead)];
  return (
    <section className="tx-section tx-benefits" data-nav="light">
      <SectionHead eyebrow={whyUs.eyebrow} title={whyUs.headline} accent={whyUs.highlight} lead={whyUs.paragraph} top />
      <ul className="tx-benefit-layout">
        {ordered.map((it, n) => (
          <li className={`tx-benefit${n === 0 ? " tx-benefit-lead" : ""} reveal d${Math.min(n, 3)} hidden`} key={it.title}>
            <span className="tx-benefit-top">
              <span className="tx-benefit-badge">{ICONS[it.icon]}</span>
              <span className="tx-benefit-num" aria-hidden="true">
                {String(n + 1).padStart(2, "0")}
              </span>
            </span>
            <h3 className="tx-benefit-title">{it.title}</h3>
            <p className="tx-benefit-desc">{it.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
