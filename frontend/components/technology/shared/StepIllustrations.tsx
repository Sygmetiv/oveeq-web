import { useId, type ReactElement } from "react";

export type StepIllustrationKey = "assess" | "specify" | "deploy" | "support";

const BLOB = "M30 64 C26 36 52 12 82 14 C116 16 140 36 136 68 C132 100 104 118 74 114 C48 111 33 92 30 64 Z";
const ACC = { fill: "var(--art-main, #2f7bff)" };
/** small accent dots: the vendor palette's second hue */
const DOT = { fill: "var(--art-accent, #2f7bff)" };

/** Shared defs: strong blue gradient, soft white-blue, pale blob behind the art. */
function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--art-main-hi, #4d92ff)" />
        <stop offset="1" stopColor="var(--art-deep, #0a3ec2)" />
      </linearGradient>
      <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="var(--art-soft, #dbe9ff)" />
      </linearGradient>
    </defs>
  );
}

const Blob = () => <path d={BLOB} style={ACC} opacity="0.14" />;

function Assess({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} />
      <Blob />
      <rect x="40" y="20" width="68" height="92" rx="10" fill={`url(#${id}-w)`} stroke="var(--art-deep, #0a3ec2)" strokeWidth="3" />
      <rect x="61" y="12" width="26" height="15" rx="6" fill={`url(#${id}-b)`} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 22})`}>
          <circle cx="56" cy="46" r="7" fill={`url(#${id}-b)`} />
          <path d="M52.5 46 l2.5 2.5 l5 -5.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="70" y="43" width={i === 1 ? 24 : 30} height="6" rx="3" fill="var(--art-deep, #0a3ec2)" opacity="0.28" />
        </g>
      ))}
      <circle cx="108" cy="86" r="18" fill="#fff" fillOpacity="0.7" stroke="var(--art-main, #2f7bff)" strokeWidth="6" />
      <path d="M121 99 L136 114" stroke="var(--art-main, #2f7bff)" strokeWidth="8" strokeLinecap="round" />
      <path d="M100 80 a10 10 0 0 1 8 -5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Specify({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} />
      <Blob />
      <rect x="30" y="20" width="86" height="90" rx="9" fill={`url(#${id}-b)`} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity="0.28" stroke="#fff" strokeWidth="1">
          <line x1={46 + i * 22} y1="30" x2={46 + i * 22} y2="100" />
          <line x1="40" y1={36 + i * 20} x2="106" y2={36 + i * 20} />
        </g>
      ))}
      <rect x="48" y="44" width="46" height="34" rx="3" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M48 90 H94 M48 86 V94 M94 86 V94" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <g transform="rotate(-38 118 96)">
        <rect x="84" y="88" width="70" height="16" rx="3" fill="#fff" stroke="var(--art-deep, #0a3ec2)" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={94 + i * 10} y1="88" x2={94 + i * 10} y2={i % 2 ? 95 : 98} stroke="var(--art-deep, #0a3ec2)" strokeWidth="2" />
        ))}
      </g>
      <g transform="rotate(28 120 52)">
        <rect x="114" y="24" width="12" height="46" rx="3" style={ACC} />
        <polygon points="114,70 126,70 120,84" fill="#fff" stroke="var(--art-deep, #0a3ec2)" strokeWidth="2" strokeLinejoin="round" />
        <rect x="114" y="24" width="12" height="9" rx="3" fill="var(--art-deep, #0a3ec2)" />
      </g>
    </>
  );
}

function Deploy({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} />
      <Blob />
      <rect x="42" y="42" width="76" height="72" rx="11" fill={`url(#${id}-b)`} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="51" y={51 + i * 20} width="58" height="15" rx="5" fill={`url(#${id}-w)`} />
          <circle cx="61" cy={58.5 + i * 20} r="3" style={DOT} />
          <rect x="71" y={56 + i * 20} width="28" height="5" rx="2.5" fill="var(--art-deep, #0a3ec2)" opacity="0.3" />
        </g>
      ))}
      <circle cx="80" cy="24" r="17" style={ACC} />
      <circle cx="80" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M80 32 V17 M72.5 24 L80 16.5 L87.5 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Support({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} />
      <Blob />
      <path d="M32 80 V70 a30 30 0 0 1 60 0 V80" fill="none" stroke={`url(#${id}-b)`} strokeWidth="9" strokeLinecap="round" />
      <rect x="22" y="74" width="21" height="34" rx="10.5" fill={`url(#${id}-b)`} />
      <rect x="81" y="74" width="21" height="34" rx="10.5" fill={`url(#${id}-b)`} />
      <rect x="26" y="78" width="7" height="14" rx="3.5" fill="#fff" opacity="0.5" />
      <path d="M91 104 C91 118 80 118 66 118" fill="none" stroke="var(--art-deep, #0a3ec2)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="62" cy="118" r="6" style={ACC} />
      <path d="M94 14 h38 a12 12 0 0 1 12 12 v14 a12 12 0 0 1 -12 12 h-22 l-12 11 v-11 h-4 a12 12 0 0 1 -12 -12 v-14 a12 12 0 0 1 12 -12 z" fill={`url(#${id}-w)`} stroke="var(--art-deep, #0a3ec2)" strokeWidth="3" strokeLinejoin="round" transform="translate(-14 -2) scale(0.95)" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={92 + i * 13} cy="38" r="3.8" style={ACC} />
      ))}
    </>
  );
}

const ART: Record<StepIllustrationKey, (p: { id: string }) => ReactElement> = { assess: Assess, specify: Specify, deploy: Deploy, support: Support };

/** Original soft-gradient illustration for a process step. Decorative: the card text carries the meaning. */
export default function StepIllustration({ name, className }: { name: StepIllustrationKey; className?: string }) {
  const id = useId().replace(/:/g, "");
  const Art = ART[name];
  return (
    <svg className={className} viewBox="0 0 160 130" aria-hidden="true" focusable="false">
      <Art id={id} />
    </svg>
  );
}
