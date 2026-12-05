import { useId, type ReactElement } from "react";

export type VendorArtKey =
  | "switch" | "wireless" | "firewall" | "identity" | "collab" | "cloud" | "mfa"
  | "loadbalancer" | "ddos" | "nas" | "backup" | "surveillance" | "timelock" | "integration" | "geo" | "nginx"
  | "cloudservices" | "ups" | "rack" | "monitoring" | "fiberpath" | "cabling" | "cablemanager"
  // Cybersecurity
  | "endpoint" | "email-security" | "siem" | "dlp" | "zero-trust" | "sase" | "cloud-posture" | "web-app" | "patching";

const ACC = { fill: "var(--vendor-accent, #2f7bff)" };
const BLOB = "M30 64 C26 36 52 12 82 14 C116 16 140 36 136 68 C132 100 104 118 74 114 C48 111 33 92 30 64 Z";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4d92ff" />
        <stop offset="1" stopColor="#0a3ec2" />
      </linearGradient>
      <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#dbe9ff" />
      </linearGradient>
    </defs>
  );
}
const Blob = () => <path d={BLOB} style={ACC} opacity="0.14" />;

function Switch({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="20" y="48" width="120" height="40" rx="10" fill={`url(#${id}-b)`} />
      <rect x="20" y="48" width="120" height="14" rx="7" fill="#fff" opacity="0.25" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={30 + i * 13} y="66" width="9" height="12" rx="2" fill={`url(#${id}-w)`} />
          <circle cx={34.5 + i * 13} cy="58" r="1.8" style={ACC} />
        </g>
      ))}
      <path d="M40 48 V32 M80 48 V26 M120 48 V32" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      <ellipse cx="80" cy="100" rx="52" ry="5" fill="#04060f" opacity="0.1" />
    </>
  );
}

function Wireless({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M44 92 a36 28 0 0 1 72 0 z" fill={`url(#${id}-b)`} />
      <path d="M52 86 a28 18 0 0 1 30 -14" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <rect x="40" y="90" width="80" height="9" rx="4.5" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />
      <circle cx="80" cy="94.5" r="2.2" style={ACC} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${64 - i * 9} ${50 - i * 6} a${22 + i * 9} ${22 + i * 9} 0 0 1 ${32 + i * 18} 0`} fill="none" style={{ stroke: "var(--vendor-accent, #2f7bff)" }} strokeWidth="4.5" strokeLinecap="round" opacity={1 - i * 0.25} />
      ))}
    </>
  );
}

function Firewall({ id }: { id: string }) {
  const sh = "M80 14 L120 28 V60 C120 84 103 100 80 110 C57 100 40 84 40 60 V28 Z";
  return (
    <>
      <Defs id={id} /><Blob />
      <path d={sh} fill={`url(#${id}-b)`} />
      <path d="M80 14 L120 28 V60 C120 84 103 100 80 110 Z" fill="#04060f" opacity="0.12" />
      <path d="M50 34 L80 23" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <g stroke="#fff" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round">
        <path d="M58 52 H102 M58 66 H102 M58 80 H102" />
        <path d="M72 52 V66 M90 66 V80 M72 80 V86" />
      </g>
    </>
  );
}

function Identity({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="32" y="30" width="96" height="68" rx="12" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" />
      <circle cx="62" cy="58" r="12" fill={`url(#${id}-b)`} />
      <path d="M42 86 a20 14 0 0 1 40 0 z" fill={`url(#${id}-b)`} />
      <rect x="92" y="48" width="26" height="6" rx="3" fill="#0a3ec2" opacity="0.3" />
      <rect x="92" y="62" width="20" height="6" rx="3" fill="#0a3ec2" opacity="0.3" />
      <circle cx="116" cy="92" r="15" style={ACC} />
      <path d="M109 92 l5 5 l9 -10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Collab({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="24" y="28" width="112" height="70" rx="11" fill={`url(#${id}-b)`} />
      <rect x="24" y="28" width="112" height="22" rx="11" fill="#fff" opacity="0.18" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={34 + (i % 2) * 52} y={42 + Math.floor(i / 2) * 26} width="44" height="22" rx="6" fill={`url(#${id}-w)`} opacity="0.95" />
          <circle cx={46 + (i % 2) * 52} cy={53 + Math.floor(i / 2) * 26} r="5" style={ACC} />
        </g>
      ))}
      <path d="M68 98 h24 l-4 10 h-16 z" fill="#0a3ec2" opacity="0.7" />
      <rect x="56" y="108" width="48" height="6" rx="3" fill="#0a3ec2" />
    </>
  );
}

