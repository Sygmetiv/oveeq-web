import type { VendorDetail } from "@/lib/technology";
import { ICONS } from "./icons";
import ProcessReveal from "./ProcessReveal";
import SectionHead from "./SectionHead";

type Process = NonNullable<VendorDetail["process"]>;

/** "How we work with <vendor>": dark band, horizontal stepper (vertical timeline on mobile) and a glass note pill. */
export default function VendorProcess({ process }: { process: Process }) {
  return (
    <section className="tx-section tx-process" data-nav="dark">
      <SectionHead dark top eyebrow={process.eyebrow} title={process.title} accent={process.accent} lead={process.lead} />
      <ProcessReveal>
        <ol className="tx-stepper">
          {process.steps.map((st, i) => (
            <li className="tx-stepper-item" key={st.title}>
              <span className="tx-stepper-node" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="tx-stepper-text">
                <h3 className="tx-stepper-title">
                  <span className="tx-stepper-icon" aria-hidden="true">
                    {ICONS[st.icon]}
                  </span>
                  {st.title}
                </h3>
                <p className="tx-stepper-desc">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </ProcessReveal>
      <p className="tx-process-note reveal hidden">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" opacity="0.5" />
          <path d="M7.5 12.5l3 3 6-6.5" />
        </svg>
        <span>{process.note}</span>
      </p>
    </section>
  );
}
