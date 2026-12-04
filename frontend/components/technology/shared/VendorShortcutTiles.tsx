import Image from "next/image";
import { quoteHref, type VendorDetail } from "@/lib/technology";
import { ICONS } from "./icons";
import PillButton from "./PillButton";
import SectionHead from "./SectionHead";

/** Category shortcut tiles with a "Request a quote" button each. */
export default function VendorShortcutTiles({ detail, locale }: { detail: VendorDetail; locale: string }) {
  const t = detail.shortcutTiles;
  return (
    <section className="tx-section tx-tiles" data-nav="light">
      <SectionHead eyebrow={t.eyebrow} title={t.title} accent={t.accent} />
      <ul className="tx-tile-grid">
        {t.items.map((it, n) => (
          <li className={`tx-tile reveal d${Math.min(n, 3)} hidden`} key={it.topic}>
            {it.image ? (
              <span className="tx-tile-media">
                <Image src={it.image.src} alt={it.image.alt} width={it.image.width} height={it.image.height} sizes="(max-width: 900px) 70vw, 340px" loading="lazy" />
              </span>
            ) : (
              <span className="tx-offer-icon">{ICONS[it.icon]}</span>
            )}
            <h3 className="tx-tile-title">{it.title}</h3>
            <p className="tx-tile-desc">{it.desc}</p>
            <PillButton href={quoteHref(locale, it.topic)} variant="outline">
              Request a quote <span aria-hidden="true">→</span>
            </PillButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
