import type { ServicePillar } from "@/lib/content/types";

/** Sticky pillar navigation on the hub: one item per pillar, linking to its teaser card (#hardware, #professional, #digital). */
export default function PillarNavWrapSection({ pillars, ariaLabel }: { pillars: ServicePillar[]; ariaLabel: string }) {
  return (
    <div className="pillar-nav-wrap" data-nav="dark">
      <div className="pillar-nav" role="navigation" aria-label={ariaLabel}>
        {pillars.map((p, i) => (
          <a key={p.slug} href={`#${p.hubId}`} className={"pnav-item" + (i === 0 ? " active" : "")}>
            <span className="pnav-num">{String(p.order).padStart(2, "0")}</span>
            <span className="pnav-label">{p.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
