import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import type { Item } from "@/lib/content/types";
import { ICONS } from "@/components/technology/shared/icons";
import SectionHead from "@/components/technology/shared/SectionHead";

/** Overview: the vendor's summary and capability pills. */
export function VendorOverview({ name, overview, capabilities, dict }: { name: string; overview: string; capabilities: string[]; dict: Dictionary }) {
  const t = dict.generic.overview;
  return (
    <section className="tx-section tx-overview" data-nav="light">
      <div className="tx-grid-orb" aria-hidden="true" />
      <SectionHead eyebrow={t.eyebrow} title={format(t.title, { vendor: name })} accent={t.accent} lead={overview} />
      <ul className="tx-pills reveal d1 hidden" aria-label={format(t.aria, { vendor: name })}>
        {capabilities.map((c) => (
          <li className="tx-pill" key={c}>
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Product families as pill cards. */
export function VendorFamilies({ name, items, dict }: { name: string; items: Item[]; dict: Dictionary }) {
  return (
    <section className="tx-section tx-families" data-nav="light">
      <SectionHead eyebrow={dict.families.eyebrow} title={dict.families.title} accent={name} lead={dict.generic.families.lead} />
      <ul className="tx-offer-grid">
        {items.map((item, n) => (
          <li className={`tx-offer-card reveal d${Math.min(n, 3)} hidden`} key={item.name}>
            <span className="tx-offer-icon">{ICONS[item.icon]}</span>
            <div>
              <h3 className="tx-offer-name">{item.name}</h3>
              <p className="tx-offer-desc">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Why we recommend it": three glass cards on the vendor's deep colour. */
export function VendorWhy({ name, why, dict }: { name: string; why: { title: string; desc: string }[]; dict: Dictionary }) {
  const t = dict.generic.why;
  return (
    <section className="tx-section tx-why" data-nav="dark">
      <div className="tx-orb tx-orb-b" aria-hidden="true" />
      <SectionHead dark eyebrow={t.eyebrow} title={t.title} accent={name} lead={t.lead} />
      <ul className="tx-why-grid">
        {why.map((w, n) => (
          <li className={`tx-why-card reveal d${n} hidden`} key={w.title}>
            <span className="tx-why-num" aria-hidden="true">
              {String(n + 1).padStart(2, "0")}
            </span>
            <h3 className="tx-why-title">{w.title}</h3>
            <p className="tx-why-desc">{w.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