function Cloud({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M52 78 a18 18 0 0 1 2 -36 a26 26 0 0 1 50 6 a15 15 0 0 1 -2 30 z" fill={`url(#${id}-b)`} />
      <path d="M58 52 a18 14 0 0 1 22 -8" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 100 V82 M80 82 L64 74 M80 82 L96 74" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <rect x="56" y="98" width="48" height="14" rx="6" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />
      <circle cx="66" cy="105" r="2" style={ACC} /><circle cx="74" cy="105" r="2" style={ACC} />
      <circle cx="58" cy="70" r="4.5" style={ACC} />
    </>
  );
}

function Mfa({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="52" y="14" width="56" height="102" rx="12" fill={`url(#${id}-b)`} />
      <rect x="58" y="26" width="44" height="78" rx="6" fill={`url(#${id}-w)`} />
      <circle cx="80" cy="56" r="14" style={ACC} />
      <path d="M73 56 l5 5 l9 -10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={66 + i * 9.4} cy="84" r="3" fill="#0a3ec2" opacity="0.5" />
      ))}
      <rect x="72" y="19" width="16" height="3" rx="1.5" fill="#fff" opacity="0.5" />
    </>
  );
}

const STROKE = { stroke: "var(--vendor-accent, #2f7bff)" };
const SHIELD = "M80 14 L120 28 V60 C120 84 103 100 80 110 C57 100 40 84 40 60 V28 Z";
const Shadow = ({ y = 116, rx = 46 }: { y?: number; rx?: number }) => <ellipse cx="80" cy={y} rx={rx} ry="5" fill="#04060f" opacity="0.1" />;

/** A small white server box with an accent light, used by several illustrations */
function Box({ id, x, y, w = 30, h = 24 }: { id: string; x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />
      <circle cx={x + 8} cy={y + h / 2} r="2.2" style={ACC} />
      <rect x={x + 14} y={y + h / 2 - 2} width={w - 21} height="4" rx="2" fill="#0a3ec2" opacity="0.3" />
    </g>
  );
}

function LoadBalancer({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="48" y="14" width="64" height="30" rx="10" fill={`url(#${id}-b)`} />
      <rect x="48" y="14" width="64" height="11" rx="5.5" fill="#fff" opacity="0.25" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={62 + i * 12} cy="34" r="2.4" fill="#fff" opacity="0.9" />)}
      <path d="M80 44 V62 M80 62 L36 80 M80 62 V80 M80 62 L124 80" fill="none" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <Box id={id} x={21} y={80} /><Box id={id} x={65} y={80} /><Box id={id} x={109} y={80} />
      <Shadow y={114} rx={58} />
    </>
  );
}

function Ddos({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <g fill="none" style={STROKE} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 7">
        <path d="M8 40 H44 M8 62 H38 M8 84 H44" />
      </g>
      <path d="M120 40 l10 -6 M122 62 H138 M120 84 l10 6" stroke="#0a3ec2" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g transform="translate(14 0) scale(.88 1)">
        <path d={SHIELD} fill={`url(#${id}-b)`} />
        <path d="M80 14 L120 28 V60 C120 84 103 100 80 110 Z" fill="#04060f" opacity="0.12" />
        <path d="M50 34 L80 23" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M62 62 H72 L78 48 L86 76 L92 62 H102" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="62" r="5" style={ACC} />
    </>
  );
}

function Nas({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="34" y="14" width="92" height="94" rx="14" fill={`url(#${id}-b)`} />
      <rect x="34" y="14" width="92" height="22" rx="11" fill="#fff" opacity="0.18" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="44" y={24 + i * 20} width="72" height="14" rx="5" fill={`url(#${id}-w)`} />
          <rect x="50" y={29 + i * 20} width="34" height="4" rx="2" fill="#0a3ec2" opacity="0.3" />
          <circle cx="106" cy={31 + i * 20} r="3" style={ACC} />
        </g>
      ))}
      <Shadow y={116} rx={44} />
    </>
  );
}

function Backup({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M44 56 V90 C44 99 112 99 112 90 V56" fill={`url(#${id}-b)`} />
      <ellipse cx="78" cy="56" rx="34" ry="11" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      <path d="M44 72 C44 81 112 81 112 72" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2.5" />
      <path d="M118 44 a40 40 0 0 0 -70 -14" fill="none" style={STROKE} strokeWidth="5" strokeLinecap="round" />
      <path d="M48 16 l-2 16 l15 -3 z" style={ACC} />
      <Shadow y={112} rx={40} />
    </>
  );
}

