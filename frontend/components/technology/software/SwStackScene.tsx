import type { Dictionary } from "@/lib/content/dictionary";

/**
 * Hero illustration for the Software category page: layered app windows and tiles ("platform stack"). Original artwork,
 * drawn in the vendor/OVEEQ accent variables so it follows the page theme. Decorative except for the one-line label.
 */
export default function SwStackScene({ dict }: { dict: Dictionary }) {
  return (
    <div className="sw-stack" role="img" aria-label={dict.software.stack.aria}>
      <svg viewBox="0 0 400 400" focusable="false" aria-hidden="true">
        <defs>
          <linearGradient id="sws-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--vendor-accent-light, #6aa7ff)" />
            <stop offset="1" stopColor="var(--vendor-accent, #2f7bff)" />
          </linearGradient>
          <filter id="sws-s" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0b1530" floodOpacity="0.16" />
          </filter>
        </defs>
        {/* back window */}
        <g filter="url(#sws-s)" transform="translate(150 28)">
          <rect width="220" height="150" rx="20" fill="#fff" stroke="rgba(11,21,48,.1)" />
          <rect width="220" height="34" rx="20" fill="#eef3fc" />
          <rect y="20" width="220" height="14" fill="#eef3fc" />
          <circle cx="20" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".6" />
          <circle cx="36" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".4" />
          <circle cx="52" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".25" />
          <rect x="20" y="54" width="110" height="10" rx="5" fill="#dbe5f6" />
          <rect x="20" y="74" width="170" height="8" rx="4" fill="#e8eefa" />
          <rect x="20" y="92" width="140" height="8" rx="4" fill="#e8eefa" />
          <rect x="20" y="112" width="64" height="22" rx="8" fill="url(#sws-a)" />
        </g>
        {/* middle window */}
        <g filter="url(#sws-s)" transform="translate(30 120)">
          <rect width="230" height="170" rx="20" fill="#fff" stroke="rgba(11,21,48,.1)" />
          <rect width="230" height="34" rx="20" fill="#f0f4fc" />
          <rect y="20" width="230" height="14" fill="#f0f4fc" />
          <circle cx="20" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".6" />
          <circle cx="36" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".4" />
          <circle cx="52" cy="17" r="5" fill="var(--vendor-accent, #2f7bff)" opacity=".25" />
          <rect x="18" y="50" width="52" height="104" rx="12" fill="var(--vendor-tint, #eaf2ff)" />
          <rect x="28" y="62" width="32" height="8" rx="4" fill="var(--vendor-accent, #2f7bff)" opacity=".7" />
          <rect x="28" y="80" width="26" height="6" rx="3" fill="#cfdcf3" />
          <rect x="28" y="94" width="30" height="6" rx="3" fill="#cfdcf3" />
          <rect x="82" y="52" width="130" height="46" rx="12" fill="#f5f8fd" stroke="rgba(11,21,48,.08)" />
          <rect x="82" y="108" width="62" height="46" rx="12" fill="#f5f8fd" stroke="rgba(11,21,48,.08)" />
          <rect x="150" y="108" width="62" height="46" rx="12" fill="url(#sws-a)" opacity=".92" />
          <path d="M96 84 L116 70 L134 80 L158 62 L198 80" fill="none" stroke="var(--vendor-accent, #2f7bff)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* front tiles */}
        <g filter="url(#sws-s)">
          <rect x="240" y="236" width="104" height="104" rx="26" fill="#fff" stroke="rgba(11,21,48,.1)" />
          <rect x="262" y="258" width="60" height="60" rx="16" fill="url(#sws-a)" />
          <path d="M280 288 L289 297 L306 278" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g filter="url(#sws-s)">
          <rect x="84" y="312" width="132" height="52" rx="16" fill="#fff" stroke="rgba(11,21,48,.1)" />
          <circle cx="110" cy="338" r="11" fill="var(--vendor-accent-light, #6aa7ff)" opacity=".5" />
          <rect x="130" y="328" width="68" height="8" rx="4" fill="#dbe5f6" />
          <rect x="130" y="342" width="44" height="7" rx="3.5" fill="#e8eefa" />
        </g>
        <circle cx="352" cy="214" r="9" fill="var(--vendor-accent, #2f7bff)" opacity=".35" />
        <circle cx="46" cy="76" r="14" fill="var(--vendor-accent-light, #6aa7ff)" opacity=".28" />
      </svg>
    </div>
  );
}
