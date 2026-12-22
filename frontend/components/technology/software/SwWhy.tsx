import { ICONS } from "@/components/technology/shared/icons";
import type { Vendor } from "@/lib/content/types";
import SwSectionHead from "./SwSectionHead";

/** Section 4: why work with us. A soft tinted panel in two columns: the lead card (slightly larger) and the others as check-list rows. */
export default function SwWhy({ id, whyUs }: { id: string; whyUs: NonNullable<Vendor["whyUs"]> }) {
  const lead = whyUs.cards.find((c) => c.featured) ?? whyUs.cards[0];
  const rest = whyUs.cards.filter((c) => c !== lead);
  return (
    <section className="sw-sec sw-sec-tint" id={id} data-nav="light">
      <div className="sw-why">
        <SwSectionHead icon="managed-it" eyebrow={whyUs.eyebrow} title={whyUs.headline} accent={whyUs.highlight} lead={whyUs.paragraph} />
        <div className="sw-why-grid">
          <div className="sw-why-lead">
            <span className="sw-chip sw-chip-xl" aria-hidden="true">
              {ICONS[lead.icon]}
            </span>
            <h3 className="sw-why-lead-title">{lead.title}</h3>
            <p className="sw-why-lead-text">{lead.text}</p>
          </div>
          <ul className="sw-checks">
            {rest.map((c) => (
              <li className="sw-check-row" key={c.title}>
                <span className="sw-tick" aria-hidden="true" />
                <div>
                  <h3 className="sw-check-title">{c.title}</h3>
                  <p className="sw-check-text">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
