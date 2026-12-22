"use client";

import { useEffect, useState } from "react";

/**
 * Sticky section rail (desktop only, 1100px and up; hidden by CSS below that). A vertical list of the section index
 * labels with a progress line; the active item follows the scroll through an IntersectionObserver. Links are plain
 * in-page anchors, so it works without the scroll-spy too. The highlight transition is switched off under
 * prefers-reduced-motion in the stylesheet. Fed by the section list CyberVendorPage already renders.
 */
export default function CyberRail({ items, aria }: { items: { id: string; label: string }[]; aria: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        // the last section inside the reading band wins; keep the previous one between sections
        const idx = items.map((it) => it.id).reduce((acc, id, i) => (inBand.has(id) ? i : acc), -1);
        if (idx >= 0) setActive(idx);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="cv-rail" role="navigation" aria-label={aria}>
      <ol className="cv-rail-list" style={{ "--i": active, "--n": items.length } as React.CSSProperties}>
        <li className="cv-rail-track" aria-hidden="true">
          <span className="cv-rail-fill" />
        </li>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="cv-rail-link" aria-current={i === active ? "location" : undefined}>
              <span className="cv-rail-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="cv-rail-label">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
