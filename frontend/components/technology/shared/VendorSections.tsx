import { ICONS } from "@/components/technology/shared/icons";
import SectionHead from "@/components/technology/shared/SectionHead";
import type { ThemedVendor } from "@/lib/technology";

/** Overview: the vendor's summary and capability pills. */
export function VendorOverview({ vendor }: { vendor: ThemedVendor }) {
  return (
    <section className="tx-section tx-overview" data-nav="light">
      <div className="tx-grid-orb" aria-hidden="true" />
      <SectionHead
        eyebrow="Overview"
        title={`${vendor.name} in`}
        accent="our practice."
        lead={vendor.overview}
      />
      <ul className="tx-pills reveal d1 hidden" aria-label={`${vendor.name} capabilities`}>
        {vendor.capabilities.map((c) => (
          <li className="tx-pill" key={c}>
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Product families as pill cards (the vendor's items from the data file). */
export function VendorFamilies({ vendor }: { vendor: ThemedVendor }) {
  return (
    <section className="tx-section tx-families" data-nav="light">
      <SectionHead
        eyebrow="Product families"
        title="What we do with"
        accent={vendor.name}
        lead="The product families we specify, deploy and support."
      />
      <ul className="tx-offer-grid">
        {vendor.items.map((item, n) => (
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
export function VendorWhy({ vendor }: { vendor: ThemedVendor }) {
  return (
    <section className="tx-section tx-why" data-nav="dark">
      <div className="tx-orb tx-orb-b" aria-hidden="true" />
      <SectionHead
        dark
        eyebrow="Why we recommend it"
        title={`Why we recommend`}
        accent={vendor.name}
        lead="Honest reasons, and honest limits."
      />
      <ul className="tx-why-grid">
        {vendor.why.map((w, n) => (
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
