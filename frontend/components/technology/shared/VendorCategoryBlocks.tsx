import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import { ICONS } from "./icons";
import PillButton from "./PillButton";
import SectionHead from "./SectionHead";
import VendorArt from "./VendorArt";

/** Product families as large oval blocks with the image on a vendor-tinted glow, alternating left and right. */
export default function VendorCategoryBlocks({
  families,
  vendorName,
  locale,
  dict,
}: {
  families: NonNullable<Vendor["productFamilies"]>;
  vendorName: string;
  locale: string;
  dict: Dictionary;
}) {
  return (
    <section className="tx-section tx-families tx-cats" data-nav="light">
      <SectionHead eyebrow={dict.families.eyebrow} title={dict.families.title} accent={vendorName} lead={dict.families.lead} />
      <div className="tx-cat-list">
        {families.map((c, i) => (
          <article className={`tx-cat${i % 2 ? " tx-cat-flip" : ""} reveal hidden`} id={`cat-${c.slug}`} key={c.slug}>
            <div className="tx-cat-media">
              <span className="tx-cat-glow" aria-hidden="true" />
              {c.image && "art" in c.image ? (
                <span className="tx-cat-photo tx-cat-art">
                  <VendorArt name={c.image.art} />
                </span>
              ) : c.image ? (
                <span className="tx-cat-photo">
                  <Image src={c.image.src} alt={c.image.alt} width={c.image.width ?? 800} height={c.image.height ?? 600} sizes="(max-width: 900px) 88vw, 520px" loading="lazy" />
                </span>
              ) : (
                <span className="tx-cat-photo tx-cat-art tx-cat-ph" aria-hidden="true">
                  {ICONS[c.icon]}
                </span>
              )}
            </div>
            <div className="tx-cat-body">
              <span className="tx-offer-icon">{ICONS[c.icon]}</span>
              <h3 className="tx-cat-title">{c.title}</h3>
              <p className="tx-cat-desc">{c.text}</p>
              <ul className="tx-cat-bullets">
                {c.tags.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <PillButton href={quoteHref(locale, format(`{vendor}: ${c.title}`, { vendor: vendorName }))} variant="outline">
                {dict.families.cta} <span aria-hidden="true">→</span>
              </PillButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
