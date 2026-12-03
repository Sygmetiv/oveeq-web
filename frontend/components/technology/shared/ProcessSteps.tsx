import type { Step } from "@/lib/technology";
import { ICONS } from "./icons";

const DELAY = ["", " d1", " d2", " d3"];

/** Services-page "How We Work" process section with four steps. */
export default function ProcessSteps({
  eyebrow,
  title,
  accent,
  body,
  steps,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  steps: Step[];
}) {
  return (
    <section className="process" data-nav="dark">
      <div className="process-top">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line ey-line-w" />
            <span className="ey-lbl ey-lbl-w">{eyebrow}</span>
          </div>
          <h2 className="s-title s-title-w reveal d1 hidden">
            {title}
            <br />
            <span style={{ color: "var(--purple)" }}>{accent}</span>
          </h2>
        </div>
        <p className="s-body s-body-w reveal d2 hidden">{body}</p>
      </div>
      <div className="process-steps">
        {steps.map((step, i) => (
          <div className={`step reveal${DELAY[i] ?? ""} hidden`} key={step.name}>
            <div className="step-blob" />
            <div className="step-bar" />
            <div className="step-iconwrap">{ICONS[step.icon]}</div>
            <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
            <div className="step-name">{step.name}</div>
            <p className="step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
