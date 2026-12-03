export default function PageHeroSection() {
  return (
    <section className="page-hero" data-nav="light">
      <div className="ph-orb ph-orb1" />
      <div className="ph-orb ph-orb2" />
      <div className="ph-ring pr1" />
      <div className="ph-ring pr2" />
      <div className="ph-left">
        <div className="ph-tag">About OVEEQ</div>
        <h1 className="ph-title">
          Built different.
          <br />
          <span className="accent">On purpose.</span>
        </h1>
      </div>
      <div className="ph-right">
        <p className="ph-sub">
          We are a Saudi technology company built on one conviction: businesses here deserve a technology partner
          genuinely on their side, vendor-independent and deeply capable.
        </p>
      </div>
      <div className="mv-pills-row">
        <div className="mv-pill reveal hidden">
          <div className="mv-seg">
            <div className="mv-pill-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
                <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
              </svg>
            </div>
            <div className="mv-content">
              <div className="mv-pill-tag">Vision</div>
              <div className="mv-pill-text">
                Powering Saudi ambition through <span className="accent">world-class technology.</span>
              </div>
            </div>
          </div>
          <div className="mv-divider" />
          <div className="mv-seg">
            <div className="mv-pill-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
                <path d="M128,24A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-152a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64Zm0,112a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm0-80a32,32,0,1,0,32,32A32,32,0,0,0,128,96Z" />
              </svg>
            </div>
            <div className="mv-content">
              <div className="mv-pill-tag">Mission</div>
              <div className="mv-pill-text">
                We exist to give Saudi businesses an <span className="accent">unrivaled technological advantage.</span>{" "}
                The right tools. The right infrastructure. Always.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
