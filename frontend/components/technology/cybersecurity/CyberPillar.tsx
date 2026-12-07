import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/content/dictionary";
import type { Item } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { ICONS } from "@/components/technology/shared/icons";

/** Category page: the overview pillar (image panel with the intro on the left, the security domains as console rows on the right). */
export default function CyberPillar({
  locale,
  image,
  title,
  accent,
  desc,
  items,
  dict,
}: {
  locale: Locale;
  image: { src: string; alt: string };
  title: string;
  accent: string;
  desc: string;
  items: Item[];
  dict: Dictionary;
}) {
  return (
    <section className="cv-sec cv-pillar" id="overview" data-nav="dark">
      <div className="cv-pillar-grid">
        <div className="cv-pillar-media cv-panel reveal d1 hidden">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: "cover" }} loading="lazy" />
          <span className="cv-pillar-shade" aria-hidden="true" />
          <div className="cv-pillar-copy">
            <h2 className="cv-pillar-title">
              {title} <span className="cv-title-accent">{accent}</span>
            </h2>
            <p className="cv-pillar-desc">{desc}</p>
            <Link href={`/${locale}/contact`} className="cv-link">
              {dict.cyber.pillar.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <ul className="cv-pillar-list reveal d1 hidden">
          {items.map((it) => (
            <li className="cv-pitem" key={it.name}>
              <span className="cv-hex" aria-hidden="true">{ICONS[it.icon]}</span>
              <div>
                <h3 className="cv-pitem-name">{it.name}</h3>
                <p className="cv-pitem-desc">{it.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
