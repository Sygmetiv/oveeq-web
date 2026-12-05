import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import PillButton from "./PillButton";
import SectionHead from "./SectionHead";
import VendorArt from "./VendorArt";

/** Featured platforms: image or illustration on a soft glow, short spec lines and an enquiry button. No shop, so enquiries go to the contact page. */
export default function VendorProducts({
  platforms,
  locale,
  dict,
}: {
  platforms: NonNullable<Vendor["featuredPlatforms"]>;
  locale: string;
  dict: Dictionary;
}) {
  return (
    <section className="tx-section tx-products" data-nav="light">
      <SectionHead eyebrow={platforms.eyebrow} title={platforms.headline} accent={platforms.highlight} lead={platforms.paragraph} />
      <ul className="tx-product-grid">
        {platforms.items.map((p, n) => (
          <li className={`tx-product reveal d${Math.min(n, 3)} hidden`} key={p.topic}>
            <div className="tx-product-media">
              <span className="tx-cat-glow" aria-hidden="true" />
              {p.image && "art" in p.image ? (
                <VendorArt name={p.image.art} />
              ) : p.image ? (
                <Image src={p.image.src} alt={p.image.alt} width={p.image.width ?? 1000} height={p.image.height ?? 1000} sizes="(max-width: 900px) 70vw, 320px" loading="lazy" />
              ) : (
                <span className="tx-product-ph" aria-hidden="true" />
              )}
            </div>
            <span className="tx-product-kind">
              {p.kind}
              {!p.verified && <span className="tx-product-flag">Placeholder</span>}
            </span>
            <h3 className="tx-product-name">{p.name}</h3>
            <ul className="tx-product-specs">
              {p.text.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <PillButton href={quoteHref(locale, p.topic)}>
              {p.cta ?? dict.platforms.cta} <span aria-hidden="true">→</span>
            </PillButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