function Surveillance({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="22" y="20" width="10" height="84" rx="5" fill="#0a3ec2" opacity="0.7" />
      <path d="M32 40 H48" stroke="#0a3ec2" strokeWidth="6" strokeLinecap="round" />
      <rect x="44" y="30" width="78" height="38" rx="15" fill={`url(#${id}-b)`} />
      <rect x="44" y="30" width="78" height="13" rx="6.5" fill="#fff" opacity="0.22" />
      <circle cx="104" cy="49" r="14" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      <circle cx="104" cy="49" r="7" style={ACC} />
      <circle cx="101" cy="46" r="2" fill="#fff" opacity="0.8" />
      <circle cx="58" cy="41" r="2.6" fill="#fff" opacity="0.9" />
      <g fill="none" style={STROKE} strokeWidth="3.5" strokeLinecap="round">
        <path d="M128 84 a16 16 0 0 1 12 0 M122 94 a28 28 0 0 1 24 0" opacity="0.8" />
      </g>
      <rect x="62" y="82" width="42" height="26" rx="6" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />
      <path d="M70 100 l8 -9 l7 6 l9 -10" fill="none" style={STROKE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Timelock({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M60 56 V40 a20 20 0 0 1 40 0 V56" fill="none" stroke="#0a3ec2" strokeWidth="10" strokeLinecap="round" />
      <rect x="44" y="52" width="72" height="56" rx="13" fill={`url(#${id}-b)`} />
      <rect x="44" y="52" width="72" height="18" rx="9" fill="#fff" opacity="0.2" />
      <circle cx="80" cy="76" r="7" style={ACC} />
      <rect x="77" y="78" width="6" height="14" rx="3" style={ACC} />
      <circle cx="116" cy="100" r="17" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" />
      <path d="M116 90 V100 L123 104" fill="none" style={STROKE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Integration({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="18" y="34" width="50" height="62" rx="12" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" />
      {[0, 1, 2].map((i) => <rect key={i} x="28" y={46 + i * 14} width="30" height="7" rx="3.5" fill="#0a3ec2" opacity="0.3" />)}
      <rect x="92" y="34" width="50" height="62" rx="12" fill={`url(#${id}-b)`} />
      <rect x="92" y="34" width="50" height="18" rx="9" fill="#fff" opacity="0.2" />
      {[0, 1, 2].map((i) => <rect key={i} x="102" y={56 + i * 12} width="30" height="6" rx="3" fill="#fff" opacity="0.8" />)}
      <path d="M68 65 H92" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <circle cx="80" cy="65" r="13" style={ACC} />
      <path d="M74 62 H86 M82 58 L86 62 L82 66 M86 69 H74 M78 65 L74 69 L78 73" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Geo({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <circle cx="80" cy="68" r="38" fill={`url(#${id}-b)`} />
      <path d="M58 46 a30 30 0 0 1 28 -12" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2">
        <ellipse cx="80" cy="68" rx="16" ry="38" /><path d="M42 68 H118 M47 50 H113 M47 86 H113" />
      </g>
      {[[34, 42], [126, 56], [92, 22]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y + 12} C${x - 9} ${y} ${x - 8} ${y - 10} ${x} ${y - 10} C${x + 8} ${y - 10} ${x + 9} ${y} ${x} ${y + 12} Z`} style={ACC} />
          <circle cx={x} cy={y - 2} r="3" fill="#fff" />
        </g>
      ))}
      <Shadow y={116} rx={40} />
    </>
  );
}

function Nginx({ id }: { id: string }) {
  const hex = "M62 38 H98 L116 65 L98 92 H62 L44 65 Z";
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M8 65 H40" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <path d={hex} fill={`url(#${id}-b)`} />
      <path d="M52 56 L66 42" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <path d="M72 65 H88 M82 59 L88 65 L82 71" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M116 65 H122 M122 65 V36 M122 65 V94 M122 65 H128" fill="none" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" />
      {[22, 52, 82].map((y) => <Box key={y} id={id} x={128} y={y} w={26} h={22} />)}
    </>
  );
}

function CloudServices({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M46 84 a20 20 0 0 1 2 -40 a28 28 0 0 1 54 6 a17 17 0 0 1 -2 34 z" fill={`url(#${id}-b)`} />
      <path d="M54 56 a20 15 0 0 1 24 -9" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <path d="M118 62 L134 68 V82 C134 92 127 99 118 104 C109 99 102 92 102 82 V68 Z" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" strokeLinejoin="round" />
      <path d="M111 83 l5 5 l9 -10" fill="none" style={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="64" r="4.5" style={ACC} /><circle cx="52" cy="104" r="3.5" style={ACC} opacity="0.7" />
      <path d="M52 100 V88" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
    </>
  );
}

function Ups({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="40" y="12" width="80" height="98" rx="14" fill={`url(#${id}-b)`} />
      <rect x="40" y="12" width="80" height="24" rx="12" fill="#fff" opacity="0.18" />
      <rect x="50" y="24" width="60" height="26" rx="7" fill={`url(#${id}-w)`} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={56 + i * 13} y="31" width="9" height="12" rx="2.5" style={ACC} opacity={1 - i * 0.18} />)}
      {[0, 1, 2].map((i) => <rect key={i} x="52" y={60 + i * 9} width="56" height="4" rx="2" fill="#fff" opacity="0.35" />)}
      <circle cx="80" cy="96" r="9" style={ACC} />
      <path d="M82 89 L76 97 H81 L78 104 L86 95 H81 Z" fill="#fff" />
      <path d="M120 100 H138 a8 8 0 0 1 8 8" fill="none" stroke="#0a3ec2" strokeWidth="3.5" strokeLinecap="round" />
      <Shadow y={118} rx={48} />
    </>
  );
}

function Rack({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="36" y="10" width="88" height="106" rx="9" fill={`url(#${id}-b)`} />
      <rect x="36" y="10" width="88" height="16" rx="8" fill="#fff" opacity="0.2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="44" y={20 + i * 23} width="72" height="18" rx="5" fill={`url(#${id}-w)`} />
          <circle cx="54" cy={29 + i * 23} r="2.6" style={ACC} />
          <rect x="64" y={27 + i * 23} width="42" height="4" rx="2" fill="#0a3ec2" opacity="0.3" />
        </g>
      ))}
      <rect x="30" y="112" width="100" height="7" rx="3.5" fill="#0a3ec2" />
      <Shadow y={122} rx={52} />
    </>
  );
}

function Monitoring({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="20" y="16" width="120" height="86" rx="12" fill={`url(#${id}-b)`} />
      <rect x="28" y="24" width="104" height="70" rx="7" fill={`url(#${id}-w)`} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={36 + i * 11} y={78 - [10, 20, 14, 28, 22][i]} width="7" height={[10, 20, 14, 28, 22][i]} rx="2" fill="#0a3ec2" opacity="0.3" />)}
      <path d="M36 66 L58 50 L76 58 L100 36 L124 44" fill="none" style={STROKE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="100" cy="36" r="5" style={ACC} />
      <path d="M72 102 h16 l3 12 h-22 z" fill="#0a3ec2" opacity="0.7" />
      <rect x="58" y="114" width="44" height="6" rx="3" fill="#0a3ec2" />
    </>
  );
}

function FiberPath({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M26 24 V50 M134 24 V50" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <rect x="10" y="46" width="140" height="28" rx="10" fill={`url(#${id}-b)`} />
      <rect x="10" y="46" width="140" height="10" rx="5" fill="#fff" opacity="0.25" />
      <rect x="18" y="58" width="124" height="9" rx="4.5" fill="#04060f" opacity="0.18" />
      {[48, 112].map((x) => <rect key={x} x={x} y="42" width="8" height="36" rx="3" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />)}
      <path d="M80 74 C80 86 80 90 80 96" fill="none" style={STROKE} strokeWidth="5" strokeLinecap="round" />
      <path d="M72 74 C72 84 66 88 66 96 M88 74 C88 84 94 88 94 96" fill="none" style={STROKE} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <rect x="54" y="94" width="52" height="24" rx="7" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={66 + i * 9.4} cy="106" r="2.6" style={ACC} />)}
    </>
  );
}

function Cabling({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="16" y="26" width="128" height="34" rx="9" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={26 + i * 15} y="36" width="10" height="14" rx="2.5" fill={`url(#${id}-b)`} />)}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${31 + i * 15} 52 C${31 + i * 15} ${78 + (i % 3) * 8} ${i % 2 ? 60 : 100} ${86 + (i % 3) * 8} ${i % 2 ? 60 : 100} ${112}`} fill="none" stroke={i % 3 === 0 ? "var(--vendor-accent, #2f7bff)" : "#0a3ec2"} strokeWidth="3" strokeLinecap="round" opacity={i % 3 === 0 ? 1 : 0.55} />
      ))}
      <circle cx="26" cy="31" r="2" style={ACC} />
    </>
  );
}

function CableManager({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="52" y="8" width="56" height="114" rx="11" fill={`url(#${id}-b)`} />
      <rect x="52" y="8" width="56" height="16" rx="8" fill="#fff" opacity="0.2" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="44" y={22 + i * 21} width="72" height="11" rx="5.5" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />)}
      <path d="M12 38 C30 38 36 62 60 62 H100 C124 62 130 84 148 84" fill="none" style={STROKE} strokeWidth="4" strokeLinecap="round" />
      <path d="M12 56 C30 56 36 80 60 80 H100 C124 80 130 100 148 100" fill="none" stroke="#0a3ec2" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
      <circle cx="80" cy="45" r="3" style={ACC} />
    </>
  );
}

