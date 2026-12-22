import type { ReactElement } from "react";
import type { DeploySceneKey } from "@/lib/content/types";
import { DEEP, DOT, Ground, Halo, Icon, MAIN, Shine } from "./parts";

/**
 * Illustrations for the IT Infrastructure Deployment page. Same recipe as ProSetIcons / SectionIcons: filled rounded shapes on a halo,
 * --art-* colours with fallbacks, decorative only (aria-hidden by SectionArt). Icons are 160 x 130; the hero scene is 400 x 340.
 * No backing boxes: every shape sits straight on the page.
 */
type P = { id: string };
type C = (p: P) => ReactElement;
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;
const stroke = (w = 5) => ({ fill: "none", stroke: "#fff", strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/** a server unit: filled rounded bar with two LEDs and a slot */
const Unit = ({ id, x, y, w = 60, led = true }: { id: string; x: number; y: number; w?: number; led?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height="17" rx="8.500" fill={B(id)} />
    <rect x={x + 12} y={y + 6.500} width={w * 0.45} height="4" rx="2" fill="#fff" opacity="0.5" />
    {led && <circle cx={x + w - 11} cy={y + 8.500} r="3" style={DOT} />}
  </g>
);

/* ---------- six solutions ---------- */
const Network: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 36 L36 88 M80 36 L124 88 M36 88 H124" stroke={DEEP} strokeWidth="4" opacity="0.45" fill="none" strokeLinecap="round" />
    <circle cx="80" cy="34" r="18" fill={B(id)} /><circle cx="80" cy="34" r="6" fill="#fff" />
    <circle cx="36" cy="88" r="15" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx="36" cy="88" r="5" style={MAIN} />
    <circle cx="124" cy="88" r="15" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx="124" cy="88" r="5" style={DOT} />
  </Icon>
);
const Server: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="34" y="14" width="92" height="94" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <Unit id={id} x={46} y={26} w={68} /><Unit id={id} x={46} y={51} w={68} /><Unit id={id} x={46} y={76} w={68} />
    <circle cx="124" cy="98" r="15" style={DOT} /><path d="M117 98 l5 5 l9 -10" {...stroke(3.500)} />
  </Icon>
);
const Security: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 14 l36 14 v30 c0 24 -15 38 -36 48 c-21 -10 -36 -24 -36 -48 v-30z" fill={B(id)} />
    <path d="M80 14 l36 14 v30 c0 24 -15 38 -36 48z" fill="#04060f" opacity="0.12" />
    <rect x="64" y="52" width="32" height="26" rx="8" fill="#fff" /><path d="M70 52 v-6 a10 10 0 0 1 20 0 v6" fill="none" stroke="#fff" strokeWidth="5" />
    <circle cx="80" cy="64" r="4.500" style={DOT} />
  </Icon>
);
const Storage: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <ellipse cx="68" cy="34" rx="38" ry="14" fill={B(id)} />
    <path d="M30 34 v54 c0 8 17 14 38 14 s38 -6 38 -14 v-54 c0 8 -17 14 -38 14 s-38 -6 -38 -14z" fill={B(id)} />
    <path d="M30 60 c0 8 17 14 38 14 s38 -6 38 -14" fill="none" stroke="#fff" strokeWidth="3" opacity="0.5" />
    <Shine x={42} y={26} w={52} r={5} />
    <g transform="translate(92 64)"><circle cx="22" cy="22" r="22" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M22 34 v-17 m-8 8 l8 -8 l8 8" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
  </Icon>
);
const Cloud: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M44 92 a22 22 0 0 1 2 -44 a30 30 0 0 1 58 6 a19 19 0 0 1 4 38z" fill={B(id)} />
    <Shine x={44} y={52} w={44} r={5} />
    <rect x="62" y="68" width="36" height="22" rx="8" fill="#fff" /><circle cx="72" cy="79" r="3.500" style={MAIN} /><rect x="80" y="76" width="12" height="5" rx="2.500" style={DOT} />
    <path d="M80 100 v10" stroke={DEEP} strokeWidth="4" strokeLinecap="round" /><circle cx="80" cy="112" r="5" style={DOT} />
  </Icon>
);
const Comms: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="22" y="22" width="70" height="56" rx="20" fill={B(id)} /><path d="M38 78 l-6 20 l26 -20z" fill={B(id)} />
    <path d="M42 44 h30 M42 58 h20" {...stroke(5)} />
    <rect x="96" y="52" width="46" height="62" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    {[0, 1, 2].map((r) => [0, 1].map((c) => <circle key={`${r}${c}`} cx={110 + c * 18} cy={68 + r * 14} r="4" style={r === 0 && c === 1 ? DOT : MAIN} />))}
  </Icon>
);

