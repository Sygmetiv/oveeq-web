import Image from "next/image";

/**
 * Vendor hero visual: just the logo, large and clean, over a very soft static glow in the vendor
 * colour. No pill, rings, cards or motion. `treatment` "white" shows a monochrome white version for
 * logos that would vanish on the dark hero (see Vendor.logoTreatment in lib/technology.ts).
 */
export default function VendorLogo({
  logo,
  alt,
  treatment,
}: {
  logo: string;
  alt: string;
  treatment: "original" | "white";
}) {
  return (
    <div className="tx-vlogo">
      <span className="tx-vlogo-glow" aria-hidden="true" />
      <span className="tx-vlogo-img">
        <Image
          src={logo}
          alt={alt}
          fill
          sizes="(max-width: 560px) 80vw, 520px"
          className={treatment === "white" ? "tx-logo-white" : undefined}
          style={{ objectFit: "contain" }}
          preload
        />
      </span>
    </div>
  );
}
