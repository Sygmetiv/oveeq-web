import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export default function TechSection({ locale }: { locale: Locale }) {
  return (
    <section className="tech" id="tech" data-nav="light">
      <div className="tech-inner">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">Technology Landscape</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            30+ technologies.
            <br />
            <span className="accent">One independent view.</span>
          </h2>
          <p className="s-body reveal d2 hidden" style={{ marginTop: "20px", marginBottom: "32px" }}>
            Leading platforms across infrastructure, cybersecurity, and software, chosen entirely on merit.
          </p>{" "}
          <Link
            href={`/${locale}/partners`}
            className="btn-primary reveal d3 hidden"
            style={{ display: "inline-flex" }}
          >
            Explore Our Landscape →
          </Link>{" "}
          <div className="tech-tags reveal d4 hidden">
            <div className="tech-tags-row">
              <span className="tech-tag">SD-WAN</span>
              <span className="tech-tag">SIEM &amp; SOC</span>
              <span className="tech-tag">Data Centre</span>
              <span className="tech-tag">Data Analytics</span>
            </div>
            <div className="tech-tags-row">
              <span className="tech-tag">Unified Comms</span>
              <span className="tech-tag">Cloud Platforms</span>
              <span className="tech-tag">Server &amp; Storage</span>
            </div>
            <div className="tech-tags-row">
              <span className="tech-tag">Network Security</span>
              <span className="tech-tag">Identity &amp; Access</span>
              <span className="tech-tag">Endpoint Protection</span>
            </div>
          </div>
        </div>
        <div className="reveal d2 hidden">
          <div className="tech-visual">
            <img
              src="/assets/images/technology-landscape.jpg"
              alt="Professional seated in a chair surrounded by a glowing data ring, representing OVEEQ's independent technology landscape"
              loading="lazy"
            />{" "}
            <div className="tech-visual-overlay" />
            <div className="tech-grid-lines" />
            <div className="tech-badges">
              <div className="tech-badge">
                <span>30+</span>Brands
              </div>
              <div className="tech-badge">
                <span>3</span>Pillars
              </div>
              <div className="tech-badge">
                <span>100%</span>Independent
              </div>
            </div>
            <div className="tech-visual-content">
              <div className="tech-big-num">30+</div>
              <div className="tech-big-label">Technology brands. Zero vendor bias.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
