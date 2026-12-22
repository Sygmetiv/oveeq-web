import type { Step } from "@/lib/content/types";
import { ICONS } from "@/components/technology/shared/icons";
import CyberSectionHead from "./CyberSectionHead";

/** Category page: "how we deliver" as numbered console blocks (the process steps from the category data). */
export default function CyberDeliver({ index, eyebrow, title, accent, lead, steps }: { index: number; eyebrow: string; title: string; accent: string; lead: string; steps: Step[] }) {
  return (
    <section className="cv-sec cv-deliver" id="delivery" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={eyebrow} title={title} accent={accent} lead={lead} />
      <ol className="cv-dsteps">
        {steps.map((s, i) => (
          <li className={`cv-dstep cv-panel reveal d${Math.min(i, 3)} hidden`} key={s.name}>
            <span className="cv-dstep-top">
              <span className="cv-dstep-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="cv-hex" aria-hidden="true">{ICONS[s.icon]}</span>
            </span>
            <h3 className="cv-dstep-name">{s.name}</h3>
            <p className="cv-dstep-desc">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
