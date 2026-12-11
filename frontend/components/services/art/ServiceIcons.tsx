import type { ReactElement } from "react";
import { DEEP, DOT, Ground, Halo, Icon, MAIN, Shine } from "./parts";

/** One small filled illustration (160 x 130) per service, in the style of the Technology vendor art. */
type P = { id: string };
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const A = (id: string) => `url(#${id}-a)`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const white = { fill: "#fff", opacity: 0.85 } as const;

const ServersStorage = ({ id }: P) => (
  <Icon id={id}><Halo />
    {range(3).map((i) => (
      <g key={i}>
        <rect x="32" y={22 + i * 28} width="96" height="23" rx="9" fill={B(id)} />
        <Shine x={36} y={24 + i * 28} w={88} r={4} />
        <circle cx="46" cy={33.5 + i * 28} r="3.2" style={DOT} />
        <rect x="60" y={30.5 + i * 28} width="52" height="6" rx="3" {...white} />
        <circle cx="119" cy={33.5 + i * 28} r="2.4" fill="#fff" opacity="0.6" />
      </g>
    ))}
    <Ground cy={114} />
  </Icon>
);
const Networking = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="62" width="116" height="34" rx="12" fill={B(id)} />
    <Shine x={28} y={64} w={104} r={4} />
    {range(7).map((i) => <rect key={i} x={32 + i * 14} y="76" width="9" height="12" rx="2.5" fill={W(id)} />)}
    {range(7).map((i) => <circle key={i} cx={36.5 + i * 14} cy="70" r="1.8" style={DOT} />)}
    <path d="M40 62 C40 44 62 44 62 30 M80 62 V30 M120 62 C120 44 98 44 98 30" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    {[62, 80, 98].map((x) => <circle key={x} cx={x} cy="24" r="8" fill={W(id)} stroke={DEEP} strokeWidth="3" />)}
    <circle cx="80" cy="24" r="3" style={DOT} />
    <Ground cy={110} rx={54} />
  </Icon>
);
const SecurityAppliances = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="76" width="116" height="26" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <circle cx="38" cy="89" r="3" style={DOT} />
    <rect x="50" y="86" width="48" height="6" rx="3" fill={DEEP} opacity="0.25" />
    <path d="M80 14 L108 24 V46 C108 62 96 72 80 79 C64 72 52 62 52 46 V24 Z" fill={B(id)} />
    <path d="M80 14 L108 24 V46 C108 62 96 72 80 79 Z" fill="#04060f" opacity="0.12" />
    <path d="M67 46 l9 9 l17 -19" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={112} rx={52} />
  </Icon>
);
const Communication = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M30 30 h58 a14 14 0 0 1 14 14 v20 a14 14 0 0 1 -14 14 h-30 l-16 14 v-14 h-12 a14 14 0 0 1 -14 -14 v-20 a14 14 0 0 1 14 -14 z" fill={B(id)} />
    {[48, 60, 72].map((x) => <circle key={x} cx={x} cy="54" r="4" fill="#fff" opacity="0.9" />)}
    <path d="M98 62 h30 a12 12 0 0 1 12 12 v16 a12 12 0 0 1 -12 12 h-4 v12 l-14 -12 h-12 a12 12 0 0 1 -12 -12 v-16 a12 12 0 0 1 12 -12 z" fill={W(id)} stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
    <circle cx="108" cy="82" r="3" style={DOT} /><rect x="116" y="79.5" width="16" height="5" rx="2.5" fill={DEEP} opacity="0.3" />
    <Ground cy={118} />
  </Icon>
);
const Workstations = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="24" y="22" width="84" height="58" rx="12" fill={B(id)} />
    <rect x="31" y="29" width="70" height="44" rx="7" fill={W(id)} />
    <rect x="38" y="38" width="30" height="6" rx="3" fill={DEEP} opacity="0.3" />
    <rect x="38" y="50" width="48" height="5" rx="2.5" fill={DEEP} opacity="0.2" />
    <circle cx="90" cy="38" r="4" style={DOT} />
    <path d="M58 80 h16 l4 16 h-24 z" fill={DEEP} opacity="0.85" />
    <rect x="46" y="94" width="40" height="7" rx="3.5" fill={B(id)} />
    <rect x="96" y="58" width="42" height="28" rx="8" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <rect x="90" y="88" width="54" height="8" rx="4" fill={B(id)} />
    <Ground cy={110} rx={60} />
  </Icon>
);
const PowerDc = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="34" y="24" width="64" height="76" rx="14" fill={B(id)} />
    <Shine x={40} y={27} w={52} r={4} />
    <path d="M70 38 L52 66 h14 l-4 22 l22 -32 h-15 z" fill="#fff" />
    <rect x="104" y="46" width="30" height="54" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    {range(3).map((i) => <rect key={i} x="110" y={54 + i * 14} width="18" height="9" rx="4" style={i < 2 ? DOT : MAIN} opacity={i < 2 ? 1 : 0.35} />)}
    <Ground cy={112} rx={56} />
  </Icon>
);
const ItDeployment = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="48" y="52" width="64" height="48" rx="14" fill={B(id)} />
    {range(2).map((i) => <g key={i}><rect x="58" y={60 + i * 18} width="44" height="12" rx="6" fill={W(id)} /><circle cx="66" cy={66 + i * 18} r="2.6" style={DOT} /></g>)}
    <rect x="62" y="14" width="36" height="26" rx="9" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <path d="M80 42 V50 M74 45 l6 6 l6 -6" fill="none" stroke={DEEP} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="130" cy="38" r="10" style={DOT} /><path d="M125 38 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={112} />
  </Icon>
);
const CyberConsulting = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="26" y="26" width="64" height="84" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    {range(3).map((i) => <rect key={i} x="38" y={42 + i * 16} width={i === 1 ? 28 : 38} height="6" rx="3" fill={DEEP} opacity="0.28" />)}
    <path d="M110 22 L136 31 V52 C136 66 125 75 110 82 C95 75 84 66 84 52 V31 Z" fill={B(id)} />
    <path d="M99 52 l8 8 l15 -17" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="116" cy="98" r="12" style={DOT} /><path d="M110 98 h12 M116 92 v12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    <Ground cy={118} />
  </Icon>
);
const CloudPath = "M44 92 C26 92 20 70 38 62 C38 42 62 34 76 48 C88 34 116 42 114 62 C134 62 138 92 116 92 Z";
const CloudMigration = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d={CloudPath} transform="translate(8 -10)" fill={B(id)} />
    <path d="M80 80 V50 M66 62 l14 -14 l14 14" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" transform="translate(8 -10)" />
    <rect x="22" y="86" width="40" height="22" rx="8" fill={W(id)} stroke={DEEP} strokeWidth="3" /><circle cx="32" cy="97" r="3" style={DOT} />
    <path d="M64 97 H86" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    <Ground cy={116} rx={52} />
  </Icon>
);
const ManagedIt = ({ id }: P) => (
  <Icon id={id}><Halo />
    <g transform="translate(58 58)">
      {range(8).map((i) => <rect key={i} x="-7" y="-36" width="14" height="14" rx="4" fill={B(id)} transform={`rotate(${i * 45})`} />)}
      <circle r="28" fill={B(id)} /><circle r="12" fill="#fff" />
    </g>
    <rect x="86" y="62" width="52" height="36" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <path d="M92 82 h9 l5 -11 l8 20 l5 -9 h10" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={114} />
  </Icon>
);
const DisasterRecovery = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="44" y="36" width="72" height="58" rx="16" fill={B(id)} />
    <rect x="56" y="48" width="48" height="14" rx="7" fill={W(id)} /><rect x="56" y="68" width="48" height="14" rx="7" fill={W(id)} />
    <circle cx="65" cy="55" r="2.8" style={DOT} /><circle cx="65" cy="75" r="2.8" style={DOT} />
    <path d="M122 50 a46 46 0 0 0 -84 -8" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="7" strokeLinecap="round" />
    <path d="M30 24 l8 20 l18 -12" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" transform="translate(-6 -4)" />
    <Ground cy={110} />
  </Icon>
);
const SecurityOps = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="22" width="116" height="74" rx="16" fill={B(id)} />
    <rect x="29" y="29" width="102" height="60" rx="10" fill={W(id)} />
    <circle cx="80" cy="59" r="22" fill="none" stroke={DEEP} strokeOpacity="0.25" strokeWidth="3" />
    <circle cx="80" cy="59" r="12" fill="none" stroke={DEEP} strokeOpacity="0.25" strokeWidth="3" />
    <path d="M80 59 L98 44" stroke="var(--art-main, #2f7bff)" strokeWidth="4" strokeLinecap="round" /><circle cx="98" cy="44" r="5" style={DOT} />
    <circle cx="80" cy="59" r="4" style={MAIN} />
    <rect x="62" y="98" width="36" height="8" rx="4" fill={B(id)} />
    <Ground cy={114} rx={50} />
  </Icon>
);
const CloudServices = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d={CloudPath} transform="translate(0 -8)" fill={B(id)} />
    <path d="M40 40 C48 28 62 26 72 32" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
    {[54, 80, 106].map((x) => <rect key={x} x={x - 10} y="58" width="20" height="14" rx="5" fill={W(id)} />)}
    {[54, 80, 106].map((x) => <circle key={x} cx={x - 4} cy="65" r="2.2" style={DOT} />)}
    <path d="M54 86 v12 M80 86 v12 M106 86 v12" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    <Ground cy={114} />
  </Icon>
);
const CyberSoftware = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="24" width="116" height="80" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <path d="M22 40 a16 16 0 0 1 16 -16 h84 a16 16 0 0 1 16 16 v6 H22 z" fill={B(id)} />
    {[34, 44, 54].map((x) => <circle key={x} cx={x} cy="35" r="2.6" fill="#fff" opacity="0.8" />)}
    <rect x="62" y="72" width="36" height="26" rx="9" fill={B(id)} />
    <path d="M69 72 v-7 a11 11 0 0 1 22 0 v7" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
    <circle cx="80" cy="85" r="4" fill="#fff" />
    <rect x="34" y="56" width="26" height="5" rx="2.5" fill={DEEP} opacity="0.25" /><rect x="100" y="56" width="26" height="5" rx="2.5" fill={DEEP} opacity="0.25" />
    <Ground cy={114} />
  </Icon>
);
const Collaboration = ({ id }: P) => (
  <Icon id={id}><Halo />
    <circle cx="56" cy="48" r="15" fill={B(id)} /><path d="M26 98 a30 28 0 0 1 60 0 z" fill={B(id)} />
    <circle cx="106" cy="52" r="13" fill={W(id)} stroke={DEEP} strokeWidth="3" /><path d="M80 98 a26 24 0 0 1 52 0 z" fill={W(id)} stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
    <path d="M92 18 h34 a10 10 0 0 1 10 10 v8 a10 10 0 0 1 -10 10 h-18 l-10 8 v-8 h-6 a10 10 0 0 1 -10 -10 v-8 a10 10 0 0 1 10 -10 z" style={DOT} transform="translate(-6 -6) scale(0.95)" />
    <Ground cy={110} rx={54} />
  </Icon>
);
const DataAnalytics = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="24" y="20" width="112" height="86" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    {[[38, 26], [60, 42], [82, 34], [104, 56]].map(([x, h], i) => <rect key={i} x={x} y={92 - h} width="16" height={h} rx="6" fill={i === 3 ? A(id) : B(id)} />)}
    <rect x="36" y="32" width="38" height="6" rx="3" fill={DEEP} opacity="0.25" />
    <Ground cy={114} />
  </Icon>
);
const SystemIntegration = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M80 62 L38 34 M80 62 L122 34 M80 62 L38 96 M80 62 L122 96" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    {[[38, 34], [122, 34], [38, 96], [122, 96]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="14" fill={W(id)} stroke={DEEP} strokeWidth="3" /><circle cx={x} cy={y} r="4.5" style={i % 2 ? DOT : MAIN} /></g>)}
    <circle cx="80" cy="62" r="22" fill={B(id)} /><circle cx="80" cy="62" r="9" fill="#fff" /><circle cx="80" cy="62" r="3.6" style={DOT} />
    <Ground cy={116} rx={52} />
  </Icon>
);

export const SERVICE_ICONS: Record<string, (p: P) => ReactElement> = {
  "servers-storage": ServersStorage,
  networking: Networking,
  "security-appliances": SecurityAppliances,
  communication: Communication,
  workstations: Workstations,
  "power-dc": PowerDc,
  "it-deployment": ItDeployment,
  "cyber-consulting": CyberConsulting,
  "cloud-migration": CloudMigration,
  "managed-it": ManagedIt,
  "disaster-recovery": DisasterRecovery,
  "security-ops": SecurityOps,
  "cloud-services": CloudServices,
  "cyber-software": CyberSoftware,
  collaboration: Collaboration,
  "data-analytics": DataAnalytics,
  "system-integration": SystemIntegration,
};
