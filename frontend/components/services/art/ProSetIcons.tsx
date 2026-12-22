import type { ReactElement } from "react";
import { DEEP, DOT, Ground, Halo, Icon, MAIN, Shine } from "./parts";

/**
 * Illustrations for the Professional Services pages (category and the three service layouts).
 * Same recipe as SectionIcons / HwSetIcons: filled rounded shapes on a halo, --art-* colours with fallbacks, decorative only. All 160 x 130.
 */
type P = { id: string };
type C = (p: P) => ReactElement;
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;

/* ---------- ways to work with us ---------- */
const Project: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="30" y="22" width="76" height="82" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <rect x="52" y="14" width="32" height="16" rx="8" fill={B(id)} />
    {[0, 1, 2].map((i) => <g key={i}><circle cx="47" cy={52 + i * 20} r="6" style={i < 2 ? MAIN : DOT} /><rect x="60" y={49 + i * 20} width={i === 1 ? 30 : 38} height="6" rx="3" fill={DEEP} opacity="0.5" /></g>)}
    <g transform="translate(96 62)"><circle cx="20" cy="20" r="20" fill={B(id)} /><path d="M10 20 l7 7 l13 -14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
  </Icon>
);
const Managed: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M80 18 l34 13 v28 c0 22 -15 36 -34 45 c-19 -9 -34 -23 -34 -45 v-28z" fill={B(id)} />
    <path d="M80 18 l34 13 v28 c0 22 -15 36 -34 45z" fill="#04060f" opacity="0.12" />
    <path d="M64 66 a16 16 0 1 1 32 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <path d="M96 66 v4 a8 8 0 0 1 -8 8 h-6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <circle cx="80" cy="80" r="5" style={DOT} />
    <circle cx="122" cy="40" r="10" style={DOT} /><path d="M117 40 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
const OnDemand: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="22" y="26" width="92" height="64" rx="22" fill={B(id)} /><path d="M40 90 l-6 20 l24 -16z" fill={B(id)} />
    <Shine x={34} y={32} w={58} />
    <path d="M70 42 l-14 24 h14 l-5 20 l24 -30 h-15 l8 -14z" style={DOT} />
    <circle cx="124" cy="96" r="16" fill={W(id)} stroke={DEEP} strokeWidth="3" /><path d="M124 87 v10 l7 4" fill="none" stroke={DEEP} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
export const PRO_MODEL_ICONS: C[] = [Project, Managed, OnDemand];

/* ---------- the four phases ---------- */
const Discover: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <circle cx="70" cy="58" r="34" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <circle cx="70" cy="58" r="22" fill={B(id)} opacity="0.2" />
    <path d="M52 62 l10 -12 l8 8 l12 -16" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="98" y="82" width="46" height="14" rx="7" transform="rotate(42 98 82)" fill={B(id)} />
    <circle cx="116" cy="34" r="9" style={DOT} />
  </Icon>
);
const Design: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="24" y="22" width="84" height="72" rx="18" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <rect x="38" y="36" width="26" height="18" rx="6" fill={B(id)} /><rect x="72" y="36" width="24" height="10" rx="5" style={DOT} />
    <rect x="38" y="62" width="58" height="8" rx="4" fill={DEEP} opacity="0.4" /><rect x="38" y="76" width="40" height="8" rx="4" fill={DEEP} opacity="0.25" />
    <path d="M100 100 l26 -50 l12 8 l-24 52 l-18 6z" fill={B(id)} /><path d="M126 50 l12 8" stroke="#fff" strokeWidth="3" opacity="0.5" />
  </Icon>
);
const Deliver: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M24 98 C50 98 50 66 78 66 C106 66 106 34 134 30" fill="none" stroke={W(id)} strokeWidth="20" strokeLinecap="round" />
    <path d="M24 98 C50 98 50 66 78 66 C106 66 106 34 134 30" fill="none" stroke={DEEP} strokeWidth="2.500" strokeLinecap="round" strokeDasharray="2 10" opacity="0.5" />
    <circle cx="30" cy="97" r="13" style={MAIN} /><circle cx="30" cy="97" r="5" fill="#fff" />
    <g transform="translate(112 6)"><path d="M2 54 V0" stroke={DEEP} strokeWidth="4" strokeLinecap="round" /><path d="M4 2 h30 l-8 11 l8 11 h-30z" style={DOT} /></g>
    <circle cx="80" cy="66" r="11" style={MAIN} />
  </Icon>
);
const Support: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <circle cx="62" cy="44" r="18" fill={B(id)} /><path d="M26 98 a36 32 0 0 1 72 0z" fill={B(id)} opacity="0.9" />
    <path d="M50 44 a12 12 0 0 1 24 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><rect x="45" y="42" width="8" height="12" rx="4" fill="#fff" /><rect x="71" y="42" width="8" height="12" rx="4" fill="#fff" />
    <rect x="92" y="30" width="46" height="34" rx="14" fill={W(id)} stroke={DEEP} strokeWidth="3" /><path d="M104 47 h22" stroke={DEEP} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <path d="M100 64 l-4 12 l14 -8" fill={W(id)} stroke={DEEP} strokeWidth="3" strokeLinejoin="round" />
  </Icon>
);
export const PRO_PHASE_ICONS: C[] = [Discover, Design, Deliver, Support];

/* ---------- panels of the showcase layout ---------- */
const PanelChallenge: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <path d="M24 98 C34 52 66 80 78 52 C90 24 120 52 136 30" fill="none" stroke={B(id)} strokeWidth="14" strokeLinecap="round" opacity="0.5" />
    <circle cx="44" cy="70" r="16" style={MAIN} /><circle cx="108" cy="46" r="16" style={DOT} />
    <rect x="62" y="68" width="38" height="30" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="3" />
    <path d="M72 83 h18" stroke={DEEP} strokeWidth="4" strokeLinecap="round" />
  </Icon>
);
const PanelApproach: C = ({ id }) => (
  <Icon id={id}><Halo /><Ground />
    <rect x="22" y="70" width="34" height="32" rx="10" fill={B(id)} opacity="0.6" /><rect x="62" y="46" width="34" height="56" rx="10" fill={B(id)} opacity="0.8" /><rect x="102" y="22" width="34" height="80" rx="10" fill={B(id)} />
    <path d="M30 56 L70 36 L112 14" fill="none" stroke={DEEP} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" opacity="0.6" />
    <circle cx="119" cy="14" r="10" style={DOT} /><path d="M114 14 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);
export const PRO_PANEL_ICONS: C[] = [PanelChallenge, PanelApproach];
