export default function PillarNavWrapSection() {
  return (
    <div className="pillar-nav-wrap" data-nav="dark">
      <div className="pillar-nav">
        <a href="#hardware" className="pnav-item active">
          <span className="pnav-num">01</span>
          <span className="pnav-label">Hardware &amp; Infrastructure</span>
        </a>{" "}
        <a href="#professional" className="pnav-item">
          <span className="pnav-num">02</span>
          <span className="pnav-label">Professional Services</span>
        </a>{" "}
        <a href="#digital" className="pnav-item">
          <span className="pnav-num">03</span>
          <span className="pnav-label">Digital Solutions</span>
        </a>
      </div>
    </div>
  );
}
