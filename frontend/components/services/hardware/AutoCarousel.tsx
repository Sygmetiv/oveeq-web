"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The "Specify, source, supply" list. On phones it is a swipeable carousel (CSS, see sv-hw.css); this adds a gentle auto-advance.
 * It only runs while the list is scrollable (phones) and on screen, loops back to the first card, stops for a while after any touch,
 * hover, key press or focus, and does nothing when the visitor prefers reduced motion.
 */
export default function AutoCarousel({ className, label, children, interval = 4500 }: { className: string; label: string; children: ReactNode; interval?: number }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pausedUntil = 0;
    let visible = false;
    const pause = () => { pausedUntil = Date.now() + 9000; };
    const events = ["touchstart", "pointerdown", "wheel", "keydown", "focusin", "mouseenter"] as const;
    events.forEach((e) => el.addEventListener(e, pause, { passive: true }));
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.6 });
    io.observe(el);

    const timer = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < pausedUntil) return;
      if (el.scrollWidth <= el.clientWidth + 2) return; // not a carousel at this width
      const items = Array.from(el.children) as HTMLElement[];
      const box = el.getBoundingClientRect().left;
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const lefts = items.map((c) => c.getBoundingClientRect().left - box + el.scrollLeft - pad);
      let current = 0;
      lefts.forEach((l, i) => { if (Math.abs(l - el.scrollLeft) < Math.abs(lefts[current] - el.scrollLeft)) current = i; });
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      const next = atEnd ? 0 : Math.min(current + 1, items.length - 1);
      el.scrollTo({ left: lefts[next], behavior: "smooth" });
    }, interval);

    return () => {
      window.clearInterval(timer);
      io.disconnect();
      events.forEach((e) => el.removeEventListener(e, pause));
    };
  }, [interval]);

  return <ol className={className} ref={ref} tabIndex={0} aria-label={label}>{children}</ol>;
}
