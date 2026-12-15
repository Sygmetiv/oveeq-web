import type { ReactElement } from "react";
import { HW_HERO_SCENES } from "./HwSetIcons";
import { DEEP, DOT, Icon, MAIN } from "./parts";

/**
 * The three hero illustrations (400 x 340): filled, rounded, a soft halo and a ground shadow, in the pillar's colours.
 * Hardware: a rack and a switch with a shield badge. Professional: a roadmap with milestones, two people and a shield.
 * Digital: a dashboard window over a cloud with floating chips. All decorative.
 */
type P = { id: string };
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Backdrop = () => (
  <>
    <circle cx="200" cy="168" r="150" style={MAIN} opacity="0.1" />
    <circle cx="200" cy="168" r="106" style={MAIN} opacity="0.1" />
  </>
);
const Floor = ({ rx = 150 }: { rx?: number }) => <ellipse cx="200" cy="304" rx={rx} ry="12" fill="#04060f" opacity="0.12" />;

export const HwScene = ({ id }: P) => (
  <Icon id={id}>
    <Backdrop />
    {/* rack */}
    <rect x="86" y="40" width="124" height="256" rx="22" fill={B(id)} />
    <rect x="94" y="48" width="108" height="240" rx="16" fill="#04060f" opacity="0.16" />
    {range(5).map((i) => (
      <g key={i}>
        <rect x="102" y={58 + i * 46} width="92" height="38" rx="12" fill={W(id)} />
        <circle cx="116" cy={77 + i * 46} r="4" style={i % 2 ? MAIN : DOT} />
        <rect x="130" y={70 + i * 46} width="50" height="6" rx="3" fill={DEEP} opacity="0.3" />
        <rect x="130" y={82 + i * 46} width="34" height="6" rx="3" fill={DEEP} opacity="0.18" />
      </g>
    ))}
    {/* second, shorter rack */}
    <rect x="228" y="110" width="104" height="186" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    {range(4).map((i) => (
      <g key={i}>
        <rect x="240" y={124 + i * 40} width="80" height="30" rx="10" fill={B(id)} />
        <circle cx="253" cy={139 + i * 40} r="3.4" fill="#fff" opacity="0.9" />
        <rect x="266" y={135 + i * 40} width="40" height="6" rx="3" fill="#fff" opacity="0.55" />
      </g>
    ))}
    {/* switch */}
    <rect x="150" y="248" width="170" height="40" rx="16" fill={A(id)} />
    {range(8).map((i) => <rect key={i} x={166 + i * 18} y="262" width="11" height="14" rx="3" fill="#fff" opacity="0.88" />)}
    {/* shield badge */}
    <g transform="translate(284 34)">
      <circle cx="40" cy="40" r="46" fill="#fff" opacity="0.9" />
      <path d="M40 8 L68 19 V42 C68 58 56 68 40 76 C24 68 12 58 12 42 V19 Z" fill={B(id)} />
      <path d="M27 42 l10 10 l19 -21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* cables and dots */}
    <path d="M210 150 C240 150 232 110 262 96" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    <circle cx="60" cy="96" r="12" style={DOT} opacity="0.9" /><circle cx="352" cy="226" r="9" style={MAIN} opacity="0.7" /><circle cx="48" cy="236" r="7" style={MAIN} opacity="0.5" />
    <Floor />
  </Icon>
);