const CHECK = { fill: "none", stroke: "#fff", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Endpoint({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="34" y="22" width="92" height="62" rx="9" fill={`url(#${id}-b)`} />
      <rect x="40" y="28" width="80" height="50" rx="5" fill={`url(#${id}-w)`} />
      <path d="M80 36 l15 5 v11 c0 10 -7 16 -15 20 c-8 -4 -15 -10 -15 -20 v-11 z" style={ACC} />
      <path d="M73 52 l5 5 l10 -11" {...CHECK} strokeWidth={3.5} />
      <path d="M20 90 h120 l-9 15 h-102 z" fill={`url(#${id}-b)`} opacity="0.9" />
      <rect x="64" y="90" width="32" height="4" rx="2" fill="#fff" opacity="0.5" />
    </>
  );
}

function EmailSecurity({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="26" y="34" width="104" height="70" rx="10" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" />
      <path d="M30 40 L78 76 L126 40" fill="none" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="122" cy="98" r="18" style={ACC} />
      <path d="M113 98 l6 6 l11 -12" {...CHECK} />
    </>
  );
}

function Siem({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      {[0, 1, 2].map((i) => <rect key={i} x="12" y={30 + i * 26} width="34" height="14" rx="7" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2" />)}
      <path d="M48 37 H62 M48 63 H62 M48 89 H62" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <rect x="64" y="22" width="84" height="86" rx="12" fill={`url(#${id}-b)`} />
      <rect x="70" y="28" width="72" height="74" rx="7" fill={`url(#${id}-w)`} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="76" y={36 + i * 14} width={[50, 38, 56, 30][i]} height="7" rx="3.5" fill="#0a3ec2" opacity="0.28" />)}
      <circle cx="132" cy="38" r="6" style={ACC} />
    </>
  );
}

function Dlp({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M44 16 h46 l22 22 v70 a8 8 0 0 1 -8 8 h-60 a8 8 0 0 1 -8 -8 v-84 a8 8 0 0 1 8 -8 z" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 16 v22 h22" fill="none" stroke="#0a3ec2" strokeWidth="3" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <rect key={i} x="52" y={50 + i * 14} width={[46, 38, 44][i]} height="6" rx="3" fill="#0a3ec2" opacity="0.28" />)}
      <rect x="92" y="78" width="40" height="34" rx="8" style={ACC} />
      <path d="M100 78 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="#0a3ec2" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="112" cy="94" r="4" fill="#fff" /><rect x="110" y="95" width="4" height="9" rx="2" fill="#fff" />
    </>
  );
}

