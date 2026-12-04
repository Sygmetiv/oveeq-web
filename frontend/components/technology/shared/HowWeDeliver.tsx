import type { Step } from "@/lib/technology";
import { ICONS } from "./icons";
import SectionHead from "./SectionHead";

/** "How we deliver": the process steps as connected pills. Neutral wording only. */
export default function HowWeDeliver({
  eyebrow,
  title,
  accent,
  lead,
  steps,
  note,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  steps: Step[];
  /** Optional vendor-specific line under the steps */
  note?: string;
}) {
  return (
    <section className="tx-deliver" data-nav="light">
      <SectionHead eyebrow={eyebrow} title={title} accent={accent} lead={lead} />
      <ol className="tx-steps">
        {steps.map((step, i) => (
          <li className={`tx-step reveal d${Math.min(i, 3)} hidden`} key={step.name}>
            <span className="tx-step-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="tx-step-icon">{ICONS[step.icon]}</span>
            <h3 className="tx-step-name">{step.name}</h3>
            <p className="tx-step-desc">{step.desc}</p>
          </li>
        ))}
      </ol>
      {note && <p className="tx-deliver-note reveal hidden">{note}</p>}
    </section>
  );
}
