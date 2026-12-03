export default function PageHeroSection() {
  return (
    <section className="page-hero" data-nav="dark">
      <div className="ph-orb ph-orb1" />{" "}
      <svg className="ph-net" viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="phHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3385ff" stopOpacity="0.85" />{" "}
            <stop offset="100%" stopColor="#3385ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* dial ticks */}{" "}
        <line x1="262.0" y1="160.0" x2="276.0" y2="160.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="248.3" y1="211.0" x2="260.5" y2="218.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="211.0" y1="248.3" x2="218.0" y2="260.5" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="160.0" y1="262.0" x2="160.0" y2="276.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="109.0" y1="248.3" x2="102.0" y2="260.5" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="71.7" y1="211.0" x2="59.5" y2="218.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="58.0" y1="160.0" x2="44.0" y2="160.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="71.7" y1="109.0" x2="59.5" y2="102.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="109.0" y1="71.7" x2="102.0" y2="59.5" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="160.0" y1="58.0" x2="160.0" y2="44.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="211.0" y1="71.7" x2="218.0" y2="59.5" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        <line x1="248.3" y1="109.0" x2="260.5" y2="102.0" stroke="#3385ff" strokeWidth="1" opacity="0.22" />{" "}
        {/* orbit rings */}
        <circle cx="160" cy="160" r="116" stroke="#3385ff" strokeWidth="1" opacity="0.16" />
        <circle cx="160" cy="160" r="70" stroke="#3385ff" strokeWidth="1" opacity="0.16" />
        {/* three pillars orbiting one standard */}{" "}
        <line x1="160" y1="160" x2="160" y2="50" stroke="#3385ff" strokeWidth="1" opacity="0.4" />{" "}
        <line x1="160" y1="160" x2="255" y2="215" stroke="#3385ff" strokeWidth="1" opacity="0.4" />{" "}
        <line x1="160" y1="160" x2="65" y2="215" stroke="#3385ff" strokeWidth="1" opacity="0.4" />{" "}
        <circle cx="160" cy="160" r="42" fill="url(#phHubGlow)" />
        <circle cx="160" cy="160" r="20" stroke="#3385ff" strokeWidth="1.2" opacity="0.6" />
        <circle cx="160" cy="160" r="9" fill="#0066ff" />
        <circle cx="160" cy="50" r="14" stroke="#3385ff" strokeWidth="1" opacity="0.45" />
        <circle cx="160" cy="50" r="6" fill="#3385ff" />
        <circle cx="255" cy="215" r="14" stroke="#3385ff" strokeWidth="1" opacity="0.45" />
        <circle cx="255" cy="215" r="6" fill="#3385ff" />
        <circle cx="65" cy="215" r="14" stroke="#3385ff" strokeWidth="1" opacity="0.45" />
        <circle cx="65" cy="215" r="6" fill="#3385ff" />
      </svg>{" "}
      <div className="ph-inner">
        <div className="ph-tag">Our Services</div>
        <h1 className="ph-title">
          Three pillars.
          <br />
          <span className="accent">One standard.</span>
        </h1>
        <p className="ph-sub">
          Every service we deliver is built around what your business actually needs, not a product catalogue pushed
          your way.
        </p>
      </div>
    </section>
  );
}
