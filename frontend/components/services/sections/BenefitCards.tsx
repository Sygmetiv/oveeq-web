import Link from "next/link";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { BenefitIconKey, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { BENEFIT_FEATURE_ICONS, BENEFIT_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

const FALLBACK: BenefitIconKey[] = ["performance", "cost", "resilience", "growth"];

/**
 * Benefits as a bento: one large feature card (filled illustration, accent gradient) and smaller cards with round filled icons,
 * then a pill "promise" strip with a button. No numbers or figures. With no `featured` item the first one is the feature.
 */
export default function BenefitCards({ data, locale, topic, id = "benefits", tone = "light" }: { data: NonNullable<ServicePage["benefits"]>; locale: Locale; topic: string; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  const items = data.items.map((b, i) => ({ ...b, icon: b.icon ?? FALLBACK[i % FALLBACK.length] }));
  const fi = Math.max(0, items.findIndex((b) => b.featured));
  const feature = items[fi];
  const rest = items.filter((_, i) => i !== fi);
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className="sx-bento" aria-label={t.benefitsAria} data-count={rest.length}>
        <li className="sx-bento-feat reveal">
          <SectionArt className="sx-bento-art" icon={BENEFIT_FEATURE_ICONS[data.featureArt ?? "continuity"]} viewBox="0 0 160 130" />
          <div className="sx-bento-copy">
            <h3 className="sx-ben-title">{feature.title}</h3>
            <p className="sx-ben-text">{feature.text}</p>
          </div>
        </li>
        {rest.map((b, i) => (
          <li className={`sx-bento-card sx-bento-c${i + 1} reveal`} key={b.title}>
            <SectionArt className="sx-bento-ico" icon={BENEFIT_ICONS[b.icon]} viewBox="0 0 48 48" />
            <div className="sx-bento-copy">
              <h3 className="sx-ben-title">{b.title}</h3>
              <p className="sx-ben-text">{b.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {data.promise && (
        <div className="sx-promise reveal">
          <p className="sx-promise-text">{data.promise.text}</p>
          <Link className="tx-btn tx-btn-primary sv-btn sx-promise-cta" href={quoteHref(locale, topic)}><span>{data.promise.cta}</span></Link>
        </div>
      )}
    </Section>
  );
}