function ZeroTrust({ id }: { id: string }) {
  const nodes: [number, number][] = [[80, 16], [128, 65], [80, 114], [32, 65]];
  return (
    <>
      <Defs id={id} /><Blob />
      <circle cx="80" cy="65" r="36" fill="none" stroke="#0a3ec2" strokeWidth="2.5" strokeDasharray="2 6" strokeLinecap="round" />
      {nodes.map(([x, y], i) => <path key={i} d={`M80 65 L${x} ${y}`} stroke="#0a3ec2" strokeWidth="2.5" opacity="0.35" strokeLinecap="round" />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="10" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" style={ACC} />)}
      <circle cx="80" cy="65" r="22" fill={`url(#${id}-b)`} />
      <circle cx="80" cy="61" r="6" fill="#fff" /><path d="M77 65 h6 l2 11 h-10 z" fill="#fff" />
    </>
  );
}

function Sase({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M44 66 a16 16 0 0 1 2 -32 a24 24 0 0 1 46 6 a14 14 0 0 1 -2 26 z" fill={`url(#${id}-b)`} transform="translate(8 -8)" />
      <path d="M80 28 l14 5 v10 c0 9 -6 14 -14 18 c-8 -4 -14 -9 -14 -18 v-10 z" fill={`url(#${id}-w)`} />
      <path d="M74 44 l5 5 l9 -10" {...CHECK} stroke="#0a3ec2" strokeWidth={3.5} />
      <path d="M62 62 L42 96 M98 62 L120 96" stroke="#0a3ec2" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <rect x="22" y="96" width="40" height="24" rx="7" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      <rect x="100" y="96" width="40" height="24" rx="7" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      <circle cx="42" cy="108" r="3" style={ACC} /><circle cx="120" cy="108" r="3" style={ACC} />
    </>
  );
}

function CloudPosture({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <path d="M40 62 a18 18 0 0 1 2 -36 a26 26 0 0 1 50 6 a15 15 0 0 1 -2 30 z" fill={`url(#${id}-b)`} transform="translate(14 0)" />
      <rect x="46" y="60" width="72" height="54" rx="10" fill={`url(#${id}-w)`} stroke="#0a3ec2" strokeWidth="2.5" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="62" cy={74 + i * 14} r="5" style={ACC} />
          <rect x="74" y={71 + i * 14} width={[34, 28, 32][i]} height="6" rx="3" fill="#0a3ec2" opacity="0.28" />
        </g>
      ))}
    </>
  );
}

