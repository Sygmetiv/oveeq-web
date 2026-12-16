import PillButton from "@/components/technology/shared/PillButton";
import SectionArt from "../sections/SectionArt";
import { PRO_MODEL_ICONS } from "../art/ProSetIcons";
import MobileSnapRow from "../shared/MobileSnapRow";

/** Project / Managed / On demand as three oval cards: the middle one larger, with an accent gradient. Snap row on phones. */
export default function ArrangementCards({ models, talk, href, ariaLabel, nav, bestFor }: { models: { title: string; text: string }[]; talk: string; href: string; ariaLabel: string; nav: { prev: string; next: string }; /** Optional one-line "best for" under each arrangement */ bestFor?: { label: string; lines: string[] } }) {
  return (
    <MobileSnapRow className="jr-models" label={ariaLabel} labels={nav}>
      {models.map((m, i) => (
        <li className="jr-model" key={m.title}>
          <span className="jr-model-art"><SectionArt className="jr-model-ico" icon={PRO_MODEL_ICONS[i % PRO_MODEL_ICONS.length]} viewBox="0 0 160 130" /></span>
          <h3 className="jr-model-title">{m.title}</h3>
          <p className="jr-model-text">{m.text}</p>
          {bestFor?.lines[i] && <p className="jr-model-best"><strong>{bestFor.label}:</strong> {bestFor.lines[i]}</p>}
          <PillButton href={href} variant="outline" className="jr-model-go">{talk}</PillButton>
        </li>
      ))}
    </MobileSnapRow>
  );
}
