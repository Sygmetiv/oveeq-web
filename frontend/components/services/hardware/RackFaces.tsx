import type { ReactElement } from "react";

/**
 * Front-panel drawings (faceplates) for the six hardware services, in one drawing language: thin navy line work (currentColor),
 * the cool cyan accent (--sv-decor) for LEDs and ports, no text. Each drawing is 216 x 74 units.
 * Used inside the rack elevation (one per bay) and, scaled up, as the hardware service illustrations (ServiceArt).
 */
export const FACE_W = 216;
export const FACE_H = 74;

const Screws = () => (
  <>
    {[[5, 5], [FACE_W - 5, 5], [5, FACE_H - 5], [FACE_W - 5, FACE_H - 5]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" className="hw-f-line" />
    ))}
  </>
);
const Led = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="2.4" className="hw-f-acc hw-f-fill" />;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const server = (y: number, bays: number) => (
  <g transform={`translate(0 ${y})`}>
    <rect x="0" y="0" width={FACE_W} height="33" rx="2" className="hw-f-line hw-f-paper" />
    <Led x={13} y={11} />
    <Led x={13} y={22} />
    {range(bays).map((i) => (
      <g key={i}>
        <rect x={30 + i * ((FACE_W - 60) / bays)} y="7" width={(FACE_W - 60) / bays - 4} height="19" rx="1.5" className="hw-f-line" />
        <path d={`M${34 + i * ((FACE_W - 60) / bays)} 16.5h${(FACE_W - 60) / bays - 12}`} className="hw-f-line" opacity="0.5" />
      </g>
    ))}
    <rect x={FACE_W - 22} y="9" width="14" height="15" rx="2" className="hw-f-line" />
  </g>
);

const FACES: Record<string, ReactElement> = {
  "servers-storage": (
    <g>
      {server(0, 8)}
      {server(40, 6)}
    </g>
  ),
  networking: (
    <g>
      <rect x="0" y="0" width={FACE_W} height="38" rx="2" className="hw-f-line hw-f-paper" />
      {range(12).map((i) => (
        <g key={i}>
          <rect x={14 + i * 15.5} y="8" width="11" height="9" rx="1" className="hw-f-line" />
          <rect x={14 + i * 15.5} y="21" width="11" height="9" rx="1" className="hw-f-line" />
        </g>
      ))}
      <Led x={FACE_W - 14} y={12} />
      <Led x={FACE_W - 14} y={26} />
      <rect x="0" y="44" width={FACE_W} height="30" rx="2" className="hw-f-line hw-f-paper" />
      {range(12).map((i) => (
        <circle key={i} cx={19 + i * 16.2} cy="59" r="4.6" className="hw-f-acc" />
      ))}
    </g>
  ),
  "security-appliances": (
    <g>
      <rect x="0" y="0" width={FACE_W} height={FACE_H} rx="2" className="hw-f-line hw-f-paper" />
      <path d="M32 14l17 6v14c0 12-8 19-17 22-9-3-17-10-17-22V20z" className="hw-f-line" />
      <path d="M24 34l6 6 11-12" className="hw-f-acc" />
      {range(8).map((i) => (
        <rect key={i} x={72 + i * 17} y="22" width="12" height="12" rx="1.5" className="hw-f-line" />
      ))}
      <Led x={74} y={52} />
      <Led x={88} y={52} />
      <Led x={102} y={52} />
      <path d="M126 52h78" className="hw-f-line" opacity="0.5" />
    </g>
  ),
  communication: (
    <g>
      <rect x="0" y="0" width={FACE_W} height={FACE_H} rx="2" className="hw-f-line hw-f-paper" />
      <rect x="14" y="12" width="72" height="26" rx="2" className="hw-f-line" />
      <path d="M22 22h40M22 30h26" className="hw-f-acc" />
      <path d="M14 50c10-6 22-6 32 0l-3 8c-8-3-18-3-26 0z" className="hw-f-line" />
      {range(12).map((i) => (
        <circle key={i} cx={112 + (i % 4) * 22} cy={18 + Math.floor(i / 4) * 17} r="5" className="hw-f-line" />
      ))}
      <Led x={FACE_W - 14} y={12} />
    </g>
  ),
  workstations: (
    <g>
      <rect x="0" y="0" width={FACE_W} height={FACE_H} rx="2" className="hw-f-line hw-f-paper" />
      {range(3).map((i) => (
        <g key={i} transform={`translate(${10 + i * 67} 12)`}>
          <rect width="58" height="50" rx="3" className="hw-f-line" />
          <circle cx="10" cy="40" r="3.2" className="hw-f-acc" />
          <path d="M22 40h26" className="hw-f-line" />
          {range(4).map((k) => (
            <path key={k} d={`M10 ${10 + k * 5}h38`} className="hw-f-line" opacity="0.45" />
          ))}
        </g>
      ))}
    </g>
  ),
  "power-dc": (
    <g>
      <rect x="0" y="0" width={FACE_W} height="46" rx="2" className="hw-f-line hw-f-paper" />
      <rect x="12" y="9" width="52" height="19" rx="2" className="hw-f-line" />
      <path d="M22 18h22M22 24h12" className="hw-f-acc" />
      {range(5).map((i) => (
        <rect key={i} x={80 + i * 25} y="9" width="19" height="28" rx="2" className="hw-f-line" />
      ))}
      <path d="M92 31l5-14h-5l7-8" className="hw-f-acc" transform="translate(0 4)" />
      <rect x="0" y="52" width={FACE_W} height="22" rx="2" className="hw-f-line hw-f-paper" />
      {range(8).map((i) => (
        <rect key={i} x={14 + i * 24.5} y="58" width="14" height="10" rx="2" className="hw-f-acc" />
      ))}
    </g>
  ),
};

/** The faceplate of one service, 216 x 74 units, ready to be placed inside an <svg>. */
export default function BayFace({ slug }: { slug: string }) {
  return (
    <g className="hw-face">
      {FACES[slug] ?? <rect width={FACE_W} height={FACE_H} rx="2" className="hw-f-line" />}
      <Screws />
    </g>
  );
}

export const HW_SLUGS = Object.keys(FACES);