function WebApp({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="20" y="20" width="120" height="90" rx="12" fill={`url(#${id}-b)`} />
      {[0, 1, 2].map((i) => <circle key={i} cx={32 + i * 10} cy="31" r="3" fill="#fff" opacity="0.7" />)}
      <rect x="26" y="42" width="108" height="62" rx="7" fill={`url(#${id}-w)`} />
      <rect x="34" y="50" width="46" height="6" rx="3" fill="#0a3ec2" opacity="0.28" />
      <rect x="34" y="62" width="36" height="6" rx="3" fill="#0a3ec2" opacity="0.28" />
      <path d="M108 52 l16 6 v12 c0 10 -7 16 -16 20 c-9 -4 -16 -10 -16 -20 v-12 z" style={ACC} />
      <path d="M101 71 l5 5 l10 -11" {...CHECK} strokeWidth={3.5} />
    </>
  );
}

function Patching({ id }: { id: string }) {
  return (
    <>
      <Defs id={id} /><Blob />
      <rect x="26" y="18" width="108" height="76" rx="12" fill={`url(#${id}-b)`} />
      <rect x="33" y="25" width="94" height="62" rx="7" fill={`url(#${id}-w)`} />
      <path d="M96 56 a16 16 0 1 1 -6 -12.5" fill="none" style={STROKE} strokeWidth="5" strokeLinecap="round" />
      <path d="M92 36 l2 11 l-11 -1 z" style={ACC} />
      <path d="M68 56 l6 6 l11 -12" fill="none" stroke="#0a3ec2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 94 h24 l4 14 h-32 z" fill="#0a3ec2" opacity="0.7" />
      <rect x="54" y="108" width="52" height="6" rx="3" fill="#0a3ec2" />
    </>
  );
}

const ART: Record<VendorArtKey, (p: { id: string }) => ReactElement> = {
  endpoint: Endpoint, "email-security": EmailSecurity, siem: Siem, dlp: Dlp, "zero-trust": ZeroTrust, sase: Sase, "cloud-posture": CloudPosture, "web-app": WebApp, patching: Patching, switch: Switch, wireless: Wireless, firewall: Firewall, identity: Identity, collab: Collab, cloud: Cloud, mfa: Mfa,
  loadbalancer: LoadBalancer, ddos: Ddos, nas: Nas, backup: Backup, surveillance: Surveillance, timelock: Timelock, integration: Integration, geo: Geo, nginx: Nginx,
  cloudservices: CloudServices, ups: Ups, rack: Rack, monitoring: Monitoring, fiberpath: FiberPath, cabling: Cabling, cablemanager: CableManager };

/** Original soft-gradient illustration for vendor families and platform cards. Decorative (aria-hidden): the card text carries the meaning. */
export default function VendorArt({ name, className }: { name: VendorArtKey; className?: string }) {
  const id = useId().replace(/:/g, "");
  const Art = ART[name];
  return (
    <svg className={className} viewBox="0 0 160 130" aria-hidden="true" focusable="false">
      <Art id={id} />
    </svg>
  );
}
