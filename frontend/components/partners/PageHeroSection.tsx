export default function PageHeroSection() {
  return (
    <section className="page-hero" data-nav="dark">
      <div className="ph-orb ph-orb1" />
      <div className="ph-inner">
        <div>
          <div className="ph-tag">Technology Landscape</div>
          <h1 className="ph-title">
            The technologies
            <br />
            we <span className="accent">build around.</span>
          </h1>
        </div>
        <div>
          <p className="ph-sub">
            We are an independent technology company building our practice around the world&apos;s leading platforms,
            chosen for proven performance and fit for Saudi businesses.
          </p>
          <div className="ind-note">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4l3 3" />
            </svg>{" "}
            <div className="ind-note-text">
              <strong>Vendor independent by design.</strong> We are not contracted to promote any brand. Every
              technology here was selected on one criterion: does it genuinely serve our clients?
            </div>
          </div>
        </div>
      </div>
      <div className="ind-pill reveal d2 hidden">
        <div className="ind-pill-item">
          <div className="ind-pill-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z"
                opacity="0.2"
              />
              <path d="M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z" />
            </svg>
          </div>
          <div className="ind-pill-name">No Vendor Bias</div>
          <p className="ind-pill-text">
            Our recommendations are not shaped by commercial arrangements. We evaluate each technology on its merits and
            how well it fits the client&apos;s situation, nothing else.
          </p>
        </div>
        <div className="ind-pill-divider" />
        <div className="ind-pill-item">
          <div className="ind-pill-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path
                d="M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z"
                opacity="0.2"
              />
              <path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z" />
            </svg>
          </div>
          <div className="ind-pill-name">Expertise Over Affiliation</div>
          <p className="ind-pill-text">
            We have built deep knowledge across these platforms through real-world implementation. Our value comes from
            what we know, not from which vendor programmes we hold.
          </p>
        </div>
        <div className="ind-pill-divider" />
        <div className="ind-pill-item">
          <div className="ind-pill-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">
              <path d="M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z" opacity="0.2" />
              <path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" />
            </svg>
          </div>
          <div className="ind-pill-name">Always Evolving</div>
          <p className="ind-pill-text">
            As we formalise our vendor relationships and expand capabilities, this landscape will grow. Our commitment:
            always bring clients the best available solution, whatever that is.
          </p>
        </div>
      </div>
    </section>
  );
}
