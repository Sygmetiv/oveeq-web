import Link from "next/link";

/** A vendor logo tile. Logo files keep their own colours. Decorative image: the name is the label. */
export default function LogoTile({
  name,
  logo,
  href,
  width,
  height,
}: {
  name: string;
  logo: string;
  href?: string;
  width?: number;
  height?: number;
}) {
  const inner = (
    <>
      <img src={logo} alt="" width={width} height={height} loading="lazy" decoding="async" />
      <span>{name}</span>
    </>
  );
  return href ? (
    <Link href={href} className="ds-logo-tile">
      {inner}
    </Link>
  ) : (
    <div className="ds-logo-tile">{inner}</div>
  );
}
