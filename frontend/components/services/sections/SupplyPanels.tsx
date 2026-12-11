import { getDictionary } from "@/lib/content/dictionary";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { SUPPLY_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

/** Three tall oval panels (built for the dark band): a filled illustration on top and 4 to 5 item chips. */
export default function SupplyPanels({ data, locale, id = "supply", tone = "dark" }: { data: NonNullable<ServicePage["supply"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className="sx-sup" aria-label={t.supplyAria}>
        {data.panels.map((p) => (
          <li className="sx-sup-panel" key={p.title}>
            <div className="sx-sup-art"><SectionArt className="sx-sup-ico" icon={SUPPLY_ICONS[p.icon]} viewBox="0 0 160 130" /></div>
            <h3 className="sx-sup-title">{p.title}</h3>
            <ul className="sx-sup-items">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
