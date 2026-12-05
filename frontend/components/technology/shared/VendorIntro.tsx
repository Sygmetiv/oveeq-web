import Image from "next/image";
import type { Vendor } from "@/lib/content/types";
import { ICONS } from "./icons";

/**
 * Intro under the hero, two columns: eyebrow, headline, paragraph and four benefits on the left;
 * one image in a large rounded panel with floating pills on the right. All copy comes from `vendor.intro`.
 * Without an image the panel shows a vendor-tinted placeholder.
 */
export default function VendorIntro({ intro }: { intro: NonNullable<Vendor["intro"]> }) {
  const { eyebrow, headline, highlight, paragraph, benefits, image, pills } = intro;
  return (
    <section className="tx-section tx-intro" data-nav="light">
      <div className="tx-grid-orb" aria-hidden="true" />
      <div className="tx-intro-grid">
        <div className="tx-intro-left reveal hidden">
          <div className="tx-chip-eyebrow">
            <span className="tx-chip-eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </div>
          <h2 className="tx-title tx-intro-title">
            {headline} <span className="tx-title-accent tx-nw">{highlight}</span>
          </h2>
          <p className="tx-intro-para">{paragraph}</p>
          <ul className="tx-intro-benefits">
            {benefits.map((b) => (
              <li className="tx-intro-benefit" key={b.title}>
                <span className="tx-intro-benefit-icon" aria-hidden="true">{ICONS[b.icon]}</span>
                <div>
                  <h3 className="tx-intro-benefit-title">{b.title}</h3>
                  <p className="tx-intro-benefit-text">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={`tx-intro-visual reveal d1 hidden${image ? " has-img" : ""}`}>
          {image ? (
            <Image className="tx-intro-visual-img" src={image.src} alt={image.alt} width={image.width ?? 1536} height={image.height ?? 1024} sizes="(max-width: 900px) 480px, 45vw" priority={false} />
          ) : (
            <div className="tx-intro-visual-ph" aria-hidden="true" />
          )}
          {pills.map((label) => (
            <span className="tx-float-pill" key={label}>{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
