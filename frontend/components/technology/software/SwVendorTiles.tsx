"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type CSSProperties } from "react";

export type TileItem = { slug: string; name: string; href: string; area: string; areaLabel: string; logo: { src: string; alt: string }; style?: CSSProperties };

/**
 * Vendor "app tiles" with an area filter. Progressive enhancement: the server renders every tile and the filter buttons stay
 * hidden until hydration (CSS class `sw-js`), so without JavaScript all tiles show. Filtering hides tiles with the `hidden`
 * attribute and announces the count in an aria-live region.
 */
export default function SwVendorTiles({ items, areas, labels }: { items: TileItem[]; areas: { key: string; label: string }[]; labels: { aria: string; all: string; count: string; countOne: string } }) {
  const [area, setArea] = useState("all");
  // false on the server and during hydration, true afterwards: the filter buttons only appear when JavaScript runs
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const shown = area === "all" ? items.length : items.filter((i) => i.area === area).length;
  return (
    <div className="sw-vendors">
      <div className={`sw-filter${ready ? " sw-js" : ""}`} role="group" aria-label={labels.aria}>
        {[{ key: "all", label: labels.all }, ...areas].map((a) => (
          <button key={a.key} type="button" className="sw-fbtn" aria-pressed={area === a.key} onClick={() => setArea(a.key)}>
            {a.label}
          </button>
        ))}
      </div>
      <p className="sw-sr" role="status" aria-live="polite">
        {shown === 1 ? labels.countOne : labels.count.replace("{n}", String(shown))}
      </p>
      <ul className="sw-vgrid">
        {items.map((v) => (
          <li key={v.slug} hidden={area !== "all" && v.area !== area}>
            <Link href={v.href} className="sw-vtile" style={v.style}>
              <span className="sw-vtile-logo">
                <Image src={v.logo.src} alt={v.logo.alt} fill sizes="(max-width: 700px) 40vw, 180px" style={{ objectFit: "contain" }} />
              </span>
              <span className="sw-vtile-name">{v.name}</span>
              <span className="sw-edition">{v.areaLabel}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
