import type { ReactElement } from "react";
import type { BenefitFeatureKey, BenefitIconKey, CapabilityIconKey, ChallengeIconKey, ContinuityIconKey, ProcessIconKey, SupplyIconKey } from "@/lib/content/types";
import { HW_CAPABILITY_ICONS, HW_CHALLENGE_ICONS, HW_FEATURE_ICONS, HW_SUPPLY_ICONS } from "./HwSetIcons";
import { DEEP, DOT, Ground, Halo, Icon, MAIN, Shine } from "./parts";

/** Challenge icons (48 x 48) and capability icons (160 x 130): filled, rounded, the pillar's --art-* colours. */
type P = { id: string };
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Ageing = ({ id }: P) => (
  <Icon id={id}>
    <rect x="6" y="9" width="30" height="12" rx="5" fill={B(id)} /><rect x="6" y="25" width="30" height="12" rx="5" fill={B(id)} opacity="0.8" />
    <circle cx="12" cy="15" r="2" style={DOT} />
    <circle cx="35" cy="34" r="11" fill={W(id)} stroke={DEEP} strokeWidth="3" /><path d="M35 28 v6 l4 3" fill="none" stroke={DEEP} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const Capacity = ({ id }: P) => (
  <Icon id={id}>
    <ellipse cx="22" cy="12" rx="15" ry="6" fill={B(id)} /><path d="M7 12 v22 c0 3.5 6.7 6 15 6 s15 -2.5 15 -6 V12 c0 3.5 -6.7 6 -15 6 S7 15.5 7 12z" fill={B(id)} opacity="0.85" />
    <path d="M7 23 c0 3.5 6.7 6 15 6 s15 -2.5 15 -6" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.4" />
    <circle cx="37" cy="36" r="9" style={DOT} /><path d="M37 31 v6 M37 40.5 v.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </Icon>
);
const Recovery = ({ id }: P) => (
  <Icon id={id}>
    <path d="M40 24 a16 16 0 1 1 -6 -12.5" fill="none" stroke="var(--art-main, #2f7bff)" strokeWidth="6" strokeLinecap="round" />
    <path d="M36 4 v10 h-10" fill="none" stroke="var(--art-main, #2f7bff)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="25" r="9" fill={W(id)} stroke={DEEP} strokeWidth="3" /><path d="M24 20 v5 l3 2" fill="none" stroke={DEEP} strokeWidth="2.6" strokeLinecap="round" />
  </Icon>
);
const Backup = ({ id }: P) => (
  <Icon id={id}>
    <rect x="6" y="8" width="30" height="32" rx="9" fill={B(id)} /><rect x="12" y="16" width="18" height="5" rx="2.5" fill="#fff" opacity="0.8" /><rect x="12" y="26" width="12" height="5" rx="2.5" fill="#fff" opacity="0.55" />
    <circle cx="35" cy="34" r="11" style={DOT} /><path d="M31 31 a4.6 4.6 0 1 1 6 4.4 c-1.2 .5 -1.5 1 -1.5 2.2 M35.5 41 v.4" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const Cost = ({ id }: P) => (
  <Icon id={id}>
    <circle cx="20" cy="26" r="15" fill={B(id)} /><circle cx="20" cy="26" r="9" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.6" />
    <path d="M20 21 v10 M16.5 23.5 h6 a2.5 2.5 0 0 1 0 5 h-5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="30" y="6" width="14" height="14" rx="5" style={DOT} /><path d="M33 16 l4 -5 l4 5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const CWifi = ({ id }: P) => (
  <Icon id={id}>
    <rect x="5" y="7" width="38" height="34" rx="12" fill={B(id)} />
    <path d="M13 21 a15 15 0 0 1 22 0 M17.5 26 a9 9 0 0 1 13 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    <circle cx="24" cy="31" r="2.8" fill="#fff" />
    <circle cx="37" cy="36" r="9" style={DOT} /><path d="M37 31.5 v5 M37 40 v.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </Icon>
);
const CVisibility = ({ id }: P) => (
  <Icon id={id}>
    <path d="M3 24 C10 11 38 11 45 24 C38 37 10 37 3 24z" fill={W(id)} stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
    <circle cx="24" cy="24" r="8" fill={B(id)} /><circle cx="24" cy="24" r="3" fill="#fff" />
    <circle cx="38" cy="37" r="9" style={DOT} /><path d="M34.5 34.5 a3.6 3.6 0 1 1 5 3.3 c-1 .5 -1.5 1 -1.5 2 M38 42 v.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const CGap = ({ id }: P) => (
  <Icon id={id}>
    <path d="M22 4 l16 6 v11 c0 10 -6 17 -16 22 C12 38 6 31 6 21 V10 z" fill={B(id)} />
    <path d="M22 10 l-4 9 l6 4 l-5 10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="37" cy="36" r="9" style={DOT} /><path d="M37 31.5 v5 M37 40 v.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </Icon>
);
const CGrowth = ({ id }: P) => (
  <Icon id={id}>
    <path d="M14 33 L24 14 L35 31" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    <circle cx="14" cy="34" r="8" fill={B(id)} opacity="0.85" /><circle cx="24" cy="13" r="8" fill={B(id)} /><circle cx="36" cy="33" r="8" fill={B(id)} opacity="0.7" />
    <circle cx="38" cy="10" r="8" style={DOT} /><path d="M38 6 v8 M34 10 h8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </Icon>
);
export const CHALLENGE_ICONS: Record<ChallengeIconKey, (p: P) => ReactElement> = { ageing: Ageing, capacity: Capacity, recovery: Recovery, backup: Backup, cost: Cost, wifi: CWifi, visibility: CVisibility, gap: CGap, growth: CGrowth, ...HW_CHALLENGE_ICONS };

const Rack = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="46" y="12" width="68" height="100" rx="16" fill={B(id)} /><Shine x={52} y={15} w={56} r={4} />
    {range(4).map((i) => <g key={i}><rect x="54" y={22 + i * 22} width="52" height="17" rx="7" fill={W(id)} /><circle cx="63" cy={30.5 + i * 22} r="2.6" style={i % 2 ? MAIN : DOT} /><rect x="72" y={28 + i * 22} width="26" height="5" rx="2.5" fill={DEEP} opacity="0.3" /></g>)}
    <Ground cy={118} rx={50} />
  </Icon>
);
const Blade = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="24" y="26" width="112" height="70" rx="16" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    {range(6).map((i) => <rect key={i} x={34 + i * 16} y="36" width="11" height="50" rx="5" fill={i === 2 ? "url(#" + id + "-a)" : B(id)} />)}
    {range(6).map((i) => <circle key={i} cx={39.5 + i * 16} cy="78" r="2" fill="#fff" opacity="0.9" />)}
    <Ground cy={110} rx={58} />
  </Icon>
);
const Virtual = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M80 18 L124 38 L80 58 L36 38 Z" fill={B(id)} /><path d="M36 38 L36 60 L80 80 L80 58 Z" fill={B(id)} opacity="0.7" /><path d="M124 38 L124 60 L80 80 L80 58 Z" fill={B(id)} opacity="0.5" />
    <path d="M36 62 L80 82 L124 62 L124 82 L80 102 L36 82 Z" fill={W(id)} stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
    <circle cx="80" cy="38" r="6" fill="#fff" /><circle cx="80" cy="38" r="2.6" style={DOT} />
    <Ground cy={116} rx={50} />
  </Icon>
);
const SharedStorage = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="48" width="116" height="52" rx="16" fill={B(id)} /><Shine x={28} y={51} w={104} r={4} />
    {range(5).map((i) => <rect key={i} x={32 + i * 20} y="62" width="14" height="28" rx="5" fill={W(id)} />)}
    <circle cx="125" cy="56" r="2.6" style={DOT} />
    <path d="M44 48 V28 M80 48 V22 M116 48 V28" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    {[44, 80, 116].map((x, i) => <rect key={x} x={x - 12} y={i === 1 ? 6 : 12} width="24" height="16" rx="6" fill={W(id)} stroke={DEEP} strokeWidth="3" />)}
    <Ground cy={112} rx={58} />
  </Icon>
);
const FileBackup = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M26 36 a10 10 0 0 1 10 -10 h22 l10 12 h46 a10 10 0 0 1 10 10 v36 a10 10 0 0 1 -10 10 H36 a10 10 0 0 1 -10 -10 z" fill={B(id)} />
    <rect x="44" y="52" width="80" height="48" rx="12" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <rect x="54" y="64" width="40" height="6" rx="3" fill={DEEP} opacity="0.25" /><rect x="54" y="78" width="26" height="6" rx="3" fill={DEEP} opacity="0.18" />
    <circle cx="110" cy="82" r="5" style={DOT} />
    <Ground cy={114} rx={54} />
  </Icon>
);
const RecoveryCap = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="48" y="38" width="64" height="54" rx="16" fill={B(id)} /><rect x="58" y="48" width="44" height="13" rx="6" fill={W(id)} /><rect x="58" y="68" width="44" height="13" rx="6" fill={W(id)} />
    <circle cx="67" cy="54.5" r="2.6" style={DOT} /><circle cx="67" cy="74.5" r="2.6" style={DOT} />
    <path d="M126 56 a48 48 0 0 0 -92 -10" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="7" strokeLinecap="round" />
    <path d="M26 26 l6 22 l20 -10" fill="none" stroke="var(--art-accent, #22b8e6)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={110} />
  </Icon>
);

