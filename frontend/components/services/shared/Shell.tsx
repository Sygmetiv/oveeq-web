import Link from "next/link";
import type { ReactNode } from "react";
import PillCta from "@/components/technology/shared/PillCta";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { Service, ServiceCta, ServiceTemplate } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * The shared pieces of the three Services templates: section head, pill button, closing call to action and the previous/next pager.
 * One shape language for every template (the Technology pages' one): pill buttons and chips, oval cards, round icon holders.
 * The templates differ in layout and in their accent colour (set per pillar by pillarStyle()), not in shape.
 */
export const TEMPLATE_CLASS: Record<ServiceTemplate, string> = { hardware: "sv-hw", professional: "sv-pro", digital: "sv-dg" };
export const TEMPLATE_PREFIX: Record<ServiceTemplate, string> = { hardware: "hw", professional: "pro", digital: "dg" };

/** Splits a title so the last words can carry the accent colour (the Technology heading style). `highlight` wins when it ends the title. */
export function splitAccent(title: string, highlight?: string): [string, string] {
  if (highlight && title.endsWith(highlight)) return [title.slice(0, title.length - highlight.length), highlight];
  const words = title.split(" ");
  if (words.length < 3) return [words.length > 1 ? `${words[0]} ` : "", words[words.length - 1] ?? ""];
  const n = words.length > 5 ? 3 : 2;
  return [`${words.slice(0, -n).join(" ")} `, words.slice(-n).join(" ")];
}

/** Optional small text label in the accent colour: no pill, no dot, no border. Use it only when it adds something the heading does not say. */
export function SvChip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`sv-label ${className}`.trim()}>{children}</span>;
}

/** Section head: bold title with an accent phrase and a one-line intro. The data `label` is NOT rendered (the heading carries the section); pass `showLabel` only for a label that adds something the heading does not say. It is plain accent text, never a pill or dot. `dark` is for navy bands, `center` centres it. */
export function SvHead({
  label,
  showLabel = false,
  title,
  highlight,
  paragraph,
  id,
  dark = false,
  center = false,
  as: Tag = "h2",
}: {
  label?: string;
  showLabel?: boolean;
  title: string;
  highlight?: string;
  paragraph?: string;
  id?: string;
  dark?: boolean;
  center?: boolean;
  as?: "h2" | "h3";
}) {
  const [before, accent] = splitAccent(title, highlight);
  return (
    <header className={["sv-head", dark && "sv-head-dark", center && "sv-head-center"].filter(Boolean).join(" ")}>
      {showLabel && label && <SvChip>{label}</SvChip>}
      <Tag className="sv-title" id={id}>
        {before}
        <span className="sv-title-accent">{accent}</span>
      </Tag>
      {paragraph && <p className="sv-lead">{paragraph}</p>}
    </header>
  );
}

const Arrow = () => (
  <svg className="sv-btn-arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pill button (the Technology `tx-btn`). primary = filled in the page accent · secondary = outline (ghost on dark) · onDark = white pill for navy bands. */
export function SvButton({
  href,
  secondary = false,
  arrow = true,
  onDark = false,
  children,
  className = "",
}: {
  href: string;
  secondary?: boolean;
  arrow?: boolean;
  onDark?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const variant = onDark ? "on-cta" : secondary ? "outline" : "primary";
  const cls = `tx-btn tx-btn-${variant} sv-btn ${secondary ? "sv-btn-2" : ""} ${className}`.trim();
  const inner = (<><span>{children}</span>{arrow && <Arrow />}</>);
  // In-page links are plain anchors: Next's Link does not scroll again when the hash is already in the address bar
  if (href.startsWith("#")) return <a href={href} className={cls}>{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

/** Closing call to action: the shared Technology pill strip (PillCta), so every template ends the same way. */
export function SvCta({ cta, locale, topic, merged }: { template?: ServiceTemplate; locale: Locale; cta: ServiceCta; topic: string; merged?: boolean }) {
  return <PillCta href={quoteHref(locale, topic)} tag={cta.tag} title={cta.title} button={cta.button} merged={merged} />;
}

/** Previous / next service of the same pillar (wraps around), as two rounded cards. */
export function ServicePager({ template, locale, pillarName, pillarHref, list, current }: { template: ServiceTemplate; locale: Locale; pillarName: string; pillarHref: string; list: Service[]; current: string }) {
  const t = getDictionary(locale).services;
  const i = list.findIndex((s) => s.slug === current);
  if (i < 0 || list.length < 2) return null;
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const p = TEMPLATE_PREFIX[template];
  const card = (s: Service, dir: "prev" | "next") => (
    <Link href={`/${locale}${servicePath(s)}`} className={`sv-pager-card sv-pager-${dir}`} rel={dir}>
      <span className="sv-pager-text">
        <span className="sv-pager-dir">{dir === "prev" ? t.pager.previous : t.pager.next}</span>
        <span className="sv-pager-name">{s.name}</span>
      </span>
    </Link>
  );
  return (
    <section className={`sv-section sv-pager ${p}-pager`} data-nav="light">
      <div className="sv-wrap" role="navigation" aria-label={format(t.sections.pagerAria, { pillar: pillarName })}>
        <div className="sv-pager-row">
          {card(prev, "prev")}
          <Link href={`/${locale}${pillarHref}`} className="tx-btn tx-btn-outline sv-pager-all">{t.pager.all}</Link>
          {card(next, "next")}
        </div>
      </div>
    </section>
  );
}
