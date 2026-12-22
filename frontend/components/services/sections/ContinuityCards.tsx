import MobileSnapRow from "../shared/MobileSnapRow";
import { getDictionary } from "@/lib/content/dictionary";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTINUITY_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

/** "Keep running when things fail": three oval cards with a filled illustration and three short facts each. */
export default function ContinuityCards({ data, locale, id = "continuity", tone = "light" }: { data: NonNullable<ServicePage["continuity"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <MobileSnapRow className="sx-cont" label={t.continuityAria} labels={{ prev: t.carouselPrev, next: t.carouselNext }}>
        {data.items.map((c) => (
          <li className="sx-cont-card" key={c.title}>
            <SectionArt className="sx-cont-ico" icon={CONTINUITY_ICONS[c.icon]} viewBox="0 0 160 130" />
            <h3 className="sx-cont-title">{c.title}</h3>
            <dl className="sx-cont-facts">
              <div><dt>{t.protects}</dt><dd>{c.protects}</dd></div>
              <div><dt>{t.weDo}</dt><dd>{c.we}</dd></div>
              <div><dt>{t.howTested}</dt><dd>{c.tested}</dd></div>
            </dl>
          </li>
        ))}
      </MobileSnapRow>
    </Section>
  );
}
