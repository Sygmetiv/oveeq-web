import Image from "next/image";
import { quoteHref, type VendorDetail } from "@/lib/technology";
import { ICONS } from "./icons";
import PillButton from "./PillButton";
import SectionHead from "./SectionHead";

/** Product categories as large oval blocks with the image on a vendor-tinted glow, alternating left and right. */
export default function VendorCategoryBlocks({ detail, vendorName, locale }: { detail: VendorDetail; vendorName: string; locale: string }) {
  return (
    <section className="tx-section tx-families tx-cats" data-nav="light">
      <SectionHead eyebrow="Product families" title="What we do with" accent={vendorName} lead="The product areas we specify, deploy and support." />
      <div className="tx-cat-list">
        {detail.categories.map((c, i) => (
          <article className={`tx-cat${i % 2 ? " tx-cat-flip" : ""} reveal hidden`} id={`cat-${c.slug}`} key={c.slug}>
            <div className="tx-cat-media">
              <span className="tx-cat-glow" aria-hidden="true" />
              <span className="tx-cat-photo">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  width={c.image.width}
                  height={c.image.height}
                  sizes="(max-width: 900px) 88vw, 520px"
                  loading="lazy"
                />
              </span>
            </div>
            <div className="tx-cat-body">
              <span className="tx-offer-icon">{ICONS[c.icon]}</span>
              <h3 className="tx-cat-title">{c.title}</h3>
              <p className="tx-cat-desc">{c.summary}</p>
              <ul className="tx-cat-bullets">
                {c.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <PillButton href={quoteHref(locale, `${vendorName}: ${c.title}`)} variant="outline">
                Talk to an expert <span aria-hidden="true">→</span>
              </PillButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
