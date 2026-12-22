/**
 * Small "integration layer" illustration for the System Integration page: five systems around one core, joined by lines.
 * Filled style, colours from the --art-* variables with fallbacks to the page theme. Text is real text, so it scales and can be translated.
 */
const POS: [number, number][] = [[62, 44], [258, 44], [62, 156], [258, 156], [160, 184]];

export default function DsIntegrationMap({ core, nodes, label }: { core: string; nodes: string[]; label: string }) {
  return (
    <span className="ds-imap" role="img" aria-label={label}>
      <svg viewBox="0 0 320 210" focusable="false" aria-hidden="true">
        {nodes.slice(0, 5).map((_, n) => <line key={n} x1="160" y1="100" x2={POS[n][0]} y2={POS[n][1]} stroke="var(--art-line, var(--vendor-glow, #6fb2ff))" strokeWidth="2.500" strokeLinecap="round" strokeDasharray="2 7" />)}
        <circle cx="160" cy="100" r="42" fill="var(--art-core, var(--vendor-accent, #2563eb))" />
        <circle cx="160" cy="100" r="42" fill="none" stroke="var(--art-glow, var(--vendor-glow, #6fb2ff))" strokeOpacity="0.45" strokeWidth="8" />
        <text x="160" y="97" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{core.split(" ")[0]}</text>
        <text x="160" y="111" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{core.split(" ").slice(1).join(" ")}</text>
        {nodes.slice(0, 5).map((n, i) => (
          <g key={n}>
            <rect x={POS[i][0] - 46} y={POS[i][1] - 15} width="92" height="30" rx="15" fill="var(--art-node, #fff)" stroke="none" />
            <text x={POS[i][0]} y={POS[i][1] + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--art-ink, var(--vendor-deep, #0b1f3a))">{n}</text>
          </g>
        ))}
      </svg>
    </span>
  );
}
