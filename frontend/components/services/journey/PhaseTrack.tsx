import { Fragment } from "react";
import SectionArt from "../sections/SectionArt";
import { PRO_PHASE_ICONS } from "../art/ProSetIcons";
import MobileSnapRow from "../shared/MobileSnapRow";
import JourneyNode from "./JourneyNode";
import JourneyThread from "./JourneyThread";
import type { ProfessionalPillarBlocks } from "@/lib/content/types";

const Check = () => (
  <svg className="jr-check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.22" /><path d="M4.600 8.300l2.300 2.300 4.500 -5" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/**
 * The four engagement stages joined by the thread (horizontal on desktop). Every stage is an oval card with a "You" and an "OVEEQ" half.
 * Hovering or focusing a stage lights it and fills the thread up to it (CSS). On phones it is a snap row with arrow pills and a progress bar.
 */
export default function PhaseTrack({ phases, labels, ariaLabel, nav }: { phases: ProfessionalPillarBlocks["engagement"]["phases"]; labels: { you: string; oveeq: string }; ariaLabel: string; nav: { prev: string; next: string } }) {
  return (
    <div className="jr-track">
      <JourneyThread axis="x" />
      <MobileSnapRow as="ol" className="jr-stages" label={ariaLabel} labels={nav} dark>
        {phases.map((p, i) => (
          <li className="jr-stage" key={p.title}>
            <div className="jr-stage-head">
              <JourneyNode n={i + 1} />
              <h3 className="jr-stage-title">{p.title}</h3>
              <SectionArt className="jr-stage-ico" icon={PRO_PHASE_ICONS[i % PRO_PHASE_ICONS.length]} viewBox="0 0 160 130" />
            </div>
            {([["you", labels.you, p.you], ["oveeq", labels.oveeq, p.oveeq]] as const).map(([k, label, items]) => (
              <Fragment key={k}>
                <div className={`jr-lane jr-lane-${k}`}>
                  <div className="jr-lane-label">{label}</div>
                  <ul>{items.map((x) => <li key={x}><Check /><span>{x}</span></li>)}</ul>
                </div>
              </Fragment>
            ))}
          </li>
        ))}
      </MobileSnapRow>
    </div>
  );
}
