import Image from "next/image";
import type { Dictionary } from "@/lib/content/dictionary";
import { format } from "@/lib/content/dictionary";

/**
 * Hero media for Software vendor pages: the vendor logo on a white "app tile" (window bar with three dots, soft shadow)
 * over a faint grid. The logo is always shown in its original colours: the tile is white, so no light-on-dark file or filter is used.
 */
export default function SwHeroTile({ logo, name, dict }: { logo: { src: string; alt: string }; name: string; dict: Dictionary }) {
  return (
    <div className="sw-hero-tile">
      <div className="sw-tile">
        <div className="sw-chrome" aria-hidden="true">
          <i /> <i /> <i />
          <span className="sw-chrome-title">{format(dict.software.glance.title, { vendor: name })}</span>
        </div>
        <div className="sw-tile-logo">
          <Image src={logo.src} alt={`${logo.alt} logo`} fill sizes="(max-width: 560px) 70vw, 380px" style={{ objectFit: "contain" }} preload />
        </div>
      </div>
    </div>
  );
}
