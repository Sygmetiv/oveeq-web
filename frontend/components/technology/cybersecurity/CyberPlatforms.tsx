import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import PillButton from "@/components/technology/shared/PillButton";
import VendorArt from "@/components/technology/shared/VendorArt";
import CyberSectionHead from "./CyberSectionHead";

/**
 * Section 7: featured platforms (`vendor.featuredPlatforms`, exactly three) as a "controls table": three full-width
 * rows. Each row: a hex-framed illustration (or photo, or a vendor-tinted placeholder), the kind label and platform
 * name, the spec lines, and the enquiry button on the right. On phones a row stacks and the button is full width.
 */
export default function CyberPlatforms({ index, platforms, locale, dict }: { index: number; platforms: NonNullable<Vendor["featuredPlatforms"]>; locale: string; dict: Dictionary }) {
  return (
    <section className="cv-sec cv-platforms" id="cv-platforms" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={platforms.eyebrow} title={platforms.headline} accent={platforms.highlight} lead={platforms.paragraph} />
      <ul className="cv-ctl">
        {platforms.items.map((p, i) => (
          <li className={`cv-ctl-row cv-panel reveal d${Math.min(i, 3)} hidden`} key={p.topic}>
            <div className="cv-ctl-media" aria-hidden={p.image && "art" in p.image ? true : undefined}>
              {p.image && "art" in p.image ? (
                <VendorArt name={p.image.art} />
              ) : p.image ? (
                <Image src={p.image.src} alt={p.image.alt} width={p.image.width ?? 1000} height={p.image.height ?? 1000} sizes="(max-width: 860px) 40vw, 160px" loading="lazy" />
              ) : (
                <span className="cv-ctl-ph" aria-hidden="true" />
              )}
            </div>
            <div className="cv-ctl-body">
              <p className="cv-ctl-kind">
                <i className="cv-led" aria-hidden="true" />
                {p.kind}
                {!p.verified && <span className="cv-ctl-flag">{dict.cyber.platforms.placeholder}</span>}
              </p>
              <h3 className="cv-ctl-name">{p.name}</h3>
              <ul className="cv-ctl-specs">
                {p.text.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <PillButton href={quoteHref(locale, p.topic)}>
              {p.cta ?? dict.platforms.cta} <span aria-hidden="true">→</span>
            </PillButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
