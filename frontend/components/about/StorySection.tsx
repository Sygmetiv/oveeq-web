export default function StorySection() {
  return (
    <section className="story" data-nav="light">
      <div className="story-grid">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line" />
            <span className="ey-lbl">Our Story</span>
          </div>
          <h2 className="s-title reveal d1 hidden">
            Where <span className="accent">OVEEQ</span>
            <br />
            comes from.
          </h2>
          <div className="story-body reveal d2 hidden">
            <p>
              OVEEQ was founded on a straightforward observation: too many Saudi businesses were being underserved by
              their technology partners. Sold products they didn&apos;t need, given advice shaped by vendor incentives,
              and left without real support when things went wrong.
            </p>
            <p>
              We built OVEEQ to be the opposite of that. <strong>Vendor-independent by design.</strong> Every
              recommendation we make is built around what is right for the client, not what earns us a better margin.
            </p>
            <p>
              We believe that the businesses building Saudi Arabia&apos;s future deserve technology that actually works
              for them. Infrastructure that performs under real conditions. Partners who pick up the phone. Solutions
              that are still the right fit two years after they were installed.
            </p>
            <p>That belief is not a marketing line. It is the reason OVEEQ exists.</p>
          </div>
        </div>
        <div>
          <div className="story-callout reveal d1 hidden">
            <div className="story-callout-text">
              &quot;Too many businesses are sold what is convenient for the vendor. We exist to change that, one client
              at a time.&quot;
            </div>
            <div className="story-callout-source">OVEEQ Founding Principle</div>
          </div>
          <div className="story-photo reveal d2 hidden">
            <img
              src="/assets/images/riyadh-kafd-metro.jpg"
              alt="OVEEQ professional interacting with a holographic customer service and support interface, representing our client-first approach"
              loading="lazy"
            />{" "}
            <div className="story-photo-overlay" />
            <div className="story-photo-caption">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Headquartered in Riyadh, powering Saudi Vision 2030</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