export const ProScene = ({ id }: P) => (
  <Icon id={id}>
    <Backdrop />
    {/* roadmap */}
    <path d="M40 262 C120 262 120 196 200 196 C280 196 270 120 350 112" fill="none" stroke={W(id)} strokeWidth="34" strokeLinecap="round" />
    <path d="M40 262 C120 262 120 196 200 196 C280 196 270 120 350 112" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 14" opacity="0.5" />
    {[[78, 258], [200, 196], [330, 114]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="22" fill={i === 2 ? A(id) : B(id)} />
        <circle cx={x} cy={y} r="9" fill="#fff" />
      </g>
    ))}
    <g transform="translate(318 50)"><path d="M0 62 V0" stroke={DEEP} strokeWidth="5" strokeLinecap="round" /><path d="M2 2 h40 l-10 14 l10 14 h-40 z" fill={A(id)} /></g>
    {/* clipboard card */}
    <g transform="translate(46 54)">
      <rect width="112" height="136" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="4" />
      <rect x="32" y="-10" width="48" height="22" rx="11" fill={B(id)} />
      {range(3).map((i) => <g key={i}><circle cx="26" cy={50 + i * 28} r="8" style={i === 2 ? DOT : MAIN} /><rect x="44" y={46 + i * 28} width={i === 1 ? 42 : 52} height="8" rx="4" fill={DEEP} opacity="0.25" /></g>)}
    </g>
    {/* shield */}
    <g transform="translate(188 38)">
      <path d="M44 0 L84 14 V48 C84 72 66 88 44 98 C22 88 4 72 4 48 V14 Z" fill={B(id)} />
      <path d="M44 0 L84 14 V48 C84 72 66 88 44 98 Z" fill="#04060f" opacity="0.12" />
      <path d="M26 48 l13 13 l25 -28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* two people */}
    <g transform="translate(206 218)">
      <circle cx="26" cy="22" r="16" fill={B(id)} /><path d="M-6 84 a32 30 0 0 1 64 0 z" fill={B(id)} />
      <circle cx="84" cy="26" r="14" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M54 84 a30 28 0 0 1 60 0 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" />
    </g>
    <Floor rx={160} />
  </Icon>
);

export const DgScene = ({ id }: P) => (
  <Icon id={id}>
    <Backdrop />
    <path d="M92 214 C58 214 48 168 84 154 C84 112 140 94 168 128 C192 96 252 110 250 156 C292 156 300 214 256 214 Z" fill={B(id)} opacity="0.55" />
    {/* dashboard window */}
    <g transform="translate(96 66)">
      <rect width="212" height="176" rx="26" fill={W(id)} />
      <path d="M0 26 a26 26 0 0 1 26 -26 h160 a26 26 0 0 1 26 26 v18 H0 z" fill={B(id)} />
      {[22, 38, 54].map((x) => <circle key={x} cx={x} cy="24" r="5" fill="#fff" opacity="0.85" />)}
      <rect x="20" y="64" width="84" height="92" rx="16" fill="#fff" opacity="0.9" />
      {[[34, 30], [54, 52], [74, 40]].map(([x, h], i) => <rect key={i} x={x} y={142 - h} width="14" height={h} rx="5" fill={i === 1 ? A(id) : B(id)} />)}
      <circle cx="152" cy="108" r="34" fill="none" stroke={DEEP} strokeOpacity="0.14" strokeWidth="14" />
      <path d="M152 74 a34 34 0 0 1 32 46" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="14" strokeLinecap="round" />
      <path d="M184 120 a34 34 0 0 1 -60 14" fill="none" stroke="var(--art-main, #2f7bff)" strokeWidth="14" strokeLinecap="round" />
      <rect x="120" y="150" width="64" height="8" rx="4" fill={DEEP} opacity="0.22" />
    </g>
    {/* floating chips */}
    <g transform="translate(40 92)"><rect width="84" height="42" rx="21" fill="#fff" opacity="0.95" /><circle cx="22" cy="21" r="9" style={DOT} /><rect x="38" y="15" width="34" height="12" rx="6" fill={DEEP} opacity="0.25" /></g>
    <g transform="translate(286 190)"><rect width="84" height="42" rx="21" fill="#fff" opacity="0.95" /><circle cx="22" cy="21" r="9" style={MAIN} /><rect x="38" y="15" width="34" height="12" rx="6" fill={DEEP} opacity="0.25" /></g>
    <g transform="translate(300 60)"><circle cx="24" cy="24" r="24" fill={A(id)} /><path d="M14 24 h20 M24 14 v20" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
    <Floor rx={140} />
  </Icon>
);


