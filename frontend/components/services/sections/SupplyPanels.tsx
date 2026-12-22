import MobileSnapRow from "../shared/MobileSnapRow";
import Link from "next/link";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { SUPPLY_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

const Check = () => (
  <svg className="sx-sup-check" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.2" />
    <path d="M5.8 10.4l2.6 2.6 5.8-5.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Three tall oval panels on the dark band. Each has a number badge, a filled illustration on a soft coloured halo (no box behind it),
 * one line on what we do, a "best for" line, a circle-check list and a pill link. The middle panel is raised and brighter.
 */
export default function SupplyPanels({ data, locale, id = "supply", tone = "dark" }: { data: NonNullable<ServicePage["supply"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <MobileSnapRow className="sx-sup" label={t.supplyAria} labels={{ prev: t.carouselPrev, next: t.carouselNext }} dark>
        {data.panels.map((p, i) => (
          <li className={`sx-sup-panel sx-sup-${i + 1} reveal`} id={`supply-${p.icon}`} key={p.title}>
            <span className="sx-sup-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="sx-sup-art" aria-hidden="true">
              <SectionArt className="sx-sup-ico" icon={SUPPLY_ICONS[p.icon]} viewBox="0 0 160 130" />
            </div>
            <h3 className="sx-sup-title">{p.title}</h3>
            {p.blurb && <p className="sx-sup-blurb">{p.blurb}</p>}
            {p.bestFor && <p className="sx-sup-best"><strong>{t.bestFor}</strong> {p.bestFor}</p>}
            <ul className="sx-sup-items">{p.items.map((it) => <li key={it}><Check /><span>{it}</span></li>)}</ul>
            <Link className="tx-btn tx-btn-on-cta sv-btn sx-sup-cta" href={quoteHref(locale, p.title)}><span>{p.cta ?? t.talkToUs}</span></Link>
          </li>
        ))}
      </MobileSnapRow>
      {data.strip && (
        <div className="sx-sup-strip reveal" id={`supply-${data.strip.icon}`}>
          <div className="sx-sup-strip-art" aria-hidden="true"><SectionArt className="sx-sup-strip-ico" icon={SUPPLY_ICONS[data.strip.icon]} viewBox="0 0 160 130" /></div>
          <div className="sx-sup-strip-copy">
            <h3 className="sx-sup-strip-title">{data.strip.title}</h3>
            {data.strip.blurb && <p className="sx-sup-blurb">{data.strip.blurb}</p>}
          </div>
          <ul className="sx-sup-items sx-sup-strip-items">{data.strip.items.map((it) => <li key={it}><Check /><span>{it}</span></li>)}</ul>
          <Link className="tx-btn tx-btn-on-cta sv-btn sx-sup-cta" href={quoteHref(locale, data.strip.title)}><span>{data.strip.cta ?? t.talkToUs}</span></Link>
        </div>
      )}
    </Section>
  );
}
