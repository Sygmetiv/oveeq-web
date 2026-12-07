"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sticky tab bar under the header: one underline tab per page section, a scroll-spy active state (IntersectionObserver)
 * and a horizontally scrollable, scroll-snapping row on phones. Plain anchor links, so it works without JavaScript
 * (it just does not highlight). The only client code on the page besides the areas tour.
 * (A div with role=navigation: the site's header CSS styles every <nav> element as the fixed header.)
 */
export default function SoftwareTabs({ items, aria }: { items: { id: string; label: string }[]; aria: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const scroller = useRef<HTMLDivElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const visible = new Set<string>();
    const pick = () => {
      const first = items.find((i) => visible.has(i.id));
      if (first) setActive(first.id);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        pick();
      },
      // a band from just under the sticky bars to the middle of the screen
      { rootMargin: "-150px 0px -50% 0px" },
    );
    for (const i of items) {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  // keep the active tab in view inside the scrolling row (without scrolling the page)
  useEffect(() => {
    const row = scroller.current;
    const el = active ? links.current[active] : null;
    if (!row || !el) return;
    const left = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <div className="sw-tabs" role="navigation" aria-label={aria}>
      <div className="sw-tabs-scroll" ref={scroller}>
        <ul className="sw-tabs-list">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className="sw-tab-link"
                aria-current={active === i.id ? "location" : undefined}
                ref={(el) => {
                  links.current[i.id] = el;
                }}
                onClick={() => setActive(i.id)}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
