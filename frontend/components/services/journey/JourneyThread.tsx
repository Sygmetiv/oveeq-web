"use client";

import { useEffect, useRef } from "react";

/**
 * The luminous thread of the Professional Services pages. A decorative line (aria-hidden) that fills with scroll:
 * it sets --jr-p (0 to 1) on its nearest `.jr-host` ancestor, and the CSS paints the fill from that value.
 * With reduced motion (or when scripting is off) it is fully lit and static. `axis` is only a class: the CSS decides the direction.
 */
export default function JourneyThread({ axis = "y", className = "" }: { axis?: "x" | "y"; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>(".jr-host");
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { host.style.setProperty("--jr-p", "1"); return; }
    let raf = 0;
    let near = false;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / Math.max(1, r.height)));
      host.style.setProperty("--jr-p", p.toFixed(3));
    };
    const onScroll = () => { if (near && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) update(); }, { rootMargin: "20% 0px" });
    io.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return <span ref={ref} className={`jr-line jr-line-${axis} ${className}`.trim()} aria-hidden="true"><span className="jr-fill" /></span>;
}