/* ---------- approach ---------- */
const Assess: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="26" y="20" width="68" height="84" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    {[0, 1, 2].map((i) => <g key={i}><circle cx="44" cy={44 + i * 20} r="6" style={i === 0 ? DOT : MAIN} /><rect x="57" y={41 + i * 20} width="26" height="6" rx="3" fill={DEEP} opacity="0.45" /></g>)}
    <circle cx="106" cy="76" r="22" fill="none" stroke={B(id)} strokeWidth="9" /><path d="M122 92 l16 16" stroke={B(id)} strokeWidth="10" strokeLinecap="round" />
  </Icon>
);
const Architect: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="24" y="22" width="112" height="76" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <path d="M50 62 h26 M76 62 v-18 M76 62 v18 M76 44 h34 M76 80 h34" stroke={DEEP} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55" />
    <circle cx="48" cy="62" r="11" fill={B(id)} /><circle cx="112" cy="44" r="10" style={DOT} /><circle cx="112" cy="80" r="10" style={MAIN} />
  </Icon>
);
const Deploy: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="30" y="14" width="64" height="96" rx="18" fill={B(id)} />
    <Shine x={38} y={20} w={48} r={5} />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x="42" y={36 + i * 18} width="40" height="10" rx="5" fill="#fff" opacity="0.9" /><circle cx="74" cy={41 + i * 18} r="2.500" style={i % 2 ? MAIN : DOT} /></g>)}
    <path d="M94 76 h22" stroke={DEEP} strokeWidth="5" strokeLinecap="round" /><circle cx="128" cy="76" r="14" style={DOT} /><path d="M121 76 l5 5 l9 -10" {...stroke(3.500)} />
  </Icon>
);
const Support: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M44 70 a36 36 0 1 1 72 0" fill="none" stroke={B(id)} strokeWidth="12" strokeLinecap="round" />
    <rect x="30" y="64" width="20" height="34" rx="10" fill={B(id)} /><rect x="110" y="64" width="20" height="34" rx="10" fill={B(id)} />
    <path d="M120 96 v4 a14 14 0 0 1 -14 14 h-12" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" /><rect x="76" y="108" width="20" height="12" rx="6" style={DOT} />
  </Icon>
);

