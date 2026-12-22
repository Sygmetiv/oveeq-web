/** FAQ with native <details>: keyboard accessible and readable without JavaScript. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="ds-faq">
      {items.map((it) => (
        <details className="ds-faq__item" key={it.q}>
          <summary>{it.q}</summary>
          <div className="ds-faq__answer">
            <p>{it.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
