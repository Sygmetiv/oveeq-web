import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";
import { ICONS } from "@/components/technology/shared/icons";
import type { Vendor } from "@/lib/content/types";
import SwSectionHead from "./SwSectionHead";

/** Section 1: overview. Left: the text and three benefit rows. Right: an "app window" summary built only from the vendor data (area, areas as chips, step count). */
export default function SwOverview({ id, intro, vendor, dict }: { id: string; intro: NonNullable<Vendor["intro"]>; vendor: Vendor; dict: Dictionary }) {
  const g = dict.software.glance;
  return (
    <section className="sw-sec" id={id} data-nav="light">
      <div className="sw-overview">
        <div className="sw-overview-text">
          <SwSectionHead icon="cyber-consulting" eyebrow={intro.eyebrow} title={intro.headline} accent={intro.highlight} lead={intro.paragraph} />
          <ul className="sw-benefits">
            {intro.benefits.map((b) => (
              <li className="sw-benefit" key={b.title}>
                <span className="sw-chip sw-chip-lg" aria-hidden="true">
                  {ICONS[b.icon]}
                </span>
                <div>
                  <h3 className="sw-benefit-title">{b.title}</h3>
                  <p className="sw-benefit-text">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="sw-window sw-glance" role="group" aria-label={format(g.aria, { vendor: vendor.name })}>
          <div className="sw-chrome" aria-hidden="true">
            <i /> <i /> <i />
            <span className="sw-chrome-title">{format(g.title, { vendor: vendor.name })}</span>
          </div>
          {intro.image ? (
            <div className="sw-glance-img">
              <Image src={intro.image.src} alt={intro.image.alt} width={intro.image.width ?? 1200} height={intro.image.height ?? 800} sizes="(max-width: 900px) 90vw, 560px" loading="lazy" />
            </div>
          ) : (
          <div className="sw-glance-body">
            {vendor.area && (
              <p className="sw-glance-row">
                <span className="sw-glance-k">{g.area}</span>
                <span className="sw-edition">{dict.software.areaNames[vendor.area]}</span>
              </p>
            )}
            {vendor.productFamilies && (
              <div className="sw-glance-block">
                <p className="sw-glance-k">{g.areas}</p>
                <ul className="sw-chips">
                  {vendor.productFamilies.map((f) => (
                    <li className="sw-chip-tag" key={f.slug}>
                      {f.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ul className="sw-glance-stats">
              {vendor.productFamilies && (
                <li>
                  <span className="sw-glance-num">{vendor.productFamilies.length}</span>
                  <span className="sw-glance-k">{g.areas}</span>
                </li>
              )}
              {vendor.process && (
                <li>
                  <span className="sw-glance-num">{vendor.process.steps.length}</span>
                  <span className="sw-glance-k">{g.steps}</span>
                </li>
              )}
            </ul>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
