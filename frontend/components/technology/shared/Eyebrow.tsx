import type { ReactNode } from "react";

/**
 * The home page's hero eyebrow: a thin line plus small-caps text (not a chip).
 * gold = the home page colour · vendor = the vendor's accent (lightened for dark backgrounds).
 */
export default function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "vendor" }) {
  return <div className={`tx-eyebrow tx-eyebrow-${tone}`}>{children}</div>;
}
