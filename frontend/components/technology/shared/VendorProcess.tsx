import type { Vendor } from "@/lib/content/types";
import ProcessReveal from "./ProcessReveal";
import StepIllustration from "./StepIllustrations";

type Process = NonNullable<Vendor["process"]>;

/**
 * "How we work with <vendor>": gradient band with a centred heading, four white step cards that cross the band's
 * bottom edge (numbered badge on each top edge), and a note pill on the light background below.
 */
export default function VendorProcess({ process }: { process: Process }) {
  return (
    <section className="tx-section tx-how" data-nav="dark">
      <div className="tx-how-band">
        <div className="tx-how-head tx-head-dark reveal hidden">
          <div className="tx-chip-eyebrow">
            <span className="tx-chip-eyebrow-dot" aria-hidden="true" />
            {process.eyebrow}
          </div>
          <h2 className="tx-title tx-how-title">
            {process.headline} <span className="tx-title-accent">{process.highlight}</span>
          </h2>
          <p className="tx-how-lead">{process.paragraph}</p>
        </div>
      </div>
      <ProcessReveal>
        <ol className="tx-how-steps">
          {process.steps.map((st, i) => (
            <li className={`tx-how-card reveal d${Math.min(i, 3)} hidden`} key={st.title}>
              <span className="tx-how-badge" aria-hidden="true">{st.number}</span>
              <StepIllustration className="tx-how-art" name={st.illustration} />
              <h3 className="tx-how-card-title">{st.title}</h3>
              <p className="tx-how-card-text">{st.text}</p>
            </li>
          ))}
        </ol>
      </ProcessReveal>
      <p className="tx-how-note reveal hidden">
        <span className="tx-how-note-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 12.5l4.5 4.5 8.5-9.5" />
          </svg>
        </span>
        <span>{process.note}</span>
      </p>
    </section>
  );
}
