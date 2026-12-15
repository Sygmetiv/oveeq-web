import type { ReactElement } from "react";
import type { OverviewArtKey } from "@/lib/content/types";
import { HW_OVERVIEW_SCENES } from "./HwSetIcons";
import { DEEP, DOT, Icon, MAIN, Shine } from "./parts";

/**
 * Overview scene (400 x 340) for the oval panel: a tall server rack, a wide storage array and a white backup tile with a cloud,
 * joined by dotted links. Filled, rounded, in the page's --art-* colours (each with a fallback). Decorative: the wrapper gives the label.
 */
type P = { id: string };
const B = (id: string) => `url(#${id}-b)`;
const W = (id: string) => `url(#${id}-w)`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const ServersStorageScene = ({ id }: P) => (
  <Icon id={id}>
    <circle cx="200" cy="170" r="150" style={MAIN} opacity="0.1" />
    <circle cx="200" cy="170" r="104" style={MAIN} opacity="0.1" />
    {/* rack */}
    <rect x="52" y="34" width="124" height="256" rx="24" fill={B(id)} />
    <Shine x={60} y={38} w={108} r={5} />
    <rect x="60" y="46" width="108" height="236" rx="17" fill="#04060f" opacity="0.16" />
    {range(5).map((i) => (
      <g key={i}>
        <rect x="68" y={54 + i * 45} width="92" height="37" rx="12" fill={W(id)} />
        <circle cx="82" cy={72.5 + i * 45} r="4" style={i % 2 ? MAIN : DOT} />
        <rect x="96" y={66 + i * 45} width="50" height="6" rx="3" fill={DEEP} opacity="0.3" />
        <rect x="96" y={78 + i * 45} width="32" height="6" rx="3" fill={DEEP} opacity="0.18" />
      </g>
    ))}
    {/* links */}
    <path d="M176 112 H222 M278 168 V212" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
    {/* backup tile */}
    <rect x="222" y="52" width="122" height="116" rx="32" fill={W(id)} stroke={DEEP} strokeWidth="4" />
    <circle cx="258" cy="118" r="15" style={DOT} /><circle cx="285" cy="106" r="22" style={DOT} /><circle cx="314" cy="119" r="14" style={DOT} />
    <rect x="248" y="116" width="78" height="17" rx="8.5" style={DOT} />
    <path d="M285 128 V96 M273 108 l12 -12 l12 12" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* storage array */}
    <rect x="196" y="212" width="170" height="82" rx="22" fill={B(id)} />
    <Shine x={204} y={216} w={154} r={5} />
    {range(5).map((i) => <rect key={i} x={210 + i * 29} y="236" width="21" height="44" rx="8" fill={W(id)} />)}
    <circle cx="350" cy="226" r="3.4" style={DOT} />
    <ellipse cx="200" cy="306" rx="158" ry="11" fill="#04060f" opacity="0.14" />
  </Icon>
);

const NetworkingScene = ({ id }: P) => (
  <Icon id={id}>
    <circle cx="200" cy="170" r="150" style={MAIN} opacity="0.1" />
    <circle cx="200" cy="170" r="104" style={MAIN} opacity="0.1" />
    {/* access point with signal arcs */}
    <path d="M118 124 a60 50 0 0 1 100 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="8" strokeLinecap="round" opacity="0.35" />
    <path d="M134 118 a42 36 0 0 1 68 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="8" strokeLinecap="round" opacity="0.65" />
    <path d="M150 112 a26 22 0 0 1 36 0" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="8" strokeLinecap="round" />
    <path d="M122 176 a46 40 0 0 1 92 0 z" fill={B(id)} /><Shine x={138} y={146} w={60} r={5} />
    <rect x="112" y="174" width="112" height="20" rx="10" fill={W(id)} stroke={DEEP} strokeWidth="4" /><circle cx="168" cy="184" r="3.600" style={DOT} />
    <path d="M168 196 V222" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
    {/* switch */}
    <rect x="48" y="224" width="232" height="72" rx="22" fill={B(id)} /><Shine x={56} y={228} w={216} r={5} />
    {range(8).map((i) => <rect key={i} x={64 + i * 26} y="246" width="18" height="30" rx="6" fill={W(id)} />)}
    <circle cx="262" cy="236" r="3.600" style={DOT} />
    {/* shield */}
    <path d="M296 224 C316 224 326 214 330 202" fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
    <path d="M318 70 l58 20 v48 c0 38 -24 58 -58 74 c-34 -16 -58 -36 -58 -74 V90 z" fill={W(id)} stroke={DEEP} strokeWidth="5" strokeLinejoin="round" />
    <path d="M292 134 l20 20 l34 -38" fill="none" style={{ stroke: "var(--art-accent, #22b8e6)" }} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="200" cy="306" rx="158" ry="11" fill="#04060f" opacity="0.14" />
  </Icon>
);

export const OVERVIEW_ART: Record<OverviewArtKey, (p: P) => ReactElement> = { "servers-storage": ServersStorageScene, networking: NetworkingScene, ...HW_OVERVIEW_SCENES };
