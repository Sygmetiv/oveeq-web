import { getDictionary } from "@/lib/content/dictionary";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Section, { type SectionTone } from "./Section";

/** Four benefit cards: a numbered circle, a title and one sentence. No figures. */
export default function BenefitCards({ data, locale, id = "benefits", tone = "light" }: { data: NonNullable<ServicePage["benefits"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className="sx-bens" aria-label={t.benefitsAria}>
        {data.items.map((b, i) => (
          <li className="sx-ben" key={b.title}>
            <span className="sx-ben-no" aria-hidden="true">{i + 1}</span>
            <h3 className="sx-ben-title">{b.title}</h3>
            <p className="sx-ben-text">{b.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
