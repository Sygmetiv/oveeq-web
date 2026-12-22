export default function ProcessSection() {
  return (
    <section className="process" data-nav="dark">
      <div className="process-top">
        <div>
          <div className="eyebrow reveal hidden">
            <div className="ey-line ey-line-w" />
            <span className="ey-lbl ey-lbl-w">How We Work</span>
          </div>
          <h2 className="s-title s-title-w reveal d1 hidden">
            A process built for
            <br />
            <span style={{ color: "var(--purple)" }}>your reality.</span>
          </h2>
        </div>
        <p className="s-body s-body-w reveal d2 hidden">
          We do not start with a product catalogue. We start by understanding your business, then build the right
          solution around it.
        </p>
      </div>
      <div className="process-steps">
        <div className="step reveal hidden">
          <div className="step-blob" />
          <div className="step-bar" />
          <div className="step-iconwrap">
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path d="M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z" opacity="0.2" />
              <path d="M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
            </svg>
          </div>
          <span className="step-num">01</span>
          <div className="step-name">Discover</div>
          <p className="step-desc">
            We take the time to understand your business, your current environment, your challenges, and where you are
            heading.
          </p>
        </div>
        <div className="step reveal d1 hidden">
          <div className="step-blob" />
          <div className="step-bar" />
          <div className="step-iconwrap">
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z"
                opacity="0.2"
              />
              <path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H216a8,8,0,0,0,0-16H115.32l112-112A16,16,0,0,0,227.32,73.37ZM79.32,188,164,103.31,180.69,120,96,204.69ZM68,176.69,51.31,160,136,75.31,152.69,92Zm-20,2.62L76.69,208H48Zm144-70.62L147.32,64l24-24L216,84.69Z" />
            </svg>
          </div>
          <span className="step-num">02</span>
          <div className="step-name">Design</div>
          <p className="step-desc">
            We design a solution built specifically for your situation: vendor-independent, right-sized, and aligned to
            your budget and goals.
          </p>
        </div>
        <div className="step reveal d2 hidden">
          <div className="step-blob" />
          <div className="step-bar" />
          <div className="step-iconwrap">
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M128,129.09V232a8,8,0,0,1-3.84-1l-88-48.18a8,8,0,0,1-4.16-7V80.18a8,8,0,0,1,.7-3.25Z"
                opacity="0.2"
              />
              <path d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" />
            </svg>
          </div>
          <span className="step-num">03</span>
          <div className="step-name">Deploy</div>
          <p className="step-desc">
            We execute with precision: minimal disruption, thorough testing, complete documentation, and full team
            handover.
          </p>
        </div>
        <div className="step reveal d3 hidden">
          <div className="step-blob" />
          <div className="step-bar" />
          <div className="step-iconwrap">
            <svg viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M224,56V184a8,8,0,0,1-8,8H150.93l-16,28a8,8,0,0,1-13.9,0l-16-28H40a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z"
                opacity="0.2"
              />
              <path d="M116,120a12,12,0,1,1,12,12A12,12,0,0,1,116,120ZM84,132a12,12,0,1,0-12-12A12,12,0,0,0,84,132Zm88,0a12,12,0,1,0-12-12A12,12,0,0,0,172,132Zm60-76V184a16,16,0,0,1-16,16H155.57l-13.68,23.94a16,16,0,0,1-27.78,0L100.43,200H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V184h65.07a8,8,0,0,1,7,4l16,28,16-28a8,8,0,0,1,7-4H216Z" />
            </svg>
          </div>
          <span className="step-num">04</span>
          <div className="step-name">Support</div>
          <p className="step-desc">
            We stay with you: proactive monitoring, ongoing optimisation, and a team that picks up the phone when you
            call.
          </p>
        </div>
      </div>
    </section>
  );
}
