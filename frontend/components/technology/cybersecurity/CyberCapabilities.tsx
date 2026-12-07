import type { Dictionary } from "@/lib/content/dictionary";
import type { Vendor } from "@/lib/content/types";
import { ICONS } from "@/components/technology/shared/icons";
import CyberSectionHead from "./CyberSectionHead";

/**
 * Section 3: capabilities from `vendor.productFamilies`, as a bento grid: the first family is the large featured
 * tile, the others are smaller. Dark glass tiles, a cyan glow on the top edge, an icon in a hex badge, the text and
 * a few platform tags. No images needed.
 */
export default function CyberCapabilities({
  index,
  families,
  vendorName,
  dict,
}: {
  index: number;
  families: NonNullable<Vendor["productFamilies"]>;
  vendorName: string;
  dict: Dictionary;
}) {
  return (
    <section className="cv-sec cv-capabilities" id="cv-capabilities" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={dict.families.eyebrow} title={dict.families.title} accent={vendorName} lead={dict.families.lead} />
      <div className="cv-bento-wrap">
        <ul className="cv-bento" data-count={families.length}>
          {families.map((f, i) => (
            <li className={`cv-tile cv-panel${i === 0 ? " cv-tile-featured" : ""} reveal d${Math.min(i, 3)} hidden`} id={`cap-${f.slug}`} key={f.slug}>
              {i === 0 && <span className="cv-tile-mark" aria-hidden="true">{ICONS[f.icon]}</span>}
              <span className="cv-tile-top">
                <span className="cv-hex cv-hex-lg" aria-hidden="true">{ICONS[f.icon]}</span>
                {i === 0 && (
                  <span className="cv-tile-flag">
                    <i className="cv-led" aria-hidden="true" />
                    {dict.cyber.capabilities.featured}
                  </span>
                )}
              </span>
              <h3 className="cv-tile-title">{f.title}</h3>
              <p className="cv-tile-text">{f.text}</p>
              <ul className="cv-tags">
                {f.tags.slice(0, 4).map((t) => (
                  <li className="cv-tag" key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
