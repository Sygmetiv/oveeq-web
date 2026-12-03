import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Item } from "@/lib/technology";
import { ICONS } from "./icons";

/** Services-page pillar: image card on the left, service list on the right. Light or navy. */
export default function PillarBlock({
  locale,
  variant,
  image,
  title,
  accent,
  desc,
  items,
}: {
  locale: Locale;
  variant: "light" | "navy";
  image: { src: string; alt: string };
  title: string;
  accent: string;
  desc: string;
  items: Item[];
}) {
  return (
    <section
      className={variant === "navy" ? "pillar pillar-navy" : "pillar"}
      id="overview"
      data-nav={variant === "navy" ? "dark" : "light"}
    >
      <div className="pillar-inner">
        <div className="pillar-left reveal d1 hidden" data-nav="dark">
          <img className="pillar-left-img" src={image.src} alt={image.alt} loading="lazy" />{" "}
          <div className="pillar-left-overlay" />
          <div className="pillar-left-content">
            <h2 className="pillar-title">
              {title} <span className="accent">{accent}</span>
            </h2>
            <p className="pillar-desc">{desc}</p>{" "}
            <Link href={`/${locale}/contact`} className="pillar-cta">
              <span>Get a Quote</span>
              <div className="pillar-cta-arrow" />
            </Link>
          </div>
        </div>
        <div className="service-list reveal d1 hidden">
          {items.map((item) => (
            <div className="service-item" key={item.name}>
              <div className="si-icon">{ICONS[item.icon]}</div>
              <div>
                <div className="si-name">{item.name}</div>
                <p className="si-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
