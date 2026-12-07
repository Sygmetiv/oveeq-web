import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Vendor } from "@/lib/content/types";
import PillButton from "@/components/technology/shared/PillButton";
import VendorArt from "@/components/technology/shared/VendorArt";
import SwSectionHead from "./SwSectionHead";

/** Section 5: featured platforms (exactly three) as "app cards": a window bar (three dots and the product kind), the illustration or image, spec lines and a button. */
export default function SwPlatforms({ id, platforms, locale, dict }: { id: string; platforms: NonNullable<Vendor["featuredPlatforms"]>; locale: string; dict: Dictionary }) {
  return (
    <section className="sw-sec" id={id} data-nav="light">
      <SwSectionHead icon="servers-storage" eyebrow={platforms.eyebrow} title={platforms.headline} accent={platforms.highlight} lead={platforms.paragraph} />
      <ul className="sw-apps">
        {platforms.items.map((p) => (
          <li className="sw-window sw-app" key={p.topic}>
            <div className="sw-chrome">
              <i aria-hidden="true" /> <i aria-hidden="true" /> <i aria-hidden="true" />
              <span className="sw-chrome-title">{p.kind}</span>
            </div>
            <div className="sw-app-media" aria-hidden="true">
              {p.image && "art" in p.image ? (
                <VendorArt name={p.image.art} />
              ) : p.image ? (
                <Image src={p.image.src} alt="" width={p.image.width ?? 1000} height={p.image.height ?? 1000} sizes="(max-width: 700px) 70vw, 280px" loading="lazy" />
              ) : (
                <span className="sw-ph" />
              )}
            </div>
            <div className="sw-app-body">
              <h3 className="sw-app-name">{p.name}</h3>
              <ul className="sw-specs">
                {p.text.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <PillButton href={quoteHref(locale, p.topic)}>
                {p.cta ?? dict.platforms.cta} <span aria-hidden="true">→</span>
              </PillButton>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
