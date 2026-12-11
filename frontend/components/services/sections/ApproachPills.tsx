import { getDictionary } from "@/lib/content/dictionary";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import Section, { type SectionTone } from "./Section";

/** Our approach: a short paragraph and three pill steps. */
export default function ApproachPills({ data, locale, id = "approach", tone = "light" }: { data: NonNullable<ServicePage["approach"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={{ label: data.label, title: data.title, paragraph: data.paragraph }} tone={tone}>
      <ol className="sx-steps" aria-label={t.stepsAria}>
        {data.steps.map((s, i) => (
          <li className="sx-step" key={s.title}>
            <span className="sx-step-no" aria-hidden="true">{i + 1}</span>
            <span>{s.title}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