/* ---------- continuity (160 x 130) ---------- */
const BackupCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="34" y="26" width="72" height="78" rx="20" fill={B(id)} /><Shine x={40} y={30} w={60} r={4} />
    <rect x="46" y="44" width="48" height="12" rx="6" fill={W(id)} /><rect x="46" y="64" width="34" height="12" rx="6" fill={W(id)} />
    <circle cx="54" cy="50" r="2.6" style={DOT} /><circle cx="54" cy="70" r="2.6" style={DOT} />
    <circle cx="108" cy="82" r="26" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <path d="M108 66 v17 l11 6" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M86 70 a24 24 0 0 1 8 -9" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5" strokeLinecap="round" />
    <Ground cy={116} rx={54} />
  </Icon>
);
const ContinuityCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="40" width="48" height="50" rx="15" fill={B(id)} /><rect x="90" y="40" width="48" height="50" rx="15" fill={B(id)} opacity="0.75" />
    <rect x="30" y="52" width="32" height="9" rx="4.5" fill={W(id)} /><rect x="30" y="68" width="32" height="9" rx="4.5" fill={W(id)} />
    <rect x="98" y="52" width="32" height="9" rx="4.5" fill={W(id)} /><rect x="98" y="68" width="32" height="9" rx="4.5" fill={W(id)} />
    <path d="M70 65 H90" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    <path d="M80 16 l24 8 v18 c0 14 -10 22 -24 28 c-14 -6 -24 -14 -24 -28 V24 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" transform="translate(0 -4) scale(1 .96)" />
    <path d="M69 38 l8 8 l14 -15" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={110} rx={56} />
  </Icon>
);
const DisasterCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="18" y="52" width="52" height="46" rx="15" fill={B(id)} /><rect x="26" y="62" width="36" height="9" rx="4.5" fill={W(id)} /><rect x="26" y="78" width="24" height="9" rx="4.5" fill={W(id)} />
    <rect x="94" y="30" width="48" height="46" rx="15" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <rect x="102" y="40" width="32" height="8" rx="4" fill={B(id)} /><rect x="102" y="56" width="32" height="8" rx="4" fill={B(id)} />
    <path d="M70 70 C84 70 84 53 94 53" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" />
    <path d="M88 44 l9 9 l-10 8" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="122" cy="96" r="12" style={DOT} /><path d="M122 89 v8 M122 101 v.5" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    <Ground cy={112} rx={58} />
  </Icon>
);
const MonitoringCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="22" y="22" width="116" height="82" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <rect x="22" y="22" width="116" height="24" rx="20" fill={B(id)} /><circle cx="40" cy="34" r="3.4" fill="#fff" opacity="0.85" /><circle cx="52" cy="34" r="3.4" fill="#fff" opacity="0.6" />
    <path d="M36 88 L58 70 L76 80 L100 58 L122 66" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="122" cy="66" r="7" fill={B(id)} />
    <circle cx="126" cy="26" r="14" style={DOT} /><path d="M119 26 h5 l3 -6 l3 12 l3 -6 h4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={116} rx={54} />
  </Icon>
);
const FailoverCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="52" y="12" width="56" height="36" rx="13" fill={B(id)} />{range(4).map((i) => <rect key={i} x={60 + i * 11} y="26" width="8" height="12" rx="3" fill={W(id)} />)}
    <rect x="14" y="76" width="56" height="36" rx="13" fill={B(id)} opacity="0.9" />{range(4).map((i) => <rect key={i} x={22 + i * 11} y="90" width="8" height="12" rx="3" fill={W(id)} />)}
    <rect x="90" y="76" width="56" height="36" rx="13" fill={B(id)} opacity="0.9" />{range(4).map((i) => <rect key={i} x={98 + i * 11} y="90" width="8" height="12" rx="3" fill={W(id)} />)}
    <path d="M70 48 L42 76" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
    <path d="M90 48 L118 76" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 9" />
    <path d="M70 94 H90" stroke={DEEP} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 9" />
    <circle cx="124" cy="48" r="14" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M117.500 48 l5 5 l9 -10" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={120} rx={58} />
  </Icon>
);
const SupportCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <circle cx="70" cy="48" r="22" fill={B(id)} />
    <path d="M26 108 c0 -24 20 -34 44 -34 s44 10 44 34 z" fill={B(id)} opacity="0.9" />
    <path d="M44 46 a26 26 0 0 1 52 0" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
    <rect x="38" y="44" width="10" height="20" rx="5" fill={W(id)} stroke={DEEP} strokeWidth="3" /><rect x="92" y="44" width="10" height="20" rx="5" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <path d="M97 64 q0 12 -16 12" fill="none" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" />
    <rect x="96" y="14" width="48" height="34" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="4" /><path d="M110 28 h20 M110 36 h12" stroke={DEEP} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <circle cx="132" cy="84" r="13" style={DOT} /><path d="M126 84 l4.500 4.500 l8 -9" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={116} rx={54} />
  </Icon>
);
export const CONTINUITY_ICONS: Record<ContinuityIconKey, (p: P) => ReactElement> = { backup: BackupCard, continuity: ContinuityCard, disaster: DisasterCard, monitoring: MonitoringCard, failover: FailoverCard, support: SupportCard };

