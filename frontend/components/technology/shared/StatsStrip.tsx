/** The home hero stats row: large number over a small label, thin vertical dividers. */
export default function StatsStrip({ items }: { items: { value: string; label: string }[] }) {
  return (
    <ul className="tx-stats">
      {items.map((s) => (
        <li className="tx-stat" key={s.label}>
          <div className="tx-stat-num">{s.value}</div>
          <div className="tx-stat-label">{s.label}</div>
        </li>
      ))}
    </ul>
  );
}
