"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Draws the dashed badge line when the process comes into view. The line is fully drawn by default (no JS, reduced motion);
 * with motion allowed the effect hides it first ("will-draw") and an IntersectionObserver then adds "is-drawn".
 */
export default function ProcessReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    el.classList.add("will-draw");
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-drawn");
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="tx-how-wrap">
      {children}
    </div>
  );
}
