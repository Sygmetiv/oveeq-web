import type { Dictionary } from "@/lib/content/dictionary";
import type { Vendor } from "@/lib/content/types";
import CyberSectionHead from "./CyberSectionHead";

const SIZE = 100;
const R = 32;
const point = (deg: number) => {
  const a = (Math.PI / 180) * (deg - 90);
  return { x: SIZE / 2 + R * Math.cos(a), y: SIZE / 2 + R * Math.sin(a) };
};
/** Arc between two node angles, drawn clockwise, with a small gap at each end so the path "flows" node to node */
const arc = (from: number, to: number) => {
  const a = point(from + 14);
  const b = point(to - 14);
  return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${R} ${R} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
};

/**
 * Section 6: the security lifecycle (`vendor.process`, four steps): a loop of four chamfered nodes joined by a glowing
 * path, with the step text in a timeline beside it. On narrow screens the loop is hidden and the timeline runs vertically.
 */
export default function CyberLifecycle({ index, process, dict }: { index: number; process: NonNullable<Vendor["process"]>; dict: Dictionary }) {
  const steps = process.steps.slice(0, 4);
  const n = steps.length;
  return (
    <section className="cv-sec cv-lifecycle" id="cv-lifecycle" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={process.eyebrow} title={process.headline} accent={process.highlight} lead={process.paragraph} />
      <div className="cv-loop-wrap">
        <div className="cv-loop reveal hidden" role="img" aria-label={dict.cyber.lifecycle.aria}>
          <svg className="cv-loop-svg" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" focusable="false">
            <circle cx="50" cy="50" r={R} className="cv-loop-track" />
            {steps.map((s, i) => (
              <path key={s.number} d={arc((i * 360) / n, ((i + 1) * 360) / n)} className="cv-loop-path" pathLength="1" style={{ animationDelay: `${i * 0.6}s` }} />
            ))}
          </svg>
          {steps.map((s, i) => {
            const p = point((i * 360) / n);
            return (
              <span className="cv-loop-node" key={s.number} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">
                <span className="cv-loop-num">{String(s.number).padStart(2, "0")}</span>
                {s.title}
              </span>
            );
          })}
        </div>
        <ol className="cv-timeline">
          {steps.map((s) => (
            <li className="cv-step reveal hidden" key={s.number}>
              <span className="cv-step-dot" aria-hidden="true">{String(s.number).padStart(2, "0")}</span>
              <div>
                <h3 className="cv-step-title">{s.title}</h3>
                <p className="cv-step-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="cv-note cv-panel reveal hidden">{process.note}</p>
    </section>
  );
}
