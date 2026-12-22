import { DEEP, DOT, Icon, MAIN } from "../art/parts";

const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;
const line = { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** An app window: rounded frame, a pill title bar with small icon buttons (no traffic-light dots) */
function Win({ id, x, y, w, h, title = 0.34 }: { id: string; x: number; y: number; w: number; h: number; title?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="22" fill={W(id)} stroke={DEEP} strokeWidth="3" />
      <rect x={x + 10} y={y + 9} width={w * title} height="16" rx="8" fill={B(id)} />
      <rect x={x + w - 52} y={y + 9} width="16" height="16" rx="8" fill={A(id)} />
      <rect x={x + w - 30} y={y + 9} width="16" height="16" rx="8" style={MAIN} opacity="0.7" />
    </g>
  );
}
const Bars = ({ id, x, y, h = [18, 30, 22, 40, 30], gap = 13, bw = 8 }: { id: string; x: number; y: number; h?: number[]; gap?: number; bw?: number }) => (
  <g>{h.map((v, i) => <rect key={i} x={x + i * gap} y={y - v} width={bw} height={v} rx={bw / 2} fill={i % 2 ? A(id) : B(id)} />)}</g>
);
const Donut = ({ id, cx, cy, r = 16 }: { id: string; cx: number; cy: number; r?: number }) => (
  <g><circle cx={cx} cy={cy} r={r} fill="none" stroke={DEEP} strokeWidth="7" opacity="0.18" /><circle cx={cx} cy={cy} r={r} fill="none" stroke={A(id)} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${r * 3.4} ${r * 7}`} transform={`rotate(-90 ${cx} ${cy})`} /></g>
);
const Toggle = ({ id, x, y, on = true }: { id: string; x: number; y: number; on?: boolean }) => (
  <g><rect x={x} y={y} width="28" height="14" rx="7" fill={on ? B(id) : DEEP} opacity={on ? 1 : 0.25} /><circle cx={on ? x + 21 : x + 7} cy={y + 7} r="5" fill="#fff" /></g>
);

export type DsScreenKind = "cloud" | "security" | "collab" | "analytics" | "integration";

/** The five solution screens (240 x 170): a cloud console, a security control panel, a meeting screen, an analytics dashboard and an integration map. */
export function DsScreen({ id, kind }: { id: string; kind: DsScreenKind }) {
  return (
    <Icon id={id}>
      <ellipse cx="120" cy="162" rx="92" ry="6" fill="#04060f" opacity="0.14" />
      <Win id={id} x={14} y={8} w={212} h={146} />
      {kind === "cloud" && (
        <>
          <rect x="28" y="40" width="40" height="104" rx="14" style={MAIN} opacity="0.14" />
          {[0, 1, 2].map((i) => <circle key={i} cx="48" cy={60 + i * 28} r="9" fill={i === 0 ? B(id) : W(id)} stroke={DEEP} strokeWidth="2.500" />)}
          <path d="M100 76 a16 16 0 0 1 4 -30 a22 22 0 0 1 42 5 a14 14 0 0 1 2 25z" fill={B(id)} />
          {[0, 1, 2].map((i) => <rect key={i} x={84 + i * 44} y="92" width="36" height="14" rx="7" fill={i === 1 ? A(id) : W(id)} stroke={DEEP} strokeWidth="2.500" />)}
          <Bars id={id} x={86} y={142} h={[16, 28, 20, 34, 24, 30]} gap={22} bw={12} />
        </>
      )}
      {kind === "security" && (
        <>
          <path d="M70 52 l28 10 v22 c0 18 -12 28 -28 36 c-16 -8 -28 -18 -28 -36 v-22z" fill={B(id)} />
          <path d="M58 88 l8 8 l14 -16" {...line} strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <g key={i}><rect x="118" y={46 + i * 30} width="92" height="24" rx="12" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><rect x="128" y={54 + i * 30} width="30" height="8" rx="4" fill={DEEP} opacity="0.35" /><Toggle id={id} x={172} y={51 + i * 30} on={i !== 2} /></g>
          ))}
          <rect x="42" y="128" width="56" height="16" rx="8" fill={A(id)} />
        </>
      )}
      {kind === "collab" && (
        <>
          {[[30, 40], [100, 40], [30, 90]].map(([x, y], i) => (
            <g key={i}><rect x={x} y={y} width="62" height="42" rx="14" fill={i === 0 ? B(id) : W(id)} stroke={DEEP} strokeWidth="2.500" /><circle cx={x + 31} cy={y + 17} r="8" fill={i === 0 ? "#fff" : A(id)} /><path d={`M${x + 17} ${y + 38} c0 -9 6 -12 14 -12 s14 3 14 12z`} fill={i === 0 ? "#fff" : B(id)} /></g>
          ))}
          <rect x="100" y="90" width="108" height="46" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><rect x="112" y="102" width="62" height="8" rx="4" fill={B(id)} /><rect x="112" y="118" width="44" height="8" rx="4" fill={DEEP} opacity="0.35" />
          <rect x="172" y="44" width="40" height="34" rx="12" style={DOT} />
        </>
      )}
      {kind === "analytics" && (
        <>
          <rect x="28" y="40" width="64" height="48" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><Donut id={id} cx={60} cy={64} r={15} />
          <rect x="100" y="40" width="112" height="48" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><path d="M110 78 L134 62 L156 70 L190 50" fill="none" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" /><circle cx="190" cy="50" r="5" style={DOT} />
          <rect x="28" y="96" width="184" height="50" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><Bars id={id} x={44} y={138} h={[16, 26, 20, 32, 24, 36, 28, 22]} gap={22} bw={12} />
        </>
      )}
      {kind === "integration" && (
        <>
          <path d="M120 82 L60 52 M120 82 L180 52 M120 82 L60 122 M120 82 L180 122" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" opacity="0.4" />
          <circle cx="120" cy="82" r="22" fill={B(id)} /><circle cx="120" cy="82" r="9" fill="#fff" />
          {[[56, 50], [184, 50], [56, 122], [184, 122]].map(([x, y], i) => <g key={i}><rect x={x - 22} y={y - 15} width="44" height="30" rx="12" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><rect x={x - 12} y={y - 3} width="24" height="6" rx="3" fill={i % 2 ? A(id) : B(id)} /></g>)}
        </>
      )}
    </Icon>
  );
}

const Float = ({ id, x, y, w, text, d }: { id: string; x: number; y: number; w: number; text: string; d: number }) => (
  <g className="ds-float" style={{ animationDelay: `${d}s` }}>
    <rect x={x} y={y} width={w} height="32" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" />
    <circle cx={x + 17} cy={y + 16} r="8" fill={B(id)} />
    <text x={x + 32} y={y + 21} fontSize="13" fontWeight="800" fill={DEEP}>{text}</text>
  </g>
);

/**
 * Category hero (440 x 360): one large app window (pill title bar, sidebar of five icon buttons, dashboard tiles, a chat card and a shield card),
 * three metric chips for the counts on the page, and five floating label cards.
 */
export function DsHero({ id, floats, metrics }: { id: string; floats: [string, string, string, string, string]; metrics: { value: string; label: string }[] }) {
  return (
    <Icon id={id}>
      <circle cx="230" cy="190" r="165" style={MAIN} opacity="0.1" />
      <ellipse cx="226" cy="338" rx="160" ry="10" fill="#04060f" opacity="0.2" />
      <Win id={id} x={46} y={46} w={350} h={258} title={0.3} />
      {/* sidebar of five icon buttons */}
      <rect x="58" y="82" width="38" height="208" rx="19" style={MAIN} opacity="0.13" />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx="77" cy={104 + i * 40} r="12" fill={i === 0 ? B(id) : W(id)} stroke={DEEP} strokeWidth="2.500" />)}
      {/* metric chips */}
      {metrics.slice(0, 3).map((m, i) => (
        <g key={i}><rect x={108 + i * 94} y="82" width="86" height="30" rx="15" fill={B(id)} /><text x={108 + i * 94 + 14} y="102" fontSize="14" fontWeight="900" fill="#fff">{m.value}</text><text x={108 + i * 94 + 14 + (m.value.length * 9 + 4)} y="102" fontSize="10" fontWeight="700" fill="#fff" opacity="0.85">{m.label.slice(0, 8)}</text></g>
      ))}
      {/* tiles */}
      <rect x="108" y="124" width="110" height="82" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><Bars id={id} x={124} y={192} h={[20, 36, 26, 46, 34, 40]} gap={15} bw={9} />
      <rect x="228" y="124" width="156" height="82" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><path d="M240 188 L270 164 L300 174 L330 148 L370 158" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" /><circle cx="370" cy="158" r="5.500" style={DOT} /><Donut id={id} cx={256} cy={146} r={0} />
      <rect x="108" y="216" width="110" height="76" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><Donut id={id} cx={146} cy={254} r={18} /><rect x="176" y="240" width="32" height="8" rx="4" fill={DEEP} opacity="0.35" /><rect x="176" y="256" width="24" height="8" rx="4" fill={B(id)} />
      <rect x="228" y="216" width="84" height="76" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="2.500" /><rect x="240" y="230" width="48" height="8" rx="4" fill={B(id)} /><rect x="240" y="246" width="60" height="8" rx="4" fill={DEEP} opacity="0.3" /><rect x="240" y="262" width="36" height="8" rx="4" fill={A(id)} />
      <rect x="322" y="216" width="62" height="76" rx="16" fill={B(id)} /><path d="M353 232 l20 8 v16 c0 14 -8 22 -20 28 c-12 -6 -20 -14 -20 -28 v-16z" fill="#fff" opacity="0.95" /><path d="M344 254 l7 7 l12 -14" fill="none" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      {/* floating labels */}
      <Float id={id} x={4} y={20} w={84} text={floats[0]} d={0} />
      <Float id={id} x={322} y={14} w={108} text={floats[1]} d={0.6} />
      <Float id={id} x={348} y={170} w={84} text={floats[2]} d={1.2} />
      <Float id={id} x={2} y={312} w={92} text={floats[3]} d={1.8} />
      <Float id={id} x={296} y={314} w={134} text={floats[4]} d={2.4} />
    </Icon>
  );
}
