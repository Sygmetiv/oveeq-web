import type { ReactElement } from "react";

/**
 * Illustrations for the Professional Services template (ivory pages): navy line work with a gold accent (--sv-decor).
 * One hero drawing (compass and roadmap, 300 x 300) and one 240 x 240 drawing per service. All decorative.
 */
const L = "pro-f-line";
const A = "pro-f-acc";

export const PRO_HERO: Record<string, ReactElement> = {
  "compass-roadmap": (
    <svg viewBox="0 0 300 300" role="img" aria-hidden="true">
      <circle cx="150" cy="118" r="88" className={`${L} pro-f-paper`} />
      <circle cx="150" cy="118" r="70" className={A} />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * Math.PI) / 12;
        const r1 = i % 6 === 0 ? 76 : 82;
        return <path key={i} d={`M${150 + Math.sin(a) * r1} ${118 - Math.cos(a) * r1}L${150 + Math.sin(a) * 88} ${118 - Math.cos(a) * 88}`} className={L} opacity={i % 6 === 0 ? 1 : 0.5} />;
      })}
      <path d="M150 62l14 56-14 56-14-56z" className={`${L} pro-f-paper`} />
      <path d="M150 62l14 56h-28z" className="pro-f-gold" />
      <circle cx="150" cy="118" r="5" className={`${L} pro-f-paper`} />
      <path d="M28 282c52-38 92 14 142-18s78-40 104-6" className={A} strokeDasharray="2 11" />
      {[[52, 262], [112, 262], [190, 258], [262, 268]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" className={`${L} pro-f-paper`} />
          <circle cx={x} cy={y} r="3.5" className="pro-f-gold" />
        </g>
      ))}
    </svg>
  ),
};

export const PRO_SERVICE: Record<string, ReactElement> = {
  "it-deployment": (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="62" y={142 - i * 34} width="116" height="26" rx="4" className={`${L} pro-f-paper`} />
          <circle cx="76" cy={155 - i * 34} r="3" className="pro-f-gold" />
          <path d={`M92 ${155 - i * 34}h70`} className={L} opacity="0.45" />
        </g>
      ))}
      <path d="M120 24v44M106 54l14 14 14-14" className={A} />
      <path d="M40 196h160" className={L} opacity="0.4" strokeDasharray="2 8" />
    </g>
  ),
  "cyber-consulting": (
    <g>
      <path d="M112 36l54 18v50c0 36-24 62-54 76-30-14-54-40-54-76V54z" className={`${L} pro-f-paper`} />
      <path d="M88 100l18 18 32-34" className={A} />
      <circle cx="168" cy="164" r="24" className={`${L} pro-f-paper`} />
      <path d="M186 182l24 24" className={L} />
      <circle cx="168" cy="164" r="12" className={A} />
    </g>
  ),
  "cloud-migration": (
    <g>
      <rect x="28" y="150" width="56" height="44" rx="4" className={`${L} pro-f-paper`} />
      <path d="M38 164h36M38 178h36" className={L} opacity="0.5" />
      <path d="M92 160c22-36 36-48 62-48" className={A} strokeDasharray="2 9" />
      <path d="M148 104l12 8-12 8" className={A} />
      <path d="M150 168h56a24 24 0 0 0 4-47 36 36 0 0 0-68-8 28 28 0 0 0 8 55z" transform="translate(-6 -22)" className={`${L} pro-f-paper`} />
    </g>
  ),
  "managed-it": (
    <g>
      <rect x="44" y="52" width="152" height="104" rx="8" className={`${L} pro-f-paper`} />
      <path d="M58 108h36l10-26 16 48 14-34 9 12h38" className={A} />
      <path d="M120 156v28M92 188h56" className={L} />
      <circle cx="200" cy="52" r="8" className="pro-f-gold" />
    </g>
  ),
  "disaster-recovery": (
    <g>
      <path d="M86 90v56a34 12 0 0 0 68 0V90" className={`${L} pro-f-paper`} />
      <ellipse cx="120" cy="90" rx="34" ry="12" className={`${L} pro-f-paper`} />
      <path d="M86 118a34 12 0 0 0 68 0" className={L} opacity="0.5" />
      <path d="M56 130a68 68 0 1 1 22 50" className={A} />
      <path d="M72 168l8 18 14-12z" className="pro-f-gold" />
    </g>
  ),
  "security-ops": (
    <g>
      {[28, 56, 84].map((r) => (
        <circle key={r} cx="120" cy="120" r={r} className={L} opacity={r === 84 ? 1 : 0.5} />
      ))}
      <path d="M120 36v168M36 120h168" className={L} opacity="0.3" />
      <path d="M120 120L204 120A84 84 0 0 0 179 61z" className="pro-f-sweep" />
      <path d="M120 120L179 61" className={A} />
      <circle cx="160" cy="88" r="6" className="pro-f-gold" />
      <circle cx="84" cy="152" r="5" className={`${L} pro-f-paper`} />
    </g>
  ),
};
