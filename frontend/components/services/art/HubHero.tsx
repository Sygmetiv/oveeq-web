import { DEEP, DOT, Icon, MAIN } from "./parts";

const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;

/** A floating label pill (rounded, filled, white text) used on the hub hero. */
const Float = ({ id, x, y, w, text }: { id: string; x: number; y: number; w: number; text: string }) => (
  <g>
    <rect x={x} y={y} width={w} height="34" rx="17" fill={B(id)} />
    <rect x={x} y={y} width={w} height="34" rx="17" fill="#fff" opacity="0.08" />
    <text x={x + w / 2} y={y + 22.500} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" letterSpacing="0.02em">{text}</text>
  </g>
);

/**
 * Hero scene (400 x 340) of the Professional Services category page: a roadmap with three stops, a checklist, a shield and a small team,
 * with the labels Deploy / Secure / Run floating over it. Filled rounded shapes, --art-* colours, no backing box.
 */
export function ProHubHero({ id, floats }: { id: string; floats: [string, string, string] }) {
  return (
    <Icon id={id}>
      <circle cx="200" cy="172" r="150" style={MAIN} opacity="0.14" />
      <circle cx="200" cy="172" r="102" style={MAIN} opacity="0.1" />
      <ellipse cx="200" cy="312" rx="150" ry="11" fill="#04060f" opacity="0.18" />
      {/* roadmap */}
      <path d="M52 262 C110 262 120 196 188 196 C262 196 250 128 332 124" fill="none" stroke={DEEP} strokeWidth="16" strokeLinecap="round" opacity="0.32" />
      <path d="M52 262 C110 262 120 196 188 196 C262 196 250 128 332 124" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" opacity="0.7" />
      {/* stops */}
      <circle cx="70" cy="262" r="20" fill={B(id)} /><circle cx="70" cy="262" r="7" fill="#fff" />
      <circle cx="188" cy="196" r="20" fill={B(id)} /><circle cx="188" cy="196" r="7" fill="#fff" />
      <circle cx="326" cy="124" r="24" fill={A(id)} /><circle cx="326" cy="124" r="8" fill="#fff" />
      {/* shield */}
      <path d="M118 62 l50 19 v40 c0 32 -20 52 -50 66 c-30 -14 -50 -34 -50 -66 v-40z" fill={B(id)} />
      <path d="M118 62 l50 19 v40 c0 32 -20 52 -50 66z" fill="#04060f" opacity="0.14" />
      <path d="M96 122 l16 16 l28 -32" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      {/* checklist */}
      <rect x="244" y="190" width="104" height="92" rx="26" fill={W(id)} stroke={DEEP} strokeWidth="4" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="268" cy={214 + i * 26} r="8" style={DOT} />
          <path d={`M263.500 ${214 + i * 26} l3 3 l6 -7`} fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="284" y={211 + i * 26} width="46" height="6.500" rx="3.250" fill={DEEP} opacity="0.4" />
        </g>
      ))}
      {/* team */}
      <g>
        <circle cx="150" cy="284" r="13" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M132 316 c0 -14 8 -20 18 -20 s18 6 18 20z" fill={B(id)} />
        <circle cx="190" cy="278" r="15" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M170 316 c0 -16 9 -22 20 -22 s20 6 20 22z" fill={A(id)} />
      </g>
      {/* floating labels */}
      <Float id={id} x={36} y={30} w={86} text={floats[0]} />
      <Float id={id} x={230} y={44} w={82} text={floats[1]} />
      <Float id={id} x={290} y={72} w={68} text={floats[2]} />
      <circle cx="372" cy="196" r="9" style={DOT} opacity="0.9" /><circle cx="30" cy="170" r="10" style={MAIN} opacity="0.7" />
    </Icon>
  );
}
