/**
 * Hero illustration for the Cybersecurity category page: a shield made of glowing hairlines with a hex grid
 * inside it, a lock at its centre, layered rings with node dots and a slow radar sweep behind it.
 *
 * CSS + SVG only, generated from the geometry below (nothing hand-drawn), decorative (aria-hidden), fixed 1:1
 * aspect ratio so it never shifts the layout. Colours: OVEEQ blue to white, plus an ice/cyan accent.
 * Motion (sweep, ring drift, pulsing hexes) is removed under prefers-reduced-motion.
 */

const C = 200; // centre of the 400 x 400 viewBox
const SHIELD = "M200 56 L314 98 V196 C314 262 266 312 200 344 C134 312 86 262 86 196 V98 Z";

const HEX_R = 15;
const HEX_W = Math.sqrt(3) * HEX_R;
const hex = (cx: number, cy: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + HEX_R * Math.cos(a)).toFixed(1)},${(cy + HEX_R * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

// hex lattice covering the shield; the clip path trims it to the shield outline
const HEXES: { x: number; y: number; lit: boolean; d: number }[] = [];
for (let row = 0, y = 70; y < 340; row++, y += HEX_R * 1.5) {
  for (let x = 80 + (row % 2 ? HEX_W / 2 : 0); x < 330; x += HEX_W) {
    const n = HEXES.length;
    HEXES.push({ x, y, lit: n % 7 === 3 || n % 11 === 5, d: (n * 0.37) % 6 });
  }
}

const RINGS = [
  { r: 150, dash: "2 9", dur: 80, rev: false },
  { r: 178, dash: "1 14", dur: 120, rev: true },
];
const NODES = [
  { r: 150, a: 28 },
  { r: 150, a: 152 },
  { r: 150, a: 265 },
  { r: 178, a: 80 },
  { r: 178, a: 205 },
  { r: 178, a: 330 },
];
const at = (r: number, deg: number) => ({ x: C + r * Math.cos((deg * Math.PI) / 180), y: C + r * Math.sin((deg * Math.PI) / 180) });

export default function ShieldScene() {
  return (
    <div className="tx-shield" aria-hidden="true">
      <div className="tx-radar" />
      <svg className="tx-shield-svg" viewBox="0 0 400 400" focusable="false">
        <defs>
          <linearGradient id="cyStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7fe3ff" />
            <stop offset="0.55" stopColor="#3385ff" />
            <stop offset="1" stopColor="#0066ff" />
          </linearGradient>
          <linearGradient id="cyFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c2a5e" stopOpacity="0.55" />
            <stop offset="1" stopColor="#050a22" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="cyHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#3fc8f0" stopOpacity="0.28" />
            <stop offset="0.6" stopColor="#0066ff" stopOpacity="0.1" />
            <stop offset="1" stopColor="#0066ff" stopOpacity="0" />
          </radialGradient>
          <clipPath id="cyClip">
            <path d={SHIELD} />
          </clipPath>
          <filter id="cyBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        <circle cx={C} cy={C} r={190} fill="url(#cyHalo)" />

        {RINGS.map((ring) => (
          <circle
            key={ring.r}
            className={ring.rev ? "tx-ring tx-ring-rev" : "tx-ring"}
            style={{ animationDuration: `${ring.dur}s` }}
            cx={C}
            cy={C}
            r={ring.r}
            fill="none"
            stroke="#7fe3ff"
            strokeOpacity={0.55}
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeDasharray={ring.dash}
          />
        ))}
        <circle cx={C} cy={C} r={122} fill="none" stroke="#3385ff" strokeOpacity={0.25} strokeWidth={1} />

        {NODES.map((n, i) => {
          const p = at(n.r, n.a);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={7} fill="#7fe3ff" opacity={0.3} filter="url(#cyBlur)" />
              <circle className="tx-node" style={{ animationDelay: `${i * 0.7}s` }} cx={p.x} cy={p.y} r={2.6} fill="#e9fbff" />
            </g>
          );
        })}

        {/* shield body + hex grid */}
        <path d={SHIELD} fill="url(#cyFill)" />
        <g clipPath="url(#cyClip)">
          {HEXES.map((h, i) => (
            <polygon
              key={i}
              className={h.lit ? "tx-hex tx-hex-lit" : "tx-hex"}
              style={h.lit ? { animationDelay: `${h.d}s` } : undefined}
              points={hex(h.x, h.y)}
              fill={h.lit ? "#7fe3ff" : "none"}
              fillOpacity={h.lit ? 0.16 : 0}
              stroke="#7fe3ff"
              strokeOpacity={0.2}
              strokeWidth={0.8}
            />
          ))}
        </g>
        <path d={SHIELD} fill="none" stroke="#3fc8f0" strokeWidth={6} opacity={0.35} filter="url(#cyBlur)" />
        <path className="tx-draw" pathLength={1} d={SHIELD} fill="none" stroke="url(#cyStroke)" strokeWidth={2.4} strokeLinejoin="round" />

        {/* lock, built from lines */}
        <g transform={`translate(${C} 204)`}>
          <circle r={34} fill="#050a22" fillOpacity={0.78} stroke="#7fe3ff" strokeOpacity={0.4} strokeWidth={1} />
          <path d="M-9 -4 V-11 a9 9 0 0 1 18 0 V-4" fill="none" stroke="#e9fbff" strokeWidth={2.4} strokeLinecap="round" />
          <rect x={-14} y={-4} width={28} height={22} rx={5} fill="none" stroke="#e9fbff" strokeWidth={2.4} />
          <circle cy={6} r={2.6} fill="#7fe3ff" />
          <path d="M0 8 V13" stroke="#7fe3ff" strokeWidth={2.4} strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
