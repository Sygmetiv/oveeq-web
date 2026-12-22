/** Sticky in-page menu for long pages: anchor links to the sections that exist. A div with role, not a <nav> (see header.css). */
export default function InPageMenu({ items, label = "On this page" }: { items: { id: string; label: string }[]; label?: string }) {
  return (
    <div className="ds-menu" role="navigation" aria-label={label}>
      <div className="ds-container">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{i.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
