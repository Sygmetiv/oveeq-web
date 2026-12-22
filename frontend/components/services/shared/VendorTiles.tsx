import Image from "next/image";
import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { vendorPath } from "@/lib/content/links";
import type { VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/** Logo tiles linking to the vendors' Technology pages. `prefix` picks the template's tile style (hw, pro, dg). Logos come from the content provider. */
export default function VendorTiles({ prefix, vendors, locale }: { prefix: string; vendors: VendorSummary[]; locale: Locale }) {
  const t = getDictionary(locale).services;
  if (!vendors.length) return null;
  return (
    <ul className={`sv-logos ${prefix}-logos`} aria-label={t.vendorsAria}>
      {vendors.map((v) => (
        <li key={v.slug}>
          <Link href={`/${locale}${vendorPath(v)}`} className={`sv-logo ${prefix}-logo`} aria-label={format(t.vendorOpen, { name: v.name })}>
            <span className="sv-logo-img">
              <Image src={v.logo.src} alt="" fill sizes="(max-width: 560px) 40vw, 180px" style={{ objectFit: "contain" }} />
            </span>
            <span className="sv-logo-name">{v.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
