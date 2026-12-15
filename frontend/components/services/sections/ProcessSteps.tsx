import MobileSnapRow from "../shared/MobileSnapRow";
import { getDictionary } from "@/lib/content/dictionary";
import type { ProcessIconKey, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { PROCESS_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

/** How we work: numbered oval cards (with a filled illustration when the step has an icon), joined by a line. Built for the navy band. */
export default function ProcessSteps({ head, steps, locale, id = "process", tone = "dark" }: { head: NonNullable<ServicePage["process"]>; steps: { title: string; text: string; icon?: ProcessIconKey }[]; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={head} tone={tone} center>
      <MobileSnapRow as="ol" className="hw-steps sx-proc" label={t.pathAria} labels={{ prev: t.carouselPrev, next: t.carouselNext }} dataCount={steps.length} dark>
        {steps.map((s, i) => (
          <li className="hw-step" key={s.title}>
            {s.icon && <SectionArt className="sx-proc-ico" icon={PROCESS_ICONS[s.icon]} viewBox="0 0 160 130" />}
            <span className="hw-step-no" aria-hidden="true">{i + 1}</span>
            <h3 className="hw-step-title">{s.title}</h3>
            <p className="hw-step-text">{s.text}</p>
          </li>
        ))}
      </MobileSnapRow>
    </Section>
  );
}
