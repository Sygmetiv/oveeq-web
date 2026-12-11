import { getDictionary } from "@/lib/content/dictionary";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CHALLENGE_ICONS } from "../art/SectionIcons";
import SectionArt from "./SectionArt";
import Section, { type SectionTone } from "./Section";

/** Pain points as oval chips, each with a small filled icon. */
export default function ChallengeChips({ data, locale, id = "challenges", tone = "tint" }: { data: NonNullable<ServicePage["challenges"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className="sx-chal" aria-label={t.challengesAria}>
        {data.items.map((c) => (
          <li className="sx-chal-item" key={c.title}>
            <SectionArt className="sx-chal-ico" icon={CHALLENGE_ICONS[c.icon]} viewBox="0 0 48 48" />
            <span>{c.title}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