/** Servers & Storage: a rack, a storage array with drive bays and a cloud-backup tile */
export const ServersStorageScene = ({ id }: P) => (
  <Icon id={id}>
    <Backdrop />
    {/* rack */}
    <rect x="54" y="52" width="118" height="244" rx="22" fill={B(id)} />
    <rect x="62" y="60" width="102" height="228" rx="16" fill="#04060f" opacity="0.16" />
    {range(5).map((i) => (
      <g key={i}>
        <rect x="70" y={68 + i * 44} width="86" height="36" rx="12" fill={W(id)} />
        <circle cx="84" cy={86 + i * 44} r="4" style={i % 2 ? MAIN : DOT} />
        <rect x="98" y={80 + i * 44} width="46" height="6" rx="3" fill={DEEP} opacity="0.3" />
        <rect x="98" y={92 + i * 44} width="30" height="6" rx="3" fill={DEEP} opacity="0.18" />
      </g>
    ))}
    {/* storage array */}
    <rect x="196" y="176" width="170" height="120" rx="24" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    {range(4).map((i) => (
      <g key={i}>
        <rect x={210 + i * 38} y="192" width="30" height="62" rx="10" fill={B(id)} />
        <rect x={216 + i * 38} y="198" width="18" height="6" rx="3" fill="#fff" opacity="0.7" />
        <circle cx={225 + i * 38} cy="242" r="3.4" style={i === 3 ? DOT : { fill: "#fff", opacity: 0.85 }} />
      </g>
    ))}
    <rect x="210" y="266" width="86" height="10" rx="5" fill={DEEP} opacity="0.22" />
    <circle cx="344" cy="271" r="6" style={DOT} />
    {/* cloud backup tile */}
    <g transform="translate(236 40)">
      <rect width="130" height="104" rx="30" fill="#fff" opacity="0.95" />
      <path d="M34 74 C18 74 14 54 30 48 C30 30 54 24 64 38 C74 24 98 32 96 50 C112 50 114 74 96 74 Z" fill={A(id)} />
      <path d="M65 66 V46 M55 55 l10 -10 l10 10" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M172 130 C196 130 204 112 226 100" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    <path d="M281 150 V172" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    <circle cx="372" cy="150" r="10" style={MAIN} opacity="0.55" /><circle cx="30" cy="110" r="9" style={DOT} opacity="0.9" />
    <Floor />
  </Icon>
);

/** Networking: a switch stack, an access point with signal arcs, a firewall shield and a cable link */
export const NetworkingScene = ({ id }: P) => (
  <Icon id={id}>
    <Backdrop />
    {/* access point and signal */}
    <path d="M118 96 a74 64 0 0 1 124 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="9" strokeLinecap="round" opacity="0.3" />
    <path d="M134 98 a54 46 0 0 1 92 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="9" strokeLinecap="round" opacity="0.6" />
    <path d="M150 100 a34 30 0 0 1 60 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="9" strokeLinecap="round" />
    <path d="M142 150 a38 34 0 0 1 76 0 z" fill={B(id)} />
    <rect x="132" y="148" width="96" height="20" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx="180" cy="158" r="4" style={DOT} />
    <path d="M180 170 V196" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    {/* switch stack */}
    <rect x="40" y="196" width="214" height="52" rx="18" fill={B(id)} />
    <rect x="40" y="250" width="214" height="52" rx="18" fill={B(id)} opacity="0.86" />
    {range(8).map((i) => <rect key={i} x={54 + i * 24} y="210" width="16" height="24" rx="6" fill={W(id)} />)}
    {range(8).map((i) => <rect key={i} x={54 + i * 24} y="264" width="16" height="24" rx="6" fill={W(id)} />)}
    <circle cx="238" cy="206" r="3.400" style={DOT} /><circle cx="238" cy="260" r="3.400" style={DOT} />
    {/* firewall shield on a brick wall */}
    <rect x="284" y="196" width="92" height="106" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <path d="M284 232 H376 M284 266 H376 M318 196 V232 M348 232 V266 M318 266 V302" stroke={DEEP} strokeWidth="3" opacity="0.25" />
    <path d="M330 60 l48 17 v40 c0 32 -20 48 -48 62 c-28 -14 -48 -30 -48 -62 V77 z" fill={B(id)} />
    <path d="M310 112 l15 15 l28 -32" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M254 224 C272 224 270 236 284 236" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5" strokeLinecap="round" />
    <circle cx="372" cy="170" r="9" style={DOT} opacity="0.9" /><circle cx="26" cy="150" r="9" style={MAIN} opacity="0.55" />
    <Floor />
  </Icon>
);

export const HERO_SCENES: Record<string, (p: P) => ReactElement> = {
  "rack-elevation": HwScene,
  "compass-roadmap": ProScene,
  "node-network": DgScene,
  "scene-servers-storage": ServersStorageScene,
  "scene-networking": NetworkingScene,
  ...HW_HERO_SCENES,
};
