import type { ReactElement } from "react";

/**
 * Illustrations for the Digital Solutions template (dark pages): light line work with violet and blue accents.
 * One hero drawing (node network, 320 x 320) and one 240 x 240 drawing per service. All decorative.
 * Classes: dg-f-line (currentColor line), dg-f-acc (violet line), dg-f-glass (frosted fill), dg-f-dot (blue dot).
 */
const L = "dg-f-line";
const A = "dg-f-acc";
const G = "dg-f-glass";

export const DG_HERO: Record<string, ReactElement> = {
  "node-network": (
    <svg viewBox="0 0 320 320" role="img" aria-hidden="true">
      <circle cx="160" cy="160" r="104" className={A} strokeDasharray="2 10" />
      <path d="M160 160L160 46M160 160L268 118M160 160L226 262M160 160L94 262M160 160L52 118" className={L} opacity="0.55" />
      {[[160, 46], [268, 118], [226, 262], [94, 262], [52, 118]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" className={G} />
          <circle cx={x} cy={y} r="5" className="dg-f-dot" />
        </g>
      ))}
      <circle cx="160" cy="160" r="40" className={G} />
      <circle cx="160" cy="160" r="26" className={A} />
      <circle cx="160" cy="160" r="9" className="dg-f-dot" />
    </svg>
  ),
};

export const DG_SERVICE: Record<string, ReactElement> = {
  "cloud-services": (
    <g>
      <path d="M72 156a30 30 0 0 1 8-58 44 44 0 0 1 84-8 36 36 0 0 1 6 66z" className={`${L} ${G}`} />
      <path d="M96 180v26M96 206l-9-9M96 206l9-9" className={A} />
      <path d="M144 206v-26M144 180l-9 9M144 180l9 9" className={A} />
      <circle cx="120" cy="124" r="5" className="dg-f-dot" />
    </g>
  ),
  "cyber-software": (
    <g>
      <path d="M120 40l66 24v52c0 40-28 68-66 84-38-16-66-44-66-84V64z" className={`${L} ${G}`} />
      <circle cx="120" cy="108" r="13" className={A} />
      <path d="M120 121v30" className={A} />
      <path d="M96 76c0 0 24-10 48 0" className={L} opacity="0.5" />
    </g>
  ),
  collaboration: (
    <g>
      <rect x="40" y="52" width="108" height="76" rx="18" className={`${L} ${G}`} />
      <path d="M70 128l-6 24 28-24" className={L} />
      <rect x="96" y="104" width="108" height="76" rx="18" className={`${A} ${G}`} />
      <path d="M176 180l8 24-32-24" className={A} />
      <circle cx="70" cy="90" r="5" className="dg-f-dot" /><circle cx="94" cy="90" r="5" className="dg-f-dot" /><circle cx="118" cy="90" r="5" className="dg-f-dot" />
    </g>
  ),
  "data-analytics": (
    <g>
      <rect x="40" y="152" width="28" height="48" rx="8" className={`${L} ${G}`} />
      <rect x="86" y="120" width="28" height="80" rx="8" className={`${L} ${G}`} />
      <rect x="132" y="88" width="28" height="112" rx="8" className={`${L} ${G}`} />
      <rect x="178" y="56" width="28" height="144" rx="8" className={`${L} ${G}`} />
      <path d="M54 128l46-30 46-4 46-40" className={A} />
      {[[54, 128], [100, 98], [146, 94], [192, 54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" className="dg-f-dot" />)}
    </g>
  ),
  "system-integration": (
    <g>
      <rect x="28" y="86" width="64" height="68" rx="16" className={`${L} ${G}`} />
      <rect x="148" y="86" width="64" height="68" rx="16" className={`${L} ${G}`} />
      <path d="M92 108h20M128 132h20" className={A} />
      <path d="M96 120h48" className={A} strokeDasharray="2 9" />
      <circle cx="120" cy="120" r="14" className={`${A} ${G}`} />
      <circle cx="120" cy="120" r="4" className="dg-f-dot" />
      <path d="M60 86V62M180 86V62M60 154v24M180 154v24" className={L} opacity="0.5" />
    </g>
  ),
};