/* ---------- supply panels (160 x 130, shown large) ---------- */
const DataCentre = ({ id }: P) => (
  <Icon id={id}><Halo />
    {[22, 62, 102].map((x, i) => (
      <g key={x}>
        <rect x={x} y="22" width="36" height="84" rx="12" fill={B(id)} opacity={i === 1 ? 1 : 0.82} />
        {range(4).map((r) => <rect key={r} x={x + 6} y={30 + r * 16} width="24" height="10" rx="5" fill={W(id)} />)}
        <circle cx={x + 11} cy="35" r="2" style={DOT} />
      </g>
    ))}
    <circle cx="124" cy="30" r="18" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <path d="M127 20 l-9 13 h8 l-3 11 l10 -14 h-8 z" style={DOT} />
    <Ground cy={114} rx={62} />
  </Icon>
);
const Switching = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="30" y="28" width="100" height="32" rx="12" fill={B(id)} opacity="0.88" />{range(7).map((i) => <rect key={i} x={38 + i * 13} y="38" width="9" height="13" rx="3" fill={W(id)} />)}
    <rect x="18" y="68" width="124" height="38" rx="14" fill={B(id)} /><Shine x={24} y={71} w={112} r={4} />{range(9).map((i) => <rect key={i} x={27 + i * 12} y="80" width="9" height="15" rx="3" fill={W(id)} />)}
    <circle cx="132" cy="76" r="2.6" style={DOT} />
    <path d="M80 28 V16" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 7" />
    <circle cx="80" cy="12" r="9" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><path d="M75 12 h10 M82 9 l3 3 l-3 3" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={116} rx={60} />
  </Icon>
);
const Wireless = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M46 96 a34 30 0 0 1 68 0 z" fill={B(id)} /><Shine x={58} y={70} w={44} r={4} />
    <rect x="38" y="94" width="84" height="16" rx="8" fill={W(id)} stroke={DEEP} strokeWidth="3.500" /><circle cx="80" cy="102" r="3" style={DOT} />
    <path d="M56 54 a34 34 0 0 1 48 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" />
    <path d="M44 42 a50 50 0 0 1 72 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" opacity="0.6" />
    <path d="M32 30 a66 66 0 0 1 96 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6" strokeLinecap="round" opacity="0.3" />
    <Ground cy={118} rx={54} />
  </Icon>
);
const Security = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="18" y="52" width="124" height="54" rx="16" fill={B(id)} /><Shine x={24} y={55} w={112} r={4} />
    <path d="M18 70 H142 M18 88 H142 M52 52 V70 M96 52 V70 M74 70 V88 M118 70 V88 M52 88 V106 M96 88 V106" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" />
    <path d="M80 8 l28 10 v22 c0 18 -12 28 -28 36 c-16 -8 -28 -18 -28 -36 V18 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" />
    <path d="M68 38 l9 9 l16 -18" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={116} rx={60} />
  </Icon>
);
const Cabling = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="20" y="22" width="120" height="34" rx="13" fill={B(id)} /><Shine x={26} y={25} w={108} r={4} />{range(8).map((i) => <rect key={i} x={28 + i * 14} y="33" width="10" height="14" rx="3.500" fill={W(id)} />)}
    <path d="M33 56 C33 84 56 80 56 104 M61 56 C61 78 80 84 80 104 M89 56 C89 74 106 86 106 104 M117 56 C117 88 126 86 126 104" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5" strokeLinecap="round" />
    {[56, 80, 106, 126].map((x) => <rect key={x} x={x - 7} y="102" width="14" height="14" rx="5" fill={W(id)} stroke={DEEP} strokeWidth="3" />)}
    <circle cx="136" cy="16" r="12" style={DOT} /><path d="M139 7 l-9 11 h7 l-3 9 l10 -12 h-7 z" fill="#fff" />
    <Ground cy={122} rx={58} />
  </Icon>
);
export const SUPPLY_ICONS: Record<SupplyIconKey, (p: P) => ReactElement> = { servers: Rack, storage: SharedStorage, datacentre: DataCentre, switching: Switching, wireless: Wireless, security: Security, cabling: Cabling, ...HW_SUPPLY_ICONS };

