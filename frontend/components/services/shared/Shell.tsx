import Link from "next/link";
import type { ReactNode } from "react";
import ServiceArt from "@/components/services/ServiceArt";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { Service, ServiceCta, ServiceTemplate } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * The shell pieces that make the three Services templates look different: section heads, buttons, the closing call to action
 * and the previous/next pager. Same data in, a different structure and class set out per template
 * (hardware = spec sheet, professional = playbook, digital = connected platform).
 * Colours come from CSS variables set by pillarStyle(); the shapes and layout live in styles/pages/sv-*.css.
 */
export const TEMPLATE_CLASS: Record<ServiceTemplate, string> = { hardware: "sv-hw", professional: "sv-pro", digital: "sv-dg" };
export const TEMPLATE_PREFIX: Record<ServiceTemplate, string> = { hardware: "hw", professional: "pro", digital: "dg" };

/** Section head. hardware: a title block (code, name, sheet) above a large title. professional: gold rule, label, two-column head. digital: gradient dot and label, very large title with a gradient highlight. */
export function SvHead({
  template,
  locale,
  label,
  title,
  highlight,
  paragraph,
  index = 1,
  total = 1,
  code,
  id,
  as: Tag = "h2",
}: {
  template: ServiceTemplate;
  locale: Locale;
  label: string;
  title: string;
  /** digital: the part of the title that gets the gradient (must be a substring of `title`'s tail) */
  highlight?: string;
  paragraph?: string;
  /** hardware: sheet number and total */
  index?: number;
  total?: number;
  /** hardware: overrides the generated sheet code (e.g. "HW-03.2") */
  code?: string;
  id?: string;
  as?: "h2" | "h3";
}) {
  const t = getDictionary(locale).services;
  if (template === "hardware") {
    return (
      <header className="hw-head">
        <div className="hw-titleblock" aria-hidden={false}>
          <span className="hw-code">{code ?? `${t.sheetCode}-${String(index).padStart(2, "0")}`}</span>
          <span className="hw-block-name">{label}</span>
          <span className="hw-sheet">{format(t.sheet, { n: String(index), total: String(total) })}</span>
        </div>
        <Tag className="hw-title" id={id}>{title}</Tag>
        {paragraph && <p className="hw-lead">{paragraph}</p>}
      </header>
    );
  }
  if (template === "professional") {
    return (
      <header className="pro-head">
        <div className="pro-head-label"><span className="pro-rule" aria-hidden="true" />{label}</div>
        <div className="pro-head-cols">
          <Tag className="pro-title" id={id}>{title}</Tag>
          {paragraph && <p className="pro-lead">{paragraph}</p>}
        </div>
      </header>
    );
  }
  const split = highlight && title.endsWith(highlight) ? [title.slice(0, title.length - highlight.length), highlight] : [title, ""];
  return (
    <header className="dg-head">
      <div className="dg-head-label"><span className="dg-dot" aria-hidden="true" />{label}</div>
      <Tag className="dg-title" id={id}>
        {split[0]}
        {split[1] && <span className="dg-hl">{split[1]}</span>}
      </Tag>
      {paragraph && <p className="dg-lead">{paragraph}</p>}
    </header>
  );
}

/** Button. hardware: square, solid blue, arrow. professional: navy pill with a gold arrow disc. digital: gradient pill with a glow. `secondary` is the outline / ghost glass version. */
export function SvButton({ template, href, secondary = false, arrow = true, children, className = "" }: { template: ServiceTemplate; href: string; secondary?: boolean; arrow?: boolean; children: ReactNode; className?: string }) {
  const p = TEMPLATE_PREFIX[template];
  return (
    <Link href={href} className={`sv-btn ${p}-btn ${secondary ? `${p}-btn-2` : `${p}-btn-1`} ${className}`.trim()}>
      <span>{children}</span>
      {arrow && (
        <span className={`${p}-btn-arrow`} aria-hidden="true">
          {template === "hardware" ? "→" : <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </span>
      )}
    </Link>
  );
}

/** Closing call to action. hardware: a framed title block. professional: a navy band with a gold rule. digital: an aurora banner. */
export function SvCta({ template, locale, cta, topic }: { template: ServiceTemplate; locale: Locale; cta: ServiceCta; topic: string }) {
  const p = TEMPLATE_PREFIX[template];
  return (
    <section className={`sv-section ${p}-cta`} data-nav={template === "hardware" ? "light" : "dark"} aria-label={cta.tag}>
      <div className="sv-wrap">
        <div className={`${p}-cta-box`}>
          <div className={`${p}-cta-tag`}>{cta.tag}</div>
          <p className={`${p}-cta-title`}>{cta.title}</p>
          <SvButton template={template} href={quoteHref(locale, topic)}>{cta.button}</SvButton>
        </div>
      </div>
    </section>
  );
}

/** Previous / next service of the same pillar (wraps around), as two cards. */
export function ServicePager({ template, locale, pillarName, pillarHref, list, current }: { template: ServiceTemplate; locale: Locale; pillarName: string; pillarHref: string; list: Service[]; current: string }) {
  const t = getDictionary(locale).services;
  const i = list.findIndex((s) => s.slug === current);
  if (i < 0 || list.length < 2) return null;
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const p = TEMPLATE_PREFIX[template];
  const card = (s: Service, dir: "prev" | "next") => (
    <Link href={`/${locale}${servicePath(s)}`} className={`sv-pager-card ${p}-pager-card ${p}-pager-${dir}`} rel={dir}>
      <ServiceArt name={s.art} className="sv-pager-art" />
      <span className="sv-pager-text">
        <span className="sv-pager-dir">{dir === "prev" ? t.pager.previous : t.pager.next}</span>
        <span className="sv-pager-name">{s.name}</span>
      </span>
    </Link>
  );
  return (
    <section className={`sv-section ${p}-pager`} data-nav={template === "digital" ? "dark" : "light"}>
      <div className="sv-wrap" role="navigation" aria-label={format(t.sections.pagerAria, { pillar: pillarName })}>
        <div className="sv-pager-row">
          {card(prev, "prev")}
          <Link href={`/${locale}${pillarHref}`} className={`sv-pager-all ${p}-pager-all`}>{t.pager.all}</Link>
          {card(next, "next")}
        </div>
      </div>
    </section>
  );
}
