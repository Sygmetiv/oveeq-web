import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

export type TileItem = { slug: string; name: string; href: string; areaLabel: string; logo: { src: string; alt: string }; style?: CSSProperties };

/** Vendor "app tiles": one link tile per vendor, each showing its platform area. Plain server markup, no filter. */
export default function SwVendorTiles({ items }: { items: TileItem[] }) {
  return (
    <div className="sw-vendors">
      <ul className="sw-vgrid">
        {items.map((v) => (
          <li key={v.slug}>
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
