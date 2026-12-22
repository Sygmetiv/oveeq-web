import { CONTACT } from "@/lib/site";
export default function ClosingSection() {
  return (
    <section className="closing" data-nav="dark">
      <div className="closing-glow" />
      <div className="closing-inner">
        <div>
          <div className="closing-statement">
            &quot;The right technology for a business is never the one with the loudest vendor. It is the one that
            actually solves the problem. That is the only lens we use.&quot;
          </div>
          <div className="closing-note">
            This page reflects the technology landscape OVEEQ is building around. Vendor relationships are at various
            stages; certified partner designations will be noted as confirmed.
          </div>
        </div>
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line ey-line-w" />
            <span className="ey-lbl ey-lbl-w">Work With Us</span>
          </div>
          <h2 className="s-title s-title-w reveal d1 hidden" style={{ marginBottom: "16px" }}>
            Looking for a specific
            <br />
            <span style={{ color: "var(--purple)" }}>technology solution?</span>
          </h2>
          <p className="s-body s-body-w reveal d2 hidden" style={{ marginBottom: "32px" }}>
            Tell us what you need. We will identify the right fit from our technology landscape and build a solution
            around your exact requirements.
          </p>{" "}
          <a href={CONTACT.emailHref} className="btn-primary reveal d3 hidden">
            Start the Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
