import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function FaqSection({ locale }: { locale: Locale }) {
  return (
    <section className="faq-sec" id="faq" data-nav="light">
      <div className="dot-grid" />
      <div className="faq-glow1" />
      <div className="faq-glow2" />
      <div className="faq-inner">
        <div className="faq-top reveal hidden">
          <div className="eyebrow">
            <div className="ey-line" />
            <span className="ey-lbl">Common Questions</span>
          </div>
          <h2 className="s-title">
            Frequently asked
            <br />
            <span className="accent">questions.</span>
          </h2>
        </div>
        <div className="faq-list reveal d2 hidden">
          <details className="faq-item" name="faq-group" open>
            <summary>
              <span className="faq-q-text">What does an IT systems integrator in Saudi Arabia actually do?</span>
              <span className="faq-icon" />
            </summary>
            <p className="faq-answer">
              A systems integrator combines hardware, software, networking and security into one working solution, then
              supports it. OVEEQ handles discovery, design, deployment and support as one accountable team, so
              you&apos;re not coordinating vendors yourself.
            </p>
          </details>
          <details className="faq-item" name="faq-group">
            <summary>
              <span className="faq-q-text">Do you help with NCA cybersecurity compliance?</span>
              <span className="faq-icon" />
            </summary>
            <p className="faq-answer">
              Yes. We provide cybersecurity consulting, risk assessment and security architecture work aligned with
              Saudi National Cybersecurity Authority (NCA) requirements, prioritised by actual business impact rather
              than a generic checklist.
            </p>
          </details>
          <details className="faq-item" name="faq-group">
            <summary>
              <span className="faq-q-text">Which regions of Saudi Arabia do you serve?</span>
              <span className="faq-icon" />
            </summary>
            <p className="faq-answer">
              We are headquartered in Riyadh with presence in the Eastern Province (Dammam), and we serve government,
              semi-government and corporate clients Kingdom-wide.
            </p>
          </details>
          <details className="faq-item" name="faq-group">
            <summary>
              <span className="faq-q-text">
                Why choose a vendor-independent integrator over a single-brand reseller?
              </span>
              <span className="faq-icon" />
            </summary>
            <p className="faq-answer">
              A vendor-independent integrator like OVEEQ isn&apos;t incentivised to sell a specific brand. We evaluate
              30+ technology brands and recommend whichever fits your budget, workload and growth plan best.
            </p>
          </details>
        </div>
        <div className="faq-cta reveal d3 hidden">
          <Link href={`/${locale}/contact`} className="btn-primary">
            Talk to Our Team →
          </Link>
        </div>
      </div>
    </section>
  );
}
