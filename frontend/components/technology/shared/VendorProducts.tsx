import Image from "next/image";
import { quoteHref, type VendorDetail } from "@/lib/technology";
import PillButton from "./PillButton";
import SectionHead from "./SectionHead";

/** Featured products: image on a soft glow, three spec bullets and a "Request a quote" button. No shop, so quotes go to the contact page. */
export default function VendorProducts({ detail, locale }: { detail: VendorDetail; locale: string }) {
  const f = detail.featuredProducts;
  return (
    <section className="tx-section tx-products" data-nav="light">
      <SectionHead eyebrow={f.eyebrow} title={f.title} accent={f.accent} lead={f.lead} />
      <ul className="tx-product-grid">
        {f.items.map((p, n) => (
          <li className={`tx-product reveal d${Math.min(n, 3)} hidden`} key={p.topic}>
            <div className="tx-product-media">
              <span className="tx-cat-glow" aria-hidden="true" />
              <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(max-width: 900px) 70vw, 320px" loading="lazy" />
            </div>
            <span className="tx-product-kind">
              {p.kind}
              {!p.verified && <span className="tx-product-flag">Placeholder</span>}
            </span>
            <h3 className="tx-product-name">{p.name}</h3>
            <ul className="tx-product-specs">
              {p.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <PillButton href={quoteHref(locale, p.topic)}>
              Request a quote <span aria-hidden="true">→</span>
            </PillButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
