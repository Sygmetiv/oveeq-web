import type { VendorDetail } from "@/lib/technology";
import { ICONS } from "./icons";
import SectionHead from "./SectionHead";

/** "Why work with us": one large dark lead card (the item flagged `featured`) beside two lighter cards, numbered 01 to 03. */
export default function VendorBenefits({ detail }: { detail: VendorDetail }) {
  const b = detail.benefits;
  const lead = b.items.find((i) => i.featured) ?? b.items[0];
  const ordered = [lead, ...b.items.filter((i) => i !== lead)];
  return (
    <section className="tx-section tx-benefits" data-nav="light">
      <SectionHead eyebrow={b.eyebrow} title={b.title} accent={b.accent} lead={b.lead} top />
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
