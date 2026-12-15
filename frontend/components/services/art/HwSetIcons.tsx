import type { ReactElement, ReactNode } from "react";
import { DEEP, DOT, Ground, Halo, Icon, MAIN, Shine } from "./parts";

/**
 * Illustration sets for the Security Appliances, Communication Systems, Workstations and Power & Data Centre pages.
 * Same recipe as SectionIcons / HeroScenes / OverviewScene: filled rounded shapes on a halo, --art-* colours with fallbacks, decorative only.
 * Sizes: challenge 48 x 48, capability and supply 160 x 130, hero and overview scenes 400 x 340.
 */
type P = { id: string };
type C = (p: P) => ReactElement;
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const AS = { stroke: "var(--art-accent, #22b8e6)" };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ---------- challenge icons (48 x 48) ---------- */
const Badge = ({ g }: { g: "!" | "?" | "+" | "clock" }) => (
  <>
    <circle cx="37" cy="36" r="9" style={DOT} />
    {g === "!" && <path d="M37 31.500 v5 M37 40 v.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />}
    {g === "?" && <path d="M33.500 34 a3.600 3.600 0 1 1 5 3.300 c-1 .5 -1.500 1 -1.500 2 M37 42 v.4" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />}
    {g === "+" && <path d="M37 31.500 v9 M32.500 36 h9" stroke="#fff" strokeWidth="3" strokeLinecap="round" />}
    {g === "clock" && <path d="M37 31.500 v5 l3 2" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />}
  </>
);
const ChRemote: C = ({ id }) => (<Icon id={id}><rect x="8" y="9" width="28" height="19" rx="6" fill={B(id)} /><rect x="4" y="30" width="36" height="6" rx="3" fill={B(id)} opacity="0.8" /><path d="M16 19 h12" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity="0.8" /><Badge g="!" /></Icon>);
const ChCall: C = ({ id }) => (<Icon id={id}><rect x="5" y="7" width="32" height="25" rx="10" fill={B(id)} /><path d="M10 32 l-2 8 l9 -6" fill={B(id)} /><path d="M13 20 v-2 M19 23 v-8 M25 21 v-4 M31 19 v0" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><Badge g="!" /></Icon>);
const ChRoom: C = ({ id }) => (<Icon id={id}><rect x="5" y="7" width="34" height="22" rx="7" fill={B(id)} /><path d="M22 29 v6 M13 37 h18" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" /><circle cx="22" cy="18" r="3" fill="#fff" /><Badge g="?" /></Icon>);
const ChTools: C = ({ id }) => (<Icon id={id}><rect x="4" y="8" width="22" height="18" rx="6" fill={B(id)} /><rect x="14" y="18" width="22" height="18" rx="6" fill={B(id)} opacity="0.55" /><path d="M10 17 h10" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" /><Badge g="?" /></Icon>);
const ChBranch: C = ({ id }) => (<Icon id={id}><rect x="4" y="12" width="14" height="24" rx="5" fill={B(id)} /><rect x="24" y="20" width="12" height="16" rx="5" fill={B(id)} opacity="0.6" /><path d="M18 24 H24" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 5" /><Badge g="!" /></Icon>);
const ChOnboard: C = ({ id }) => (<Icon id={id}><circle cx="20" cy="14" r="8" fill={B(id)} /><path d="M5 39 c0 -10 7 -14 15 -14 s15 4 15 14 z" fill={B(id)} opacity="0.85" /><Badge g="clock" /></Icon>);
const ChFleet: C = ({ id }) => (<Icon id={id}><rect x="6" y="6" width="26" height="9" rx="4" fill={B(id)} /><rect x="6" y="18" width="26" height="9" rx="4" fill={B(id)} opacity="0.8" /><rect x="6" y="30" width="20" height="9" rx="4" fill={B(id)} opacity="0.6" /><Badge g="?" /></Icon>);
const ChMismatch: C = ({ id }) => (<Icon id={id}><rect x="5" y="8" width="24" height="24" rx="7" fill={B(id)} /><circle cx="26" cy="22" r="11" fill="none" stroke={DEEP} strokeWidth="3.500" opacity="0.5" /><Badge g="!" /></Icon>);
const ChLost: C = ({ id }) => (<Icon id={id}><path d="M20 4 c8 0 13 6 13 13 c0 9 -13 22 -13 22 S7 26 7 17 C7 10 12 4 20 4z" fill={B(id)} /><circle cx="20" cy="17" r="5" fill="#fff" /><Badge g="?" /></Icon>);
const ChPower: C = ({ id }) => (<Icon id={id}><rect x="7" y="9" width="26" height="30" rx="8" fill={B(id)} /><rect x="15" y="4" width="10" height="6" rx="3" fill={B(id)} opacity="0.7" /><path d="M22 15 l-6 10 h6 l-2 9 l8 -12 h-6 z" fill="#fff" /><Badge g="!" /></Icon>);
const ChHeat: C = ({ id }) => (<Icon id={id}><rect x="14" y="4" width="12" height="28" rx="6" fill={B(id)} /><circle cx="20" cy="33" r="9" fill={B(id)} /><rect x="18" y="12" width="4" height="20" rx="2" fill="#fff" opacity="0.85" /><Badge g="!" /></Icon>);
const ChTangle: C = ({ id }) => (<Icon id={id}><path d="M6 14 C16 4 22 24 12 26 C4 28 10 40 24 32 C34 26 28 12 18 20" fill="none" stroke={B(id)} strokeWidth="6" strokeLinecap="round" /><Badge g="?" /></Icon>);
export const HW_CHALLENGE_ICONS = { remote: ChRemote, call: ChCall, room: ChRoom, tools: ChTools, branch: ChBranch, onboard: ChOnboard, fleet: ChFleet, mismatch: ChMismatch, lost: ChLost, power: ChPower, heat: ChHeat, tangle: ChTangle };

/* ---------- capability icons (160 x 130) ---------- */
const Cap = ({ id, children, badge }: { id: string; children: ReactNode; badge: ReactNode }) => (
  <Icon id={id}>
    <Halo />
    {children}
    <circle cx="132" cy="26" r="14" style={DOT} />
    {badge}
    <Ground cy={120} rx={52} />
  </Icon>
);
const bw = { fill: "none", stroke: "#fff", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const CpAssess: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 l5 5 l9 -10" {...bw} />}><rect x="38" y="14" width="64" height="88" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M52 36 h36 M52 50 h36 M52 64 h20" stroke={DEEP} strokeWidth="4" strokeLinecap="round" opacity="0.4" /><circle cx="98" cy="82" r="20" fill={B(id)} opacity="0.9" /><circle cx="98" cy="82" r="11" fill="#fff" /><path d="M112 98 l14 14" stroke={DEEP} strokeWidth="7" strokeLinecap="round" /></Cap>);
const CpSizing: C = ({ id }) => (<Cap id={id} badge={<path d="M132 33 V19 M125 26 l7 -7 l7 7" {...bw} />}><rect x="30" y="72" width="26" height="36" rx="9" fill={B(id)} opacity="0.7" /><rect x="64" y="52" width="26" height="56" rx="9" fill={B(id)} opacity="0.85" /><rect x="98" y="30" width="26" height="78" rx="9" fill={B(id)} /><path d="M26 118 H128" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" /></Cap>);
const CpPolicy: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 l5 5 l9 -10" {...bw} />}>{[32, 62, 92].map((y, i) => (<g key={y}><rect x="28" y={y} width="92" height="12" rx="6" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx={[90, 52, 74][i]} cy={y + 6} r="11" fill={B(id)} /></g>))}</Cap>);
const CpMigrate: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 h14 m-6 -6 l6 6 l-6 6" {...bw} />}><rect x="14" y="40" width="44" height="58" rx="13" fill={B(id)} opacity="0.45" /><rect x="86" y="40" width="44" height="58" rx="13" fill={B(id)} />{[52, 66, 80].map((y) => <rect key={y} x="94" y={y} width="28" height="6" rx="3" fill="#fff" opacity="0.85" />)}<path d="M62 70 H82 m-7 -7 l7 7 l-7 7" fill="none" style={AS} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></Cap>);
const CpPlatform: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 l5 5 l9 -10" {...bw} />}><rect x="30" y="74" width="92" height="28" rx="13" fill={B(id)} opacity="0.6" /><rect x="24" y="48" width="92" height="28" rx="13" fill={B(id)} opacity="0.8" /><rect x="18" y="22" width="92" height="28" rx="13" fill={B(id)} /><circle cx="36" cy="36" r="5" fill="#fff" /></Cap>);
const CpInstall: C = ({ id }) => (<Cap id={id} badge={<path d="M122 32 l10 -12 M122 20 l10 12" {...bw} />}><rect x="36" y="16" width="76" height="92" rx="16" fill={B(id)} />{[28, 52, 76].map((y) => <rect key={y} x="46" y={y} width="56" height="16" rx="6" fill="#fff" opacity="0.88" />)}<path d="M112 88 C132 88 128 108 112 108" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" /></Cap>);
const CpIntegrate: C = ({ id }) => (<Cap id={id} badge={<path d="M124 26 h5 M135 26 h-2" {...bw} />}><rect x="22" y="38" width="58" height="46" rx="20" fill="none" stroke={B(id)} strokeWidth="11" /><rect x="62" y="52" width="58" height="46" rx="20" fill="none" stroke={DEEP} strokeWidth="11" opacity="0.7" /></Cap>);
const CpSelect: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 l5 5 l9 -10" {...bw} />}><rect x="14" y="58" width="36" height="44" rx="11" fill={B(id)} opacity="0.55" /><rect x="108" y="58" width="36" height="44" rx="11" fill={B(id)} opacity="0.55" /><rect x="48" y="30" width="62" height="72" rx="14" fill={B(id)} /><Shine x={54} y={34} w={50} r={4} /><rect x="58" y="48" width="42" height="26" rx="7" fill="#fff" opacity="0.9" /></Cap>);
const CpImaging: C = ({ id }) => (<Cap id={id} badge={<path d="M132 19 V33 M125 26 l7 7 l7 -7" {...bw} />}><rect x="28" y="26" width="86" height="58" rx="14" fill={B(id)} /><rect x="36" y="34" width="70" height="42" rx="8" fill="#fff" opacity="0.9" /><rect x="16" y="88" width="110" height="14" rx="7" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M54 55 h34" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.4" /></Cap>);
const CpDeploy: C = ({ id }) => (<Cap id={id} badge={<path d="M125 33 l14 -14 m0 8 v-8 h-8" {...bw} />}><rect x="30" y="38" width="84" height="68" rx="15" fill={B(id)} /><rect x="64" y="38" width="16" height="68" fill="#fff" opacity="0.8" /><path d="M30 60 H114" stroke="#fff" strokeOpacity="0.3" strokeWidth="3" /></Cap>);
const CpRefresh: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 a8 8 0 1 1 3 6 M136 36 v-5 h-5" {...bw} />}><path d="M112 40 a38 38 0 0 0 -62 6" fill="none" style={AS} strokeWidth="9" strokeLinecap="round" /><path d="M48 90 a38 38 0 0 0 62 -6" fill="none" stroke={DEEP} strokeWidth="9" strokeLinecap="round" opacity="0.65" /><rect x="52" y="50" width="48" height="32" rx="9" fill={B(id)} /><rect x="46" y="86" width="60" height="9" rx="4.500" fill={B(id)} opacity="0.7" /></Cap>);
const CpLabel: C = ({ id }) => (<Cap id={id} badge={<path d="M125 26 h14 M125 33 h9" {...bw} />}><path d="M22 36 C58 36 52 70 96 70" fill="none" stroke={B(id)} strokeWidth="9" strokeLinecap="round" /><path d="M22 60 C54 60 54 92 96 92" fill="none" style={AS} strokeWidth="9" strokeLinecap="round" /><path d="M22 84 C46 84 50 108 96 108" fill="none" stroke={DEEP} strokeWidth="9" strokeLinecap="round" opacity="0.6" />{[70, 92, 108].map((y) => <rect key={y} x="96" y={y - 9} width="40" height="18" rx="9" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />)}</Cap>);
const CpMonitor: C = ({ id }) => (<Cap id={id} badge={<path d="M119 26 h5 l3 -6 l3 12 l3 -6 h4" {...bw} />}><rect x="20" y="28" width="108" height="76" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="4" /><rect x="20" y="28" width="108" height="22" rx="18" fill={B(id)} /><path d="M34 90 L56 72 L74 82 L96 62 L114 70" fill="none" style={AS} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></Cap>);
export const HW_CAPABILITY_ICONS = { assess: CpAssess, sizing: CpSizing, policy: CpPolicy, migrate: CpMigrate, platform: CpPlatform, install: CpInstall, integrate: CpIntegrate, select: CpSelect, imaging: CpImaging, deploy: CpDeploy, refresh: CpRefresh, labelling: CpLabel, monitor: CpMonitor };

/* ---------- supply icons (160 x 130) ---------- */
const Sup = ({ id, children }: { id: string; children: ReactNode }) => (<Icon id={id}><Halo />{children}<Ground cy={118} rx={58} /></Icon>);
const SFirewall: C = ({ id }) => (<Sup id={id}><rect x="12" y="56" width="52" height="50" rx="14" fill={B(id)} /><rect x="96" y="56" width="52" height="50" rx="14" fill={B(id)} /><path d="M12 74 H64 M12 90 H64 M96 74 H148 M96 90 H148 M38 56 V74 M122 74 V90" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" /><path d="M80 10 l24 9 v20 c0 16 -11 25 -24 31 c-13 -6 -24 -15 -24 -31 V19 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" /><path d="M69 38 l8 8 l14 -16" fill="none" style={AS} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d="M72 76 H88 M80 70 V106" stroke={DEEP} strokeWidth="0" /></Sup>);
const SAppProtect: C = ({ id }) => (<Sup id={id}><rect x="16" y="22" width="112" height="78" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="4" /><rect x="16" y="22" width="112" height="22" rx="18" fill={B(id)} /><circle cx="32" cy="33" r="3.500" fill="#fff" opacity="0.85" /><circle cx="44" cy="33" r="3.500" fill="#fff" opacity="0.6" /><path d="M72 52 l22 8 v16 c0 13 -9 20 -22 25 c-13 -5 -22 -12 -22 -25 V60 z" fill={B(id)} /><path d="M62 76 l7 7 l12 -14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><rect x="100" y="72" width="48" height="34" rx="12" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M104 78 l20 15 l20 -15" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></Sup>);
const SManagement: C = ({ id }) => (<Sup id={id}><rect x="14" y="16" width="132" height="86" rx="20" fill={B(id)} /><Shine x={20} y={20} w={120} r={4} /><rect x="24" y="32" width="112" height="62" rx="12" fill="#fff" opacity="0.92" />{[44, 62, 80].map((y, i) => <rect key={y} x="34" y={y} width={[56, 40, 70][i]} height="8" rx="4" fill={DEEP} opacity="0.3" />)}<circle cx="112" cy="62" r="20" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M96 62 c8 -12 24 -12 32 0 c-8 12 -24 12 -32 0z" fill="none" style={AS} strokeWidth="4" /><circle cx="112" cy="62" r="4.500" fill={DEEP} /></Sup>);
const SVoice: C = ({ id }) => (<Sup id={id}><rect x="22" y="58" width="116" height="46" rx="18" fill={B(id)} /><Shine x={28} y={62} w={104} r={4} />{[0, 1, 2].map((r) => range(3).map((c) => <circle key={`${r}${c}`} cx={92 + c * 14} cy={72 + r * 10} r="3.500" fill="#fff" opacity="0.85" />))}<path d="M28 44 C28 26 40 22 58 22 C76 22 90 26 90 44 L82 48 C82 36 76 34 58 34 C40 34 36 36 36 48 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" /><path d="M120 22 a26 26 0 0 1 16 22 M108 30 a14 14 0 0 1 8 14" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" /></Sup>);
const SMeeting: C = ({ id }) => (<Sup id={id}><rect x="16" y="12" width="128" height="74" rx="18" fill={B(id)} /><Shine x={22} y={16} w={116} r={4} /><circle cx="80" cy="36" r="9" fill="#fff" opacity="0.9" /><path d="M62 70 c0 -12 8 -18 18 -18 s18 6 18 18 z" fill="#fff" opacity="0.9" /><circle cx="42" cy="46" r="6" fill="#fff" opacity="0.55" /><circle cx="118" cy="46" r="6" fill="#fff" opacity="0.55" /><rect x="30" y="96" width="100" height="16" rx="8" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx="80" cy="104" r="4" style={DOT} /></Sup>);
const SHeadset: C = ({ id }) => (<Sup id={id}><path d="M34 70 V58 a46 46 0 0 1 92 0 V70" fill="none" stroke={DEEP} strokeWidth="9" strokeLinecap="round" /><rect x="22" y="62" width="26" height="42" rx="13" fill={B(id)} /><rect x="112" y="62" width="26" height="42" rx="13" fill={B(id)} /><path d="M125 104 C125 118 108 118 92 116" fill="none" stroke={DEEP} strokeWidth="6" strokeLinecap="round" /><circle cx="88" cy="116" r="7" style={DOT} /><circle cx="80" cy="28" r="8" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx="80" cy="28" r="2.500" style={DOT} /></Sup>);
const SLaptop: C = ({ id }) => (<Sup id={id}><rect x="26" y="14" width="108" height="72" rx="16" fill={B(id)} /><rect x="34" y="22" width="92" height="56" rx="9" fill="#fff" opacity="0.92" /><path d="M46 62 L66 44 L84 56 L112 34" fill="none" style={AS} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 92 H150 L142 108 a8 8 0 0 1 -7 4 H25 a8 8 0 0 1 -7 -4 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" /><rect x="64" y="96" width="32" height="6" rx="3" fill={DEEP} opacity="0.35" /></Sup>);
const SPeripherals: C = ({ id }) => (<Sup id={id}><rect x="20" y="10" width="96" height="62" rx="15" fill={B(id)} /><rect x="27" y="17" width="82" height="48" rx="9" fill="#fff" opacity="0.9" /><path d="M68 72 v14 M50 88 h36" stroke={DEEP} strokeWidth="6" strokeLinecap="round" /><rect x="12" y="98" width="82" height="16" rx="8" fill={W(id)} stroke={DEEP} strokeWidth="3.500" />{range(6).map((i) => <circle key={i} cx={26 + i * 13} cy="106" r="2.500" fill={DEEP} opacity="0.4" />)}<rect x="116" y="88" width="30" height="26" rx="13" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M131 88 v10" stroke={DEEP} strokeWidth="3.500" /><circle cx="130" cy="40" r="14" style={DOT} /><rect x="124" y="35" width="12" height="9" rx="3" fill="#fff" /></Sup>);
const SSpecialist: C = ({ id }) => (<Sup id={id}><rect x="14" y="30" width="38" height="78" rx="12" fill={B(id)} />{[42, 56].map((y) => <rect key={y} x="21" y={y} width="24" height="7" rx="3.500" fill="#fff" opacity="0.85" />)}<circle cx="33" cy="92" r="6" style={DOT} /><rect x="62" y="12" width="88" height="62" rx="15" fill={B(id)} opacity="0.92" /><rect x="69" y="19" width="74" height="48" rx="9" fill="#fff" opacity="0.92" /><path d="M78 58 C88 26 104 62 112 34 C116 24 126 28 134 40" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" /><circle cx="78" cy="58" r="4.500" fill={DEEP} /><circle cx="134" cy="40" r="4.500" fill={DEEP} /><path d="M106 74 v14 M88 90 h36" stroke={DEEP} strokeWidth="6" strokeLinecap="round" /></Sup>);
const SPower: C = ({ id }) => (<Sup id={id}><rect x="14" y="14" width="64" height="94" rx="18" fill={B(id)} /><Shine x={20} y={18} w={52} r={4} /><path d="M50 32 l-14 24 h13 l-5 22 l20 -28 h-13 z" fill="#fff" /><rect x="26" y="88" width="40" height="8" rx="4" fill="#fff" opacity="0.5" /><rect x="90" y="30" width="56" height="26" rx="13" fill={W(id)} stroke={DEEP} strokeWidth="4" /><rect x="90" y="66" width="56" height="26" rx="13" fill={W(id)} stroke={DEEP} strokeWidth="4" />{range(3).map((i) => <g key={i}><rect x={100 + i * 14} y="38" width="8" height="10" rx="3" fill={DEEP} opacity="0.5" /><rect x={100 + i * 14} y="74" width="8" height="10" rx="3" fill={DEEP} opacity="0.5" /></g>)}<path d="M78 70 H90" stroke={DEEP} strokeWidth="5" strokeLinecap="round" /><circle cx="140" cy="106" r="8" style={DOT} /></Sup>);
const SCooling: C = ({ id }) => (<Sup id={id}><rect x="16" y="12" width="70" height="98" rx="18" fill={B(id)} />{[26, 52, 78].map((y) => <rect key={y} x="26" y={y} width="50" height="18" rx="7" fill="#fff" opacity="0.88" />)}<circle cx="118" cy="52" r="32" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M118 52 L118 30 a22 22 0 0 1 19 11 z M118 52 L137 63 a22 22 0 0 1 -22 8 z M118 52 L99 63 a22 22 0 0 1 3 -25 z" fill={B(id)} /><circle cx="118" cy="52" r="6" style={DOT} /><path d="M96 98 h40 m-8 -7 l8 7 l-8 7" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></Sup>);
const SCablePlant: C = ({ id }) => (<Sup id={id}><rect x="14" y="14" width="132" height="34" rx="14" fill={B(id)} /><Shine x={20} y={17} w={120} r={4} />{range(9).map((i) => <rect key={i} x={22 + i * 14} y="25" width="9" height="15" rx="3.500" fill={W(id)} />)}<path d="M27 48 C27 74 50 70 50 96 M55 48 C55 72 76 74 76 96 M83 48 C83 70 100 78 100 96 M111 48 C111 78 124 76 124 96" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" />{[50, 76, 100, 124].map((x) => <rect key={x} x={x - 10} y="94" width="20" height="14" rx="7" fill={W(id)} stroke={DEEP} strokeWidth="3" />)}<circle cx="140" cy="80" r="12" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M133 82 a8 8 0 0 1 14 0" fill="none" style={AS} strokeWidth="3.500" strokeLinecap="round" /><path d="M140 82 l4 -5" stroke={DEEP} strokeWidth="3" strokeLinecap="round" /></Sup>);
export const HW_SUPPLY_ICONS = { firewall: SFirewall, appprotect: SAppProtect, management: SManagement, voice: SVoice, meeting: SMeeting, headset: SHeadset, laptop: SLaptop, peripherals: SPeripherals, specialist: SSpecialist, power: SPower, cooling: SCooling, cableplant: SCablePlant };

/* ---------- benefit feature illustrations (160 x 130) ---------- */
const FCalls: C = ({ id }) => (<Icon id={id}><Halo /><circle cx="54" cy="52" r="24" fill={B(id)} /><path d="M14 112 c0 -26 16 -38 40 -38 s40 12 40 38 z" fill={B(id)} opacity="0.9" /><path d="M32 50 a22 22 0 0 1 44 0" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" /><rect x="26" y="46" width="9" height="18" rx="4.500" fill={W(id)} stroke={DEEP} strokeWidth="3" /><rect x="73" y="46" width="9" height="18" rx="4.500" fill={W(id)} stroke={DEEP} strokeWidth="3" /><rect x="92" y="14" width="54" height="38" rx="15" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M104 28 h30 M104 38 h18" stroke={DEEP} strokeWidth="4" strokeLinecap="round" opacity="0.45" /><circle cx="130" cy="86" r="16" style={DOT} /><path d="M122 86 l6 6 l11 -12" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><Ground cy={118} rx={58} /></Icon>);
const FFleet: C = ({ id }) => (<Icon id={id}><Halo />{[0, 1, 2].map((i) => (<g key={i}><rect x={10 + i * 48} y={i === 1 ? 24 : 40} width="42" height="28" rx="9" fill={B(id)} opacity={i === 1 ? 1 : 0.75} /><rect x={5 + i * 48} y={i === 1 ? 58 : 74} width="52" height="8" rx="4" fill={B(id)} opacity={i === 1 ? 0.85 : 0.6} /></g>))}<path d="M80 86 l22 8 v14 c0 10 -9 16 -22 20 c-13 -4 -22 -10 -22 -20 V94 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" transform="translate(0 -8)" /><path d="M70 100 l7 7 l12 -14" fill="none" style={AS} strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -8)" /><Ground cy={122} rx={62} /></Icon>);
export const HW_FEATURE_ICONS = { calls: FCalls, fleet: FFleet };

/* ---------- hero scenes (400 x 340) ---------- */
const Backdrop = () => (<><circle cx="200" cy="168" r="150" style={MAIN} opacity="0.1" /><circle cx="200" cy="168" r="106" style={MAIN} opacity="0.1" /></>);
const Floor = ({ rx = 150 }: { rx?: number }) => <ellipse cx="200" cy="304" rx={rx} ry="12" fill="#04060f" opacity="0.12" />;
const Dots = ({ id }: P) => (<><circle cx="372" cy="170" r="9" style={DOT} opacity="0.9" /><circle cx="26" cy="150" r="9" style={MAIN} opacity="0.55" /><circle cx="200" cy="168" r="0" fill={W(id)} /></>);

export const SecurityHero: C = ({ id }) => (
  <Icon id={id}>
    <Backdrop />
    <rect x="52" y="214" width="296" height="72" rx="24" fill={B(id)} /><Shine x={60} y={218} w={280} r={5} />
    {range(10).map((i) => <rect key={i} x={72 + i * 22} y="236" width="14" height="28" rx="5" fill={W(id)} />)}
    <circle cx="330" cy="228" r="4" style={DOT} />
    <path d="M200 30 l72 26 v64 c0 48 -32 74 -72 92 c-40 -18 -72 -44 -72 -92 V56 z" fill={W(id)} stroke={DEEP} strokeWidth="6" strokeLinejoin="round" />
    <path d="M200 52 l50 18 v50 c0 34 -22 52 -50 66 c-28 -14 -50 -32 -50 -66 V70 z" fill={B(id)} />
    <rect x="178" y="106" width="44" height="38" rx="10" fill="#fff" /><path d="M186 106 v-10 a14 14 0 0 1 28 0 v10" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><circle cx="200" cy="124" r="5" style={DOT} />
    {[[40, 120], [350, 118], [64, 180]].map(([x, y]) => (<g key={x}><circle cx={x} cy={y} r="16" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx={x} cy={y} r="5" style={DOT} /></g>))}
    <path d="M56 124 L118 142 M334 122 L282 142 M78 184 L124 196" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
    <Floor />
  </Icon>
);
export const CommunicationHero: C = ({ id }) => (
  <Icon id={id}>
    <Backdrop />
    <rect x="78" y="40" width="244" height="150" rx="26" fill={B(id)} /><Shine x={86} y={44} w={228} r={5} />
    <rect x="92" y="56" width="216" height="118" rx="16" fill="#fff" opacity="0.92" />
    <circle cx="160" cy="96" r="18" fill={B(id)} opacity="0.85" /><path d="M126 160 c0 -22 14 -32 34 -32 s34 10 34 32 z" fill={B(id)} opacity="0.85" />
    <circle cx="246" cy="100" r="15" fill={B(id)} opacity="0.5" /><path d="M218 160 c0 -18 12 -26 28 -26 s28 8 28 26 z" fill={B(id)} opacity="0.5" />
    <rect x="130" y="204" width="140" height="22" rx="11" fill={W(id)} stroke={DEEP} strokeWidth="5" /><circle cx="200" cy="215" r="5" style={DOT} />
    <rect x="52" y="244" width="120" height="46" rx="18" fill={B(id)} />{[0, 1, 2].map((r) => range(3).map((c) => <circle key={`${r}${c}`} cx={118 + c * 16} cy={256 + r * 12} r="3.500" fill="#fff" opacity="0.85" />))}
    <path d="M60 244 C60 222 72 218 96 218 C120 218 130 222 130 244 L120 248 C120 234 114 232 96 232 C76 232 72 234 72 248 z" fill={W(id)} stroke={DEEP} strokeWidth="5" strokeLinejoin="round" />
    <rect x="258" y="238" width="96" height="58" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="5" /><path d="M276 262 h58 M276 276 h36" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
    <path d="M330 20 a32 32 0 0 1 26 30 M312 32 a18 18 0 0 1 14 18" fill="none" style={AS} strokeWidth="7" strokeLinecap="round" />
    <Dots id={id} /><Floor />
  </Icon>
);
export const WorkstationsHero: C = ({ id }) => (
  <Icon id={id}>
    <Backdrop />
    <rect x="132" y="38" width="190" height="124" rx="22" fill={B(id)} /><Shine x={140} y={42} w={174} r={5} />
    <rect x="144" y="50" width="166" height="100" rx="13" fill="#fff" opacity="0.93" />
    <path d="M160 132 L196 92 L226 114 L296 66" fill="none" style={AS} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /><circle cx="296" cy="66" r="8" fill={DEEP} />
    <path d="M226 162 v36 M186 204 h80" stroke={DEEP} strokeWidth="10" strokeLinecap="round" />
    <rect x="40" y="132" width="116" height="78" rx="20" fill={B(id)} opacity="0.95" /><rect x="50" y="142" width="96" height="58" rx="11" fill="#fff" opacity="0.9" />
    <rect x="22" y="214" width="152" height="20" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="5" /><rect x="76" y="219" width="44" height="7" rx="3.500" fill={DEEP} opacity="0.35" />
    <rect x="198" y="236" width="150" height="50" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="5" />{range(8).map((i) => <circle key={i} cx={220 + i * 15} cy="261" r="3.500" fill={DEEP} opacity="0.4" />)}
    <rect x="338" y="214" width="40" height="72" rx="18" fill={B(id)} /><circle cx="358" cy="236" r="6" style={DOT} />
    <Dots id={id} /><Floor />
  </Icon>
);
export const PowerHero: C = ({ id }) => (
  <Icon id={id}>
    <Backdrop />
    <rect x="46" y="62" width="120" height="226" rx="26" fill={B(id)} /><Shine x={54} y={66} w={104} r={5} />
    <path d="M106 100 l-26 44 h24 l-10 40 l38 -52 h-24 z" fill="#fff" />
    {range(4).map((i) => <rect key={i} x="64" y={206 + i * 18} width="84" height="10" rx="5" fill="#fff" opacity={0.85 - i * 0.18} />)}
    <rect x="188" y="40" width="112" height="248" rx="24" fill={W(id)} stroke={DEEP} strokeWidth="6" />
    {range(5).map((i) => <g key={i}><rect x="202" y={56 + i * 44} width="84" height="32" rx="12" fill={B(id)} opacity={0.95 - i * 0.1} /><circle cx="272" cy={72 + i * 44} r="4" style={DOT} /></g>)}
    <circle cx="344" cy="120" r="34" fill={W(id)} stroke={DEEP} strokeWidth="6" /><path d="M344 120 L344 90 a30 30 0 0 1 26 15 z M344 120 L370 135 a30 30 0 0 1 -30 14 z M344 120 L318 135 a30 30 0 0 1 4 -34 z" fill={B(id)} /><circle cx="344" cy="120" r="7" style={DOT} />
    <path d="M318 188 h50 m-10 -8 l10 8 l-10 8" fill="none" style={AS} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="316" y="228" width="58" height="22" rx="11" fill={W(id)} stroke={DEEP} strokeWidth="5" /><rect x="316" y="262" width="58" height="22" rx="11" fill={W(id)} stroke={DEEP} strokeWidth="5" />
    <Floor />
  </Icon>
);
export const HW_HERO_SCENES = { "scene-security": SecurityHero, "scene-communication": CommunicationHero, "scene-workstations": WorkstationsHero, "scene-power": PowerHero };

/* ---------- overview scenes (400 x 340) ---------- */
const OvHalo = () => (<><circle cx="200" cy="170" r="150" style={MAIN} opacity="0.1" /><circle cx="200" cy="170" r="104" style={MAIN} opacity="0.1" /></>);
const OvGround = ({ rx = 158 }: { rx?: number }) => <ellipse cx="200" cy="306" rx={rx} ry="11" fill="#04060f" opacity="0.14" />;
const SecurityOv: C = ({ id }) => (
  <Icon id={id}>
    <OvHalo />
    <rect x="46" y="232" width="308" height="64" rx="22" fill={B(id)} /><Shine x={54} y={236} w={292} r={5} />
    {range(9).map((i) => <rect key={i} x={66 + i * 28} y="252" width="18" height="26" rx="6" fill={W(id)} />)}
    <path d="M200 28 l78 28 v66 c0 50 -34 78 -78 98 c-44 -20 -78 -48 -78 -98 V56 z" fill={W(id)} stroke={DEEP} strokeWidth="6" strokeLinejoin="round" />
    <path d="M200 56 l52 18 v46 c0 34 -22 52 -52 68 c-30 -16 -52 -34 -52 -68 V74 z" fill={B(id)} />
    <path d="M176 126 l18 18 l32 -36" fill="none" style={AS} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    {[[52, 110], [350, 100], [70, 188]].map(([x, y]) => (<g key={x}><circle cx={x} cy={y} r="18" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx={x} cy={y} r="6" style={DOT} /></g>))}
    <path d="M70 114 L122 126 M332 104 L282 122 M86 190 L124 190" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
    <OvGround />
  </Icon>
);
const CommunicationOv: C = ({ id }) => (
  <Icon id={id}>
    <OvHalo />
    <rect x="150" y="38" width="210" height="132" rx="24" fill={B(id)} /><Shine x={158} y={42} w={194} r={5} />
    <rect x="162" y="52" width="186" height="104" rx="14" fill="#fff" opacity="0.92" /><circle cx="214" cy="90" r="16" fill={B(id)} opacity="0.85" /><path d="M184 142 c0 -20 12 -28 30 -28 s30 8 30 28 z" fill={B(id)} opacity="0.85" /><circle cx="294" cy="94" r="13" fill={B(id)} opacity="0.5" /><path d="M270 142 c0 -16 10 -23 24 -23 s24 7 24 23 z" fill={B(id)} opacity="0.5" />
    <rect x="190" y="184" width="130" height="20" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="5" /><circle cx="255" cy="194" r="4.500" style={DOT} />
    <rect x="44" y="196" width="150" height="90" rx="26" fill={B(id)} />{[0, 1, 2].map((r) => range(3).map((c) => <circle key={`${r}${c}`} cx={118 + c * 20} cy={218 + r * 18} r="4.500" fill="#fff" opacity="0.85" />))}
    <path d="M52 196 C52 168 68 160 100 160 C132 160 146 168 146 196 L134 202 C134 184 126 180 100 180 C72 180 64 184 64 202 z" fill={W(id)} stroke={DEEP} strokeWidth="5" strokeLinejoin="round" />
    <rect x="40" y="56" width="96" height="56" rx="22" fill={W(id)} stroke={DEEP} strokeWidth="5" /><path d="M58 76 h60 M58 92 h38" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.4" />
    <path d="M330 232 a30 30 0 0 1 24 28 M312 244 a16 16 0 0 1 12 16" fill="none" style={AS} strokeWidth="7" strokeLinecap="round" />
    <OvGround />
  </Icon>
);
const WorkstationsOv: C = ({ id }) => (
  <Icon id={id}>
    <OvHalo />
    <rect x="128" y="36" width="216" height="140" rx="24" fill={B(id)} /><Shine x={136} y={40} w={200} r={5} />
    <rect x="140" y="50" width="192" height="112" rx="13" fill="#fff" opacity="0.93" /><path d="M158 144 L198 100 L232 124 L316 70" fill="none" style={AS} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><circle cx="316" cy="70" r="9" fill={DEEP} />
    <path d="M236 176 v34 M196 214 h80" stroke={DEEP} strokeWidth="10" strokeLinecap="round" />
    <rect x="30" y="148" width="130" height="86" rx="22" fill={B(id)} opacity="0.95" /><rect x="40" y="158" width="110" height="66" rx="12" fill="#fff" opacity="0.9" />
    <rect x="12" y="240" width="166" height="22" rx="11" fill={W(id)} stroke={DEEP} strokeWidth="5" /><rect x="70" y="246" width="50" height="8" rx="4" fill={DEEP} opacity="0.35" />
    <rect x="206" y="240" width="130" height="46" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="5" />{range(7).map((i) => <circle key={i} cx={226 + i * 16} cy="263" r="4" fill={DEEP} opacity="0.4" />)}
    <rect x="350" y="214" width="36" height="72" rx="17" fill={B(id)} /><circle cx="368" cy="236" r="6" style={DOT} />
    <OvGround />
  </Icon>
);
const PowerOv: C = ({ id }) => (
  <Icon id={id}>
    <OvHalo />
    <rect x="46" y="48" width="124" height="242" rx="26" fill={B(id)} /><Shine x={54} y={52} w={108} r={5} />
    <path d="M108 88 l-28 46 h26 l-10 44 l42 -56 h-26 z" fill="#fff" />
    {range(4).map((i) => <rect key={i} x="64" y={206 + i * 18} width="88" height="10" rx="5" fill="#fff" opacity={0.85 - i * 0.18} />)}
    <rect x="196" y="40" width="112" height="250" rx="24" fill={W(id)} stroke={DEEP} strokeWidth="6" />
    {range(5).map((i) => <g key={i}><rect x="210" y={56 + i * 44} width="84" height="32" rx="12" fill={B(id)} opacity={0.95 - i * 0.1} /><circle cx="280" cy={72 + i * 44} r="4" style={DOT} /></g>)}
    <circle cx="354" cy="112" r="32" fill={W(id)} stroke={DEEP} strokeWidth="6" /><path d="M354 112 L354 84 a28 28 0 0 1 24 14 z M354 112 L378 126 a28 28 0 0 1 -28 13 z M354 112 L330 126 a28 28 0 0 1 4 -32 z" fill={B(id)} /><circle cx="354" cy="112" r="6.500" style={DOT} />
    <path d="M326 176 h52 m-10 -8 l10 8 l-10 8" fill="none" style={AS} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M334 214 C334 246 360 240 360 272" fill="none" style={AS} strokeWidth="7" strokeLinecap="round" /><path d="M350 214 C350 238 372 244 372 272" fill="none" stroke={DEEP} strokeWidth="7" strokeLinecap="round" opacity="0.6" />
    <OvGround />
  </Icon>
);
export const HW_OVERVIEW_SCENES = { security: SecurityOv, communication: CommunicationOv, workstations: WorkstationsOv, power: PowerOv };
