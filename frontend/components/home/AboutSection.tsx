export default function AboutSection() {
  return (
    <section className="about" id="about" data-nav="dark">
      <div className="about-orb" />
      <div className="about-grid">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">Who We Are</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            Built different.
            <br />
            <span className="accent">On purpose.</span>
          </h2>
          <p className="about-lead reveal d2 hidden">
            A Saudi technology company built on one conviction: businesses deserve a partner genuinely on their side,
            vendor-independent and aligned with Saudi Vision 2030.
          </p>
          <p className="about-body reveal d2 hidden">
            We are not contracted to push any single brand. Every recommendation is built around what is right for your
            business, not what earns us a better margin.
          </p>
          <div className="mv-strip reveal d3 hidden">
            <div className="mv-item">
              <div className="mv-tag">Vision</div>
              <div className="mv-text">Powering Saudi ambition through world-class technology.</div>
            </div>
            <div className="mv-item">
              <div className="mv-tag">Mission</div>
              <div className="mv-text">The right tools. The right infrastructure. Always.</div>
            </div>
          </div>
        </div>
        <div>
          <div className="about-photo reveal d2 hidden">
            <img
              src="/assets/images/about-vision-banner.jpg"
              alt="OVEEQ professional in traditional Saudi dress standing before a holographic data and analytics display, representing our Saudi-founded technology expertise"
              loading="lazy"
            />{" "}
            <div className="about-photo-overlay" />
            <div className="stats-grid reveal d1 hidden">
              <div className="stat-card">
                <div className="stat-n">
                  <span className="count" data-target="30">
                    0
                  </span>
                  +
                </div>
                <div className="stat-l">Technology brands in our ecosystem</div>
              </div>
              <div className="stat-card">
                <div className="stat-n">
                  <span className="count" data-target="3">
                    0
                  </span>
                </div>
                <div className="stat-l">Service pillars, deep expertise</div>
              </div>
              <div className="stat-card">
                <div className="stat-n">
                  <span className="count" data-target="100">
                    0
                  </span>
                  %
                </div>
                <div className="stat-l">Vendor independent</div>
              </div>
              <div className="stat-card">
                <div className="stat-n" style={{ fontSize: "28px" }}>
                  KSA
                </div>
                <div className="stat-l">Saudi-founded, Saudi-focused</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