/* ---------- deliverables ---------- */
const Doc: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M42 16 h52 l26 26 v62 a8 8 0 0 1 -8 8 h-70 a8 8 0 0 1 -8 -8 v-80 a8 8 0 0 1 8 -8z" fill={W(id)} stroke={DEEP} strokeWidth="3.500" strokeLinejoin="round" />
    <path d="M94 16 v26 h26" fill={B(id)} />
    <rect x="48" y="58" width="52" height="7" rx="3.500" style={MAIN} /><rect x="48" y="74" width="38" height="7" rx="3.500" fill={DEEP} opacity="0.4" /><rect x="48" y="90" width="46" height="7" rx="3.500" fill={DEEP} opacity="0.4" />
  </Icon>
);
const Design: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="26" y="24" width="108" height="76" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <circle cx="80" cy="62" r="12" fill={B(id)} />
    {[[48, 44], [112, 44], [48, 82], [112, 82]].map(([x, y], i) => <g key={i}><path d={`M80 62 L${x} ${y}`} stroke={DEEP} strokeWidth="3.500" opacity="0.45" strokeLinecap="round" /><circle cx={x} cy={y} r="8" style={i % 2 ? DOT : MAIN} /></g>)}
  </Icon>
);
const Tested: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="28" y="20" width="104" height="70" rx="20" fill={B(id)} /><Shine x={38} y={26} w={84} r={5} />
    <circle cx="80" cy="55" r="22" fill="#fff" /><path d="M69 56 l8 8 l15 -17" fill="none" stroke="var(--art-main, #2f7bff)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="62" y="96" width="36" height="10" rx="5" fill={B(id)} /><rect x="48" y="106" width="64" height="8" rx="4" fill={DEEP} opacity="0.5" />
  </Icon>
);
const Schedule: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="28" y="26" width="104" height="84" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <path d="M28 52 h104 v-4 a22 22 0 0 0 -22 -22 h-60 a22 22 0 0 0 -22 22z" fill={B(id)} />
    <rect x="52" y="14" width="10" height="24" rx="5" fill={DEEP} /><rect x="98" y="14" width="10" height="24" rx="5" fill={DEEP} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={52 + (i % 3) * 28} cy={70 + Math.floor(i / 3) * 24} r="7" style={i === 4 ? DOT : MAIN} opacity={i === 4 ? 1 : 0.55} />)}
  </Icon>
);
const Care: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 108 C44 86 30 66 30 48 a24 24 0 0 1 50 -6 a24 24 0 0 1 50 6 c0 18 -14 38 -50 60z" fill={B(id)} />
    <path d="M52 62 h16 l8 -16 l12 30 l8 -14 h16" {...stroke(4.500)} />
  </Icon>
);

/* ---------- sectors ---------- */
const Government: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 12 l52 24 h-104z" fill={B(id)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={38 + i * 24} y="44" width="14" height="44" rx="7" fill={W(id)} stroke={DEEP} strokeWidth="3" />)}
    <rect x="24" y="92" width="112" height="16" rx="8" fill={B(id)} /><circle cx="80" cy="30" r="5" fill="#fff" />
  </Icon>
);
const Education: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 18 l58 26 l-58 26 l-58 -26z" fill={B(id)} />
    <path d="M46 62 v24 c0 10 15 18 34 18 s34 -8 34 -18 v-24 l-34 15z" fill={W(id)} stroke={DEEP} strokeWidth="3.500" strokeLinejoin="round" />
    <path d="M136 46 v36" stroke={DEEP} strokeWidth="4" strokeLinecap="round" /><circle cx="136" cy="88" r="7" style={DOT} />
  </Icon>
);
const Healthcare: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="28" y="18" width="104" height="92" rx="28" fill={B(id)} /><Shine x={40} y={26} w={80} r={5} />
    <rect x="68" y="38" width="24" height="52" rx="8" fill="#fff" /><rect x="54" y="52" width="52" height="24" rx="8" fill="#fff" />
    <circle cx="124" cy="100" r="12" style={DOT} />
  </Icon>
);
const Finance: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="24" y="30" width="112" height="76" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <rect x="38" y="76" width="16" height="22" rx="6" style={MAIN} /><rect x="62" y="62" width="16" height="36" rx="6" style={MAIN} /><rect x="86" y="48" width="16" height="50" rx="6" style={DOT} />
    <circle cx="120" cy="34" r="18" fill={B(id)} /><path d="M120 24 v20 m-6 -16 h9 a4 4 0 0 1 0 8 h-9" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" />
  </Icon>
);
const Hospitality: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="26" y="40" width="108" height="64" rx="22" fill={B(id)} />
    <rect x="38" y="52" width="84" height="22" rx="11" fill="#fff" opacity="0.92" /><rect x="26" y="84" width="108" height="20" rx="10" fill="#04060f" opacity="0.14" />
    <circle cx="52" cy="63" r="6" style={DOT} /><path d="M46 40 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
    <path d="M104 34 a22 22 0 0 1 28 0 M110 42 a14 14 0 0 1 16 0" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
  </Icon>
);
const Retail: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="22" y="52" width="68" height="56" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <path d="M22 52 l8 -26 h52 l8 26z" fill={B(id)} /><rect x="46" y="76" width="20" height="32" rx="8" style={DOT} />
    <rect x="96" y="30" width="44" height="78" rx="14" fill={B(id)} />
    <rect x="104" y="40" width="28" height="18" rx="6" fill="#fff" opacity="0.9" />
    {[0, 1, 2].map((i) => <circle key={i} cx={108 + i * 10} cy="74" r="3" fill="#fff" />)}
    {[0, 1, 2].map((i) => <circle key={i} cx={108 + i * 10} cy="88" r="3" fill="#fff" />)}
  </Icon>
);
const Manufacturing: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M24 108 v-48 l28 -16 v16 l28 -16 v16 l28 -16 v64z" fill={B(id)} />
    <rect x="102" y="18" width="18" height="46" rx="6" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />
    <circle cx="111" cy="10" r="6" style={DOT} opacity="0.7" />
    {[0, 1, 2].map((i) => <rect key={i} x={36 + i * 28} y="78" width="16" height="16" rx="5" fill="#fff" opacity="0.9" />)}
  </Icon>
);

