import type { ReactNode } from "react";

/**
 * Shows the first `limit` items and puts the rest in a native <details> ("Show N more"):
 * keeps very long pages short, works without JavaScript, and is keyboard accessible.
 */
export default function MoreList({ items, limit = 6, className = "ds-grid ds-grid--3" }: { items: ReactNode[]; limit?: number; className?: string }) {
  const head = items.slice(0, limit);
  const rest = items.slice(limit);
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
