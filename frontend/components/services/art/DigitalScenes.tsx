import { DEEP, DOT, Icon, MAIN } from "./parts";

const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;
const stroke = (w = 8) => ({ fill: "none", stroke: "#fff", strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const Float = ({ id, x, y, w, text }: { id: string; x: number; y: number; w: number; text: string }) => (
  <g>
    <rect x={x} y={y} width={w} height="34" rx="17" fill={B(id)} />
    <text x={x + w / 2} y={y + 22.500} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" letterSpacing="0.02em">{text}</text>
  </g>
);
const Backdrop = ({ id: _id }: { id: string }) => (
  <>
    <circle cx="200" cy="172" r="150" style={MAIN} opacity="0.14" />
    <circle cx="200" cy="172" r="102" style={MAIN} opacity="0.1" />
    <ellipse cx="200" cy="312" rx="150" ry="11" fill="#04060f" opacity="0.18" />
  </>
);
/** A rounded app window used by several scenes */
const Window = ({ id, x, y, w, h }: { id: string; x: number; y: number; w: number; h: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="26" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <rect x={x} y={y} width={w} height="34" rx="17" fill={B(id)} />
    <circle cx={x + 20} cy={y + 17} r="5" fill="#fff" opacity="0.9" /><circle cx={x + 38} cy={y + 17} r="5" fill="#fff" opacity="0.6" />
  </g>
);
const Cloud = ({ id, x, y, s = 1 }: { id: string; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M30 70 a26 26 0 0 1 8 -50 a36 36 0 0 1 68 8 a24 24 0 0 1 4 42z" fill={B(id)} />
    <path d="M30 70 a26 26 0 0 1 8 -50 a36 36 0 0 1 68 8 a24 24 0 0 1 4 42z" fill="#fff" opacity="0.1" />
  </g>
);
const Node = ({ id, x, y, r = 16 }: { id: string; x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx={x} cy={y} r={r / 3} style={MAIN} /></g>
);

export type DigitalSceneKind = "hub" | "cloud" | "cyber" | "collab" | "data" | "integration";
const FLOATS: Record<DigitalSceneKind, [string, string, string]> = {
  hub: ["Cloud", "Security", "Data"],
  cloud: ["Public", "Hybrid", "Private"],
  cyber: ["Endpoint", "Email", "Identity"],
  collab: ["Meet", "Share", "Decide"],
  data: ["Collect", "Analyse", "Decide"],
  integration: ["Systems", "APIs", "One flow"],
};

/**
 * Hero scenes (400 x 340) of the Digital Solutions pages: one filled, rounded scene per service plus the category scene (`hub`).
 * Floating label pills sit over each. --art-* colours with fallbacks; no backing boxes.
 */
export function DigitalScene({ id, kind, floats }: { id: string; kind: DigitalSceneKind; floats?: [string, string, string] }) {
  const f = floats ?? FLOATS[kind];
  return (
    <Icon id={id}>
      <Backdrop id={id} />
      {kind === "hub" && (
        <>
          <path d="M200 190 L110 120 M200 190 L300 120 M200 190 L200 270" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.4" fill="none" />
          <Window id={id} x={120} y={150} w={160} h={110} />
          {[0, 1, 2].map((i) => <rect key={i} x={140} y={200 + i * 17} width={90 - i * 14} height="8" rx="4" fill={DEEP} opacity="0.35" />)}
          <rect x="236" y="196" width="30" height="52" rx="10" style={DOT} />
          <Cloud id={id} x={52} y={66} s={0.9} />
          <path d="M318 104 l42 16 v34 c0 26 -16 42 -42 54 c-26 -12 -42 -28 -42 -54 v-34z" fill={B(id)} />
          <path d="M300 148 l12 12 l22 -26" {...stroke(7)} />
          <Node id={id} x={90} y={270} /><Node id={id} x={330} y={274} r={14} /><circle cx="200" cy="90" r="12" style={DOT} />
        </>
      )}
      {kind === "cloud" && (
        <>
          <Cloud id={id} x={118} y={40} s={1.6} />
          <path d="M200 160 V200 M130 200 H270 M130 200 V232 M270 200 V232 M200 200 V232" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.45" fill="none" />
          {[[96, 232], [176, 232], [256, 232]].map(([x, y], i) => (
            <g key={i}><rect x={x} y={y} width="56" height="58" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><rect x={x + 10} y={y + 14} width="36" height="9" rx="4.500" fill={B(id)} /><rect x={x + 10} y={y + 30} width="36" height="9" rx="4.500" fill={B(id)} /><circle cx={x + 42} cy={y + 46} r="4" style={DOT} /></g>
          ))}
          <path d="M200 88 v34 m-14 -14 l14 -14 l14 14" {...stroke(8)} />
        </>
      )}
      {kind === "cyber" && (
        <>
          <path d="M200 40 l96 36 v76 c0 62 -40 98 -96 124 c-56 -26 -96 -62 -96 -124 v-76z" fill={B(id)} />
          <path d="M200 40 l96 36 v76 c0 62 -40 98 -96 124z" fill="#04060f" opacity="0.14" />
          <rect x="164" y="146" width="72" height="58" rx="16" fill="#fff" /><path d="M178 146 v-14 a22 22 0 0 1 44 0 v14" fill="none" stroke="#fff" strokeWidth="10" />
          <circle cx="200" cy="174" r="9" style={DOT} />
          <Node id={id} x={64} y={150} r={20} /><Node id={id} x={338} y={168} r={20} /><Node id={id} x={78} y={262} r={16} /><Node id={id} x={326} y={268} r={16} />
          <path d="M84 150 H104 M318 168 H296 M92 258 L132 226 M312 262 L272 226" stroke={DEEP} strokeWidth="4" strokeLinecap="round" opacity="0.4" />
        </>
      )}
      {kind === "collab" && (
        <>
          <Window id={id} x={102} y={92} w={196} h={140} />
          <circle cx="164" cy="170" r="22" style={MAIN} /><path d="M128 222 c0 -20 16 -30 36 -30 s36 10 36 30z" style={MAIN} />
          <circle cx="238" cy="170" r="22" style={DOT} /><path d="M202 222 c0 -20 16 -30 36 -30 s36 10 36 30z" style={DOT} />
          <rect x="52" y="48" width="104" height="52" rx="26" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M72 100 l-10 20 l30 -20" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" />
          <rect x="70" y="66" width="68" height="8" rx="4" fill={B(id)} /><rect x="70" y="82" width="44" height="8" rx="4" fill={DEEP} opacity="0.35" />
          <rect x="268" y="236" width="86" height="64" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="4" /><rect x="282" y="252" width="58" height="8" rx="4" fill={B(id)} /><rect x="282" y="270" width="40" height="8" rx="4" fill={DEEP} opacity="0.35" />
        </>
      )}
      {kind === "data" && (
        <>
          <Window id={id} x={96} y={80} w={208} h={170} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={122 + i * 32} y={224 - [40, 64, 52, 90, 74][i]} width="20" height={[40, 64, 52, 90, 74][i]} rx="8" fill={i % 2 ? A(id) : B(id)} />)}
          <path d="M120 150 L168 128 L212 144 L270 112" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
          <circle cx="270" cy="112" r="9" style={DOT} />
          <g><ellipse cx="68" cy="262" rx="30" ry="11" fill={B(id)} /><path d="M38 262 v26 a30 11 0 0 0 60 0 v-26" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /></g>
          <circle cx="346" cy="66" r="26" fill={B(id)} /><path d="M334 72 h24 M346 56 v4 M340 86 h12" {...stroke(5)} />
        </>
      )}
      {kind === "integration" && (
        <>
          <path d="M96 96 L200 170 L304 96 M96 250 L200 170 L304 250" stroke={DEEP} strokeWidth="6" strokeLinecap="round" opacity="0.4" fill="none" />
          <circle cx="200" cy="170" r="46" fill={B(id)} /><circle cx="200" cy="170" r="22" fill="#fff" /><circle cx="200" cy="170" r="9" style={DOT} />
          {[[84, 80], [316, 80], [84, 266], [316, 266]].map(([x, y], i) => (
            <g key={i}><rect x={x - 34} y={y - 28} width="68" height="56" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="4" /><rect x={x - 20} y={y - 12} width="40" height="8" rx="4" fill={i % 2 ? A(id) : B(id)} /><rect x={x - 20} y={y + 4} width="26" height="8" rx="4" fill={DEEP} opacity="0.35" /></g>
          ))}
        </>
      )}
      <Float id={id} x={26} y={28} w={kind === "hub" ? 76 : 88} text={f[0]} />
      <Float id={id} x={286} y={36} w={92} text={f[1]} />
      <Float id={id} x={kind === "cyber" || kind === "integration" ? 146 : 270} y={kind === "cyber" || kind === "integration" ? 294 : 292} w={92} text={f[2]} />
    </Icon>
  );
}
