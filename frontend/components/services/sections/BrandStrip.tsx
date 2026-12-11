import Image from "next/image";
import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { vendorPath } from "@/lib/content/links";
import type { ServicePage, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import VendorTiles from "../shared/VendorTiles";
import Section, { type SectionTone } from "./Section";

/**
 * Real-colour vendor logos on soft oval tiles. With `head.items` each tile also has a one-line description and an "Explore" pill
 * that links to our own vendor page; without them it falls back to plain logo tiles.
 */
export default function BrandStrip({ head, vendors, locale, id = "brands", tone = "light" }: { head: NonNullable<ServicePage["brands"]>; vendors: VendorSummary[]; locale: Locale; id?: string; tone?: SectionTone }) {
  if (!vendors.length) return null;
  const t = getDictionary(locale).services.sec;
  const lines = new Map((head.items ?? []).map((i) => [i.vendor, i.line]));
  const described = vendors.filter((v) => lines.has(v.slug));
  return (
    <Section id={id} head={head} tone={tone}>
      {/* TODO(client): confirm the brands OVEEQ specifies for this service and approve each one-line description */}
      {described.length ? (
        <ul className="sx-brands" aria-label={getDictionary(locale).services.vendorsAria}>
          {described.map((v) => (
            <li className="sx-brand" key={v.slug}>
              <span className="sx-brand-logo"><Image src={v.logo.src} alt="" fill sizes="(max-width: 560px) 60vw, 180px" style={{ objectFit: "contain" }} /></span>
              <span className="sx-brand-name">{v.name}</span>
              <span className="sx-brand-line">{lines.get(v.slug)}</span>
              <Link className="sx-pill" href={`/${locale}${vendorPath(v)}`} aria-label={format(t.exploreVendor, { name: v.name })}>{t.explore}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
      )}
    </Section>
  );
}
