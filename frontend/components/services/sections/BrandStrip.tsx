import Image from "next/image";
import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { vendorPath } from "@/lib/content/links";
import type { ServicePage, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import BrandCarousel from "./BrandCarousel";
import VendorTiles from "../shared/VendorTiles";
import Section, { type SectionTone } from "./Section";

/**
 * Real-colour vendor logos only (no cards, no buttons), each linking to our own vendor page. Five or more brands slide slowly; without `head.items` it falls back to plain logo tiles.
 */
export default function BrandStrip({ head, vendors, locale, id = "brands", tone = "light" }: { head: NonNullable<ServicePage["brands"]>; vendors: VendorSummary[]; locale: Locale; id?: string; tone?: SectionTone }) {
  if (!vendors.length) return null;
  const t = getDictionary(locale).services.sec;
  const bySlug = new Map(vendors.map((v) => [v.slug, v]));
  const lines = new Map((head.items ?? []).map((i) => [i.vendor, i.line]));
  const described = vendors.filter((v) => lines.has(v.slug));
  // Items with a `mark` have no vendor page or logo of their own: they show a text mark and link to another vendor page
  const marked = (head.items ?? []).some((i) => i.mark);
  const tiles = marked
    ? (head.items ?? []).flatMap((i) => {
        const target = bySlug.get(i.mark ? i.linkVendor ?? "" : i.vendor);
        return target ? [{ key: i.vendor, name: i.mark ? `${target.name} ${i.mark}` : target.name, line: i.line, vendor: target, mark: i.mark }] : [];
      })
    : described.map((v) => ({ key: v.slug, name: v.name, line: lines.get(v.slug) ?? "", vendor: v, mark: undefined as string | undefined }));
  return (
    <Section id={id} head={head} tone={tone}>
      {/* TODO(client): confirm the brands OVEEQ specifies for this service and approve each one-line description */}
      {tiles.length ? (
        <BrandCarousel region={getDictionary(locale).services.vendorsAria}>
          {tiles.map((x) => (
            <li className="sx-brand" key={x.key}>
              <Link className="sx-brand-link" href={`/${locale}${vendorPath(x.vendor)}`} aria-label={format(t.exploreVendor, { name: x.name })}>
                {x.mark ? (
                  <span className="sx-brand-logo sx-brand-mark" aria-hidden="true">{x.mark}</span>
                ) : (
                  <span className="sx-brand-logo"><Image src={x.vendor.logo.src} alt="" fill sizes="180px" style={{ objectFit: "contain" }} /></span>
                )}
              </Link>
            </li>
          ))}
        </BrandCarousel>
      ) : (
        <VendorTiles prefix="hw" vendors={vendors} locale={locale} />
      )}
    </Section>
  );
}
