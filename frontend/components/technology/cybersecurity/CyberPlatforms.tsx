import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import PillButton from "@/components/technology/shared/PillButton";
import SectionHead from "@/components/technology/shared/SectionHead";
import VendorArt from "@/components/technology/shared/VendorArt";

/**
 * Section 7: featured platforms (`vendor.featuredPlatforms`, exactly three). Each card carries its own illustration
 * (or a photo, or a vendor-tinted placeholder when there is none), a few spec lines and an enquiry button.
 */
export default function CyberPlatforms({ platforms, locale, dict }: { platforms: NonNullable<Vendor["featuredPlatforms"]>; locale: string; dict: Dictionary }) {
  return (
    <section className="cv-sec cv-platforms" data-nav="dark">
      <SectionHead eyebrow={platforms.eyebrow} title={platforms.headline} accent={platforms.highlight} lead={platforms.paragraph} dark />
      <ul className="cv-plat-grid">
        {platforms.items.map((p, i) => (
          <li className={`cv-plat reveal d${Math.min(i, 3)} hidden`} key={p.topic}>
            <div className="cv-plat-media">
              {p.image && "art" in p.image ? (
                <VendorArt name={p.image.art} />
              ) : p.image ? (
                <Image src={p.image.src} alt={p.image.alt} width={p.image.width ?? 1000} height={p.image.height ?? 1000} sizes="(max-width: 900px) 70vw, 320px" loading="lazy" />
              ) : (
                <span className="cv-plat-ph" aria-hidden="true" />
              )}
            </div>
            <span className="cv-plat-kind">
              {p.kind}
              {!p.verified && <span className="cv-plat-flag">{dict.cyber.platforms.placeholder}</span>}
            </span>
            <h3 className="cv-plat-name">{p.name}</h3>
            <ul className="cv-plat-specs">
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
