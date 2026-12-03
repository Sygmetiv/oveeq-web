export default function PageHeroSection() {
  return (
    <section className="page-hero" data-nav="light">
      <div className="ph-orb ph-orb1" />
      <div className="ph-orb ph-orb2" />
      <div className="ph-ring pr1" />
      <div className="ph-ring pr2" />{" "}
      <svg className="ph-vector ph-vector-pin" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="46" r="44" stroke="#0066ff" strokeWidth="1" strokeDasharray="2 6" />
        <path
          d="M60 20c-12 0-22 9.5-22 22 0 16 22 40 22 40s22-24 22-40c0-12.5-10-22-22-22Z"
          stroke="#0066ff"
          strokeWidth="1.5"
        />
        <circle cx="60" cy="42" r="8" stroke="#0066ff" strokeWidth="1.5" />
      </svg>{" "}
      <svg className="ph-vector ph-vector-path" viewBox="0 0 340 180" fill="none">
        <path
          d="M4 150C70 150 90 40 160 40C210 40 220 130 300 130"
          stroke="#0066ff"
          strokeWidth="1.5"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle cx="4" cy="150" r="4" fill="#0066ff" />
        <circle cx="160" cy="40" r="4" fill="#0066ff" />
        <circle cx="300" cy="130" r="5" fill="#0066ff" />
      </svg>{" "}
      <div className="ph-inner">
        <div>
          <div className="ph-tag">Get In Touch</div>
          <h1 className="ph-title">
            Let&apos;s build something
            <br />
            <span className="accent">exceptional.</span>
          </h1>
        </div>
        <div>
          <p className="ph-sub">
            No generic pitch. No pressure. Just an honest conversation with a team that is genuinely on your side.
          </p>
        </div>
      </div>
    </section>
  );
}
