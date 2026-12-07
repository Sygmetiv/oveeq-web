import type { Dictionary } from "@/lib/content/dictionary";
import SwSectionHead from "./SwSectionHead";

/**
 * Section 3: the roadmap (`vendor.process`, four steps). A horizontal timeline with large numerals, a connecting line and milestone dots
 * on wide screens; a vertical timeline on phones. The note sits below as a rounded callout. No durations.
 */
export default function SwRoadmap({ id, process, dict }: { id: string; process: { eyebrow: string; headline: string; highlight?: string; paragraph?: string; steps: { number: number; title: string; text: string }[]; note?: string }; dict: Dictionary }) {
  return (
    <section className="sw-sec" id={id} data-nav="light">
      <SwSectionHead icon="step-design" eyebrow={process.eyebrow} title={process.headline} accent={process.highlight} lead={process.paragraph} />
      <ol className="sw-road" aria-label={dict.software.roadmap.aria}>
        {process.steps.map((s) => (
          <li className="sw-road-step" key={s.number}>
            <span className="sw-road-num" aria-hidden="true">
              {String(s.number).padStart(2, "0")}
            </span>
            <span className="sw-road-dot" aria-hidden="true" />
            <h3 className="sw-road-title">{s.title}</h3>
            <p className="sw-road-text">{s.text}</p>
          </li>
        ))}
      </ol>
      {process.note && <p className="sw-callout">{process.note}</p>}
    </section>
  );
}
