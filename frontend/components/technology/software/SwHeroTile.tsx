import Image from "next/image";

/**
 * Hero media for Software vendor pages: the vendor logo on a white "app tile" (soft shadow)
 * over a faint grid. The logo is always shown in its original colours: the tile is white, so no light-on-dark file or filter is used.
 */
export default function SwHeroTile({ logo }: { logo: { src: string; alt: string } }) {
  return (
    <div className="sw-hero-tile">
      <div className="sw-tile">
        <div className="sw-tile-logo">
          <Image src={logo.src} alt={`${logo.alt} logo`} fill sizes="(max-width: 560px) 70vw, 380px" style={{ objectFit: "contain" }} preload />
        </div>
      </div>
    </div>
  );
}
