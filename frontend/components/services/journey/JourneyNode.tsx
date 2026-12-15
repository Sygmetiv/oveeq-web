import type { ReactNode } from "react";

/** A numbered circle on the thread (filled blue, soft glow). Decorative: the number is also in the list order. */
export default function JourneyNode({ n, className = "", children }: { n?: number; className?: string; children?: ReactNode }) {
  return <span className={`jr-node ${className}`.trim()} aria-hidden="true">{children ?? n}</span>;
}