/* ---------- process steps (160 x 130) ---------- */
const PAssess = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="30" y="16" width="70" height="92" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <rect x="42" y="32" width="38" height="7" rx="3.5" fill={DEEP} opacity="0.28" /><rect x="42" y="48" width="46" height="7" rx="3.5" fill={DEEP} opacity="0.2" /><rect x="42" y="64" width="30" height="7" rx="3.5" fill={DEEP} opacity="0.2" />
    <circle cx="104" cy="84" r="20" fill={B(id)} /><circle cx="104" cy="84" r="9" fill="#fff" opacity="0.85" /><path d="M118 98 l14 14" stroke={DEEP} strokeWidth="7" strokeLinecap="round" />
    <Ground cy={118} rx={50} />
  </Icon>
);
const PPlan = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="26" y="24" width="108" height="80" rx="20" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <rect x="26" y="24" width="108" height="26" rx="20" fill={B(id)} />
    {range(3).map((i) => <circle key={i} cx={50 + i * 30} cy="70" r="8" fill={i === 1 ? "url(#" + id + "-a)" : B(id)} opacity={i === 1 ? 1 : 0.8} />)}
    <path d="M58 70 H72 M88 70 H102" stroke={DEEP} strokeWidth="3.4" strokeLinecap="round" strokeDasharray="1 7" />
    <rect x="44" y="88" width="72" height="6" rx="3" fill={DEEP} opacity="0.2" />
    <Ground cy={116} rx={54} />
  </Icon>
);
const PProcure = ({ id }: P) => (
  <Icon id={id}><Halo />
    <path d="M80 18 L128 38 V82 L80 102 L32 82 V38 Z" fill={B(id)} />
    <path d="M80 18 L128 38 L80 58 L32 38 Z" fill="#fff" opacity="0.28" />
    <path d="M80 58 V102" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" />
    <rect x="52" y="60" width="26" height="12" rx="6" transform="rotate(26 52 60)" fill={W(id)} />
    <circle cx="124" cy="94" r="14" style={DOT} /><path d="M117 94 l5 5 l9 -10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={116} rx={48} />
  </Icon>
);
const PDeploy = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="34" y="16" width="64" height="94" rx="18" fill={B(id)} /><Shine x={40} y={20} w={52} r={4} />
    {range(3).map((i) => <g key={i}><rect x="42" y={30 + i * 26} width="48" height="20" rx="8" fill={W(id)} /><circle cx="52" cy={40 + i * 26} r="3" style={DOT} /></g>)}
    <circle cx="112" cy="86" r="24" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <path d="M100 86 l9 9 l15 -17" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={118} rx={54} />
  </Icon>
);
export const PROCESS_ICONS: Record<ProcessIconKey, (p: P) => ReactElement> = { assess: PAssess, plan: PPlan, procure: PProcure, deploy: PDeploy };

