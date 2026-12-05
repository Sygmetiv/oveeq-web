import Image from "next/image";
import Link from "next/link";
import { themeStyle } from "./VendorThemeProvider";
import type { VendorTheme } from "@/lib/content/types";

/** Large rounded logo card. Hover/focus: lift, gradient border, vendor-colour glow, full-colour logo, "Explore" arrow. */
export default function LogoCard({
  href,
  logo,
  alt,
  name,
  theme,
  explore,
}: {
  href: string;
  logo: string;
  alt: string;
  name: string;
  theme?: VendorTheme;
  /** Label of the hover arrow, from the dictionary */
  explore: string;
}) {
  return (
    <Link href={href} className="tx-logo-card" style={theme ? themeStyle(theme) : undefined}>
      <span className="tx-logo-card-logo">
        <Image src={logo} alt={alt} fill sizes="(max-width: 860px) 45vw, 200px" style={{ objectFit: "contain" }} />
      </span>
      <span className="tx-logo-card-foot">
        <span className="tx-logo-card-name">{name}</span>
        <span className="tx-logo-card-go" aria-hidden="true">
          {explore}
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
