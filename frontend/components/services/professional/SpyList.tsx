"use client";

import { useEffect, useState } from "react";

/**
 * Contents list for a Professional service page. The links are plain anchors in the server HTML (they work without JavaScript);
 * this client part only marks the section in view with aria-current. On phones the list is a horizontal scroll bar (CSS).
 */
export default function SpyList({ items, ariaLabel }: { items: { id: string; label: string }[]; ariaLabel: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const onScroll = () => {
      const y = window.innerHeight * 0.32;
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= y) cur = el.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);
  return (
    <div className="pro-toc" role="navigation" aria-label={ariaLabel}>
      <ol className="pro-toc-list">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="pro-toc-link" aria-current={active === i.id ? "true" : undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
