import type { ReactNode } from "react";

/**
 * Shows the first `limit` items and puts the rest in a native <details> ("Show N more"):
 * keeps very long pages short, works without JavaScript, and is keyboard accessible.
 */
export default function MoreList({ items, limit = 4, className = "ds-grid ds-grid--2" }: { items: ReactNode[]; limit?: number; className?: string }) {
  // Collapse only when it saves something: one or two leftover items are simply shown.
  const cut = items.length - limit > 2 ? limit : items.length;
  const head = items.slice(0, cut);
  const rest = items.slice(cut);
  return (
    <>
      <div className={className}>{head}</div>
      {rest.length > 0 && (
        <details className="ds-more">
          <summary>
            <span className="ds-more__open">Show {rest.length} more</span>
            <span className="ds-more__close">Show fewer</span>
          </summary>
          <div className={className}>{rest}</div>
        </details>
      )}
    </>
  );
}