/* ---------- why-blocks and why-OVEEQ ---------- */
const Reliability: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <circle cx="80" cy="60" r="40" fill={B(id)} /><circle cx="80" cy="60" r="28" fill="#fff" opacity="0.92" />
    <path d="M62 62 l12 12 l24 -26" fill="none" stroke="var(--art-main, #2f7bff)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="124" cy="26" r="9" style={DOT} />
  </Icon>
);
const Growth: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={28 + i * 28} y={86 - i * 20} width="20" height={22 + i * 20} rx="8" fill={i === 3 ? A(id) : B(id)} opacity={0.55 + i * 0.15} />)}
    <path d="M30 56 l30 -14 l24 8 l40 -26" fill="none" stroke={DEEP} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" /><path d="M112 20 h14 v14" fill="none" stroke={DEEP} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const RunningCost: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <circle cx="68" cy="60" r="38" fill={B(id)} /><circle cx="68" cy="60" r="26" fill="none" stroke="#fff" strokeWidth="4" opacity="0.6" />
    <path d="M68 44 v32 m-10 -26 h14 a8 8 0 0 1 0 16 h-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="94" y="68" width="42" height="40" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M106 96 l8 -10 l7 6 l8 -12" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const Shield: C = Security;
const Layers: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 18 l52 24 l-52 24 l-52 -24z" fill={B(id)} />
    <path d="M28 64 l52 24 l52 -24" fill="none" stroke={DEEP} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
    <path d="M28 84 l52 24 l52 -24" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const Team: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <circle cx="80" cy="40" r="18" fill={B(id)} /><path d="M44 106 a36 32 0 0 1 72 0z" fill={B(id)} />
    <circle cx="36" cy="54" r="12" style={DOT} /><path d="M14 104 a22 22 0 0 1 44 0z" style={DOT} opacity="0.85" />
    <circle cx="124" cy="54" r="12" style={MAIN} /><path d="M102 104 a22 22 0 0 1 44 0z" style={MAIN} opacity="0.85" />
  </Icon>
);
const Reuse: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="26" y="44" width="68" height="64" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><Unit id={id} x={36} y={56} w={48} /><Unit id={id} x={36} y={80} w={48} />
    <path d="M100 38 a30 30 0 0 1 36 14" fill="none" stroke={B(id)} strokeWidth="9" strokeLinecap="round" /><path d="M140 40 v16 h-16" fill="none" stroke={B(id)} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="116" cy="94" r="16" style={DOT} /><path d="M108 94 l6 6 l10 -12" {...stroke(4)} />
  </Icon>
);
const Vendor: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    {[[50, 44], [110, 44], [50, 90], [110, 90]].map(([x, y], i) => <g key={i}><path d={`M80 67 L${x} ${y}`} stroke={DEEP} strokeWidth="4" opacity="0.4" strokeLinecap="round" /><circle cx={x} cy={y} r="14" fill={i === 1 ? A(id) : W(id)} stroke={DEEP} strokeWidth="3.500" /></g>)}
    <circle cx="80" cy="67" r="20" fill={B(id)} /><circle cx="80" cy="67" r="7" fill="#fff" />
  </Icon>
);