/* ---------- benefit cards (48 x 48; "resilience" is shown large with the continuity illustration) ---------- */
const BPerformance = ({ id }: P) => (
  <Icon id={id}>
    <path d="M5 32 a19 19 0 1 1 38 0 v1 a5 5 0 0 1 -5 5 H10 a5 5 0 0 1 -5 -5z" fill={B(id)} />
    <path d="M13 31 a11 11 0 0 1 22 0" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 33 L32 21" stroke={DEEP} strokeWidth="4" strokeLinecap="round" /><circle cx="24" cy="33" r="4.5" fill={W(id)} stroke={DEEP} strokeWidth="2.6" />
  </Icon>
);
const BCost = ({ id }: P) => (
  <Icon id={id}>
    <circle cx="24" cy="24" r="19" fill={B(id)} />
    <path d="M27 9 L15 27 h8 l-2 12 l12 -18 h-8 z" fill="#fff" opacity="0.92" />
    <circle cx="37" cy="12" r="6" style={DOT} />
  </Icon>
);
const BResilience = ({ id }: P) => (
  <Icon id={id}>
    <path d="M24 4 l17 6 v12 c0 10 -7 17 -17 22 C14 39 7 32 7 22 V10 z" fill={B(id)} />
    <path d="M16 23 l6 6 l11 -12" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const BGrowth = ({ id }: P) => (
  <Icon id={id}>
    <rect x="6" y="28" width="10" height="14" rx="5" fill={B(id)} opacity="0.7" /><rect x="19" y="19" width="10" height="23" rx="5" fill={B(id)} opacity="0.85" /><rect x="32" y="9" width="10" height="33" rx="5" fill={B(id)} />
    <circle cx="11" cy="14" r="6" style={DOT} /><path d="M11 17.5 v-7 M7.8 13.4 l3.2 -3.2 l3.2 3.2" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const BSecurity = ({ id }: P) => (
  <Icon id={id}>
    <path d="M24 4 l17 6 v12 c0 10 -7 17 -17 22 C14 39 7 32 7 22 V10 z" fill={B(id)} />
    <rect x="16" y="22" width="16" height="13" rx="4" fill="#fff" /><path d="M19 22 v-3.500 a5 5 0 0 1 10 0 V22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="24" cy="28.500" r="2" style={DOT} />
  </Icon>
);
const NetworkFeature = ({ id }: P) => (
  <Icon id={id}><Halo />
    <rect x="52" y="10" width="56" height="34" rx="13" fill={B(id)} />{range(4).map((i) => <rect key={i} x={60 + i * 11} y="23" width="8" height="12" rx="3" fill={W(id)} />)}
    <rect x="12" y="74" width="56" height="34" rx="13" fill={B(id)} opacity="0.9" />{range(4).map((i) => <rect key={i} x={20 + i * 11} y="87" width="8" height="12" rx="3" fill={W(id)} />)}
    <rect x="92" y="74" width="56" height="34" rx="13" fill={B(id)} opacity="0.9" />{range(4).map((i) => <rect key={i} x={100 + i * 11} y="87" width="8" height="12" rx="3" fill={W(id)} />)}
    <path d="M70 44 L40 74 M90 44 L120 74 M68 91 H92" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
    <path d="M78 44 L48 74 M98 44 L128 74" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    <path d="M80 50 l20 7 v14 c0 12 -9 18 -20 23 c-11 -5 -20 -11 -20 -23 V57 z" fill={W(id)} stroke={DEEP} strokeWidth="4" strokeLinejoin="round" transform="translate(0 -4)" />
    <path d="M71 70 l7 7 l12 -13" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -4)" />
    <Ground cy={118} rx={62} />
  </Icon>
);
export const BENEFIT_FEATURE_ICONS: Record<BenefitFeatureKey, (p: P) => ReactElement> = { continuity: ContinuityCard, network: NetworkFeature, ...HW_FEATURE_ICONS };
export const BENEFIT_ICONS: Record<BenefitIconKey, (p: P) => ReactElement> = { performance: BPerformance, cost: BCost, resilience: BResilience, growth: BGrowth, security: BSecurity };

/* ---------- capabilities, networking set (160 x 130) ---------- */
const OptimiseCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <circle cx="80" cy="68" r="46" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <path d="M44 86 a40 40 0 1 1 72 0" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" opacity="0.25" />
    <path d="M44 86 a40 40 0 0 1 22 -42" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="9" strokeLinecap="round" />
    <path d="M66 44 a40 40 0 0 1 32 -2" fill="none" stroke={B(id)} strokeWidth="9" strokeLinecap="round" />
    <path d="M80 74 L102 50" stroke={DEEP} strokeWidth="6" strokeLinecap="round" /><circle cx="80" cy="74" r="9" fill={B(id)} />
    <circle cx="128" cy="26" r="14" style={DOT} /><path d="M128 33 V19 M121 26 l7 -7 l7 7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <Ground cy={120} rx={52} />
  </Icon>
);
const DesignCard = ({ id }: P) => (
  <Icon id={id}><Halo />
    <circle cx="80" cy="26" r="15" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx="80" cy="26" r="5" fill={B(id)} />
    <path d="M80 41 V54 M80 54 H40 V68 M80 54 H120 V68" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="14" y="68" width="52" height="28" rx="11" fill={B(id)} />{range(4).map((i) => <rect key={i} x={21 + i * 10} y="78" width="7" height="10" rx="3" fill={W(id)} />)}
    <rect x="94" y="68" width="52" height="28" rx="11" fill={B(id)} opacity="0.9" />{range(4).map((i) => <rect key={i} x={101 + i * 10} y="78" width="7" height="10" rx="3" fill={W(id)} />)}
    <circle cx="80" cy="96" r="14" style={DOT} /><path d="M80 89 v14 M73 96 h14" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" />
    <Ground cy={120} rx={56} />
  </Icon>
);
export const CAPABILITY_ICONS: Record<CapabilityIconKey, (p: P) => ReactElement> = { rack: Rack, blade: Blade, virtual: Virtual, "shared-storage": SharedStorage, "file-backup": FileBackup, recovery: RecoveryCap, optimise: OptimiseCard, wireless: Wireless, protection: Security, design: DesignCard, managed: SupportCard, ...HW_CAPABILITY_ICONS };
