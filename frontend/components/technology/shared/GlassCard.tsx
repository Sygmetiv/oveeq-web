/**
 * Floating glass card in the style of the home hero (.float-card): small rounded card,
 * blurred background, thin border, uppercase label over a value. Position 1 to 4 places it
 * around the hero visual (see .tx-g1 to .tx-g4).
 */
export default function GlassCard({
  pos,
  label,
  value,
  tag,
  live,
}: {
  pos: 1 | 2 | 3 | 4;
  label: string;
  value: string;
  tag?: string;
  /** Show the blinking green dot, as on the home cards */
  live?: boolean;
}) {
  return (
    <div className={`tx-glass tx-g${pos}`}>
      <div className="tx-glass-label">{label}</div>
      <div className="tx-glass-value">
        {live && <span className="tx-glass-dot" aria-hidden="true" />}
        {value}
      </div>
      {tag && <div className="tx-glass-tag">{tag}</div>}
    </div>
  );
}