/* ---------- the quick-answer scene ---------- */
const Quick: C = ({ id }) => (
  <Icon id={id}><Halo cx={80} cy={64} r={56} /><Ground />
    <rect x="28" y="20" width="104" height="26" rx="13" fill={B(id)} /><rect x="28" y="52" width="104" height="26" rx="13" fill={B(id)} opacity="0.88" /><rect x="28" y="84" width="104" height="26" rx="13" fill={B(id)} opacity="0.76" />
    {[0, 1, 2].map((i) => <g key={i}><rect x="44" y={29 + i * 32} width="44" height="8" rx="4" fill="#fff" opacity="0.55" /><circle cx="116" cy={33 + i * 32} r="5" style={DOT} /></g>)}
    <circle cx="136" cy="100" r="18" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M128 100 l6 6 l10 -12" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const DEPLOY_ICONS: Record<Exclude<DeploySceneKey, "hero">, C> = {
  quick: Quick, network: Network, server: Server, security: Security, storage: Storage, cloud: Cloud, comms: Comms,
  assess: Assess, architect: Architect, deploy: Deploy, support: Support,
  doc: Doc, design: Design, tested: Tested, handover: Doc, schedule: Schedule, care: Care,
  government: Government, education: Education, healthcare: Healthcare, finance: Finance, hospitality: Hospitality, retail: Retail, manufacturing: Manufacturing,
  reliability: Reliability, growth: Growth, "running-cost": RunningCost, shield: Shield, layers: Layers, team: Team, reuse: Reuse, vendor: Vendor,
};

/** Hero scene (400 x 340): racks, network links, a shield and a checklist as one connected environment. */
export const DeployHero: C = ({ id }) => (
  <Icon id={id}>
    <circle cx="200" cy="170" r="150" style={MAIN} opacity="0.14" />
    <circle cx="200" cy="170" r="104" style={MAIN} opacity="0.1" />
    <ellipse cx="200" cy="306" rx="150" ry="11" fill="#04060f" opacity="0.18" />
    {/* links */}
    <path d="M118 150 C150 110 170 100 200 96 M282 150 C250 110 230 100 200 96 M200 96 V70" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
    {/* rack */}
    <rect x="64" y="130" width="124" height="168" rx="30" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    {[0, 1, 2, 3, 4].map((i) => <Unit key={i} id={id} x={80} y={148 + i * 28} w={92} led={i !== 2} />)}
    {/* shield */}
    <path d="M260 120 l58 22 v48 c0 38 -24 60 -58 76 c-34 -16 -58 -38 -58 -76 v-48z" fill={B(id)} />
    <path d="M260 120 l58 22 v48 c0 38 -24 60 -58 76z" fill="#04060f" opacity="0.14" />
    <rect x="240" y="176" width="40" height="32" rx="10" fill="#fff" /><path d="M248 176 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="#fff" strokeWidth="6" />
    <circle cx="260" cy="192" r="5.500" style={DOT} />
    {/* network node on top */}
    <circle cx="200" cy="62" r="30" fill={B(id)} /><circle cx="200" cy="62" r="10" fill="#fff" />
    <path d="M178 40 a30 30 0 0 1 44 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    {/* checklist */}
    <rect x="284" y="236" width="86" height="76" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    {[0, 1, 2].map((i) => <g key={i}><circle cx="306" cy={256 + i * 22} r="7" style={DOT} /><path d={`M302 ${256 + i * 22} l3 3 l6 -7`} fill="none" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" /><rect x="320" y={253 + i * 22} width="36" height="6" rx="3" fill={DEEP} opacity="0.4" /></g>)}
    <circle cx="48" cy="96" r="12" style={DOT} opacity="0.9" /><circle cx="360" cy="86" r="9" style={MAIN} opacity="0.7" />
    <rect x="44" y="214" width="12" height="12" rx="6" fill={A(id)} opacity="0.6" />
    <Shine x={78} y={136} w={96} r={4} />
  </Icon>
);
