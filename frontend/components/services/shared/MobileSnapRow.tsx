"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

/**
 * Shared mobile carousel. CSS (sv-carousel.css) turns the list into a scroll-snap row at phone widths and shows the controls there;
 * on larger screens it is the plain list and the controls stay hidden. Controls: two arrow pills and a thin progress bar (no dots).
 * Works with touch (native scrolling, vertical page scroll is never trapped), keyboard (arrow buttons, focusable items) and RTL.
 */
export type SnapLabels = { prev: string; next: string };

/** Scroll state and actions for any horizontally scrolling element. */
export function useSnapScroller(ref: RefObject<HTMLElement | null>) {
  const ctl = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    const p = max > 0 ? Math.min(1, pos / max) : 0;
    const thumb = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    ctl.current?.style.setProperty("--p", String(p));
    ctl.current?.style.setProperty("--thumb", String(thumb));
    setScrollable(max > 2);
    setEdge((e) => (e.start === pos <= 2 && e.end === pos >= max - 2 ? e : { start: pos <= 2, end: pos >= max - 2 }));
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    measure();
    return () => { cancelAnimationFrame(raf); el.removeEventListener("scroll", onScroll); ro.disconnect(); };
  }, [ref, measure]);

  const go = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const first = el.firstElementChild as HTMLElement | null;
    const step = (first ? first.getBoundingClientRect().width : el.clientWidth * 0.8) + (parseFloat(getComputedStyle(el).columnGap) || 14);
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [ref]);

  return { ctl, scrollable, edge, go };
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** The arrow pills and the progress bar. `arrows={false}` keeps only the bar (the hero tile row). */
export function SnapControls({ ctlRef, scrollable, edge, go, labels, arrows = true, dark = false }: { ctlRef: RefObject<HTMLDivElement | null>; scrollable: boolean; edge: { start: boolean; end: boolean }; go: (dir: 1 | -1) => void; labels: SnapLabels; arrows?: boolean; dark?: boolean }) {
  return (
    <div className={`msr-ctl${dark ? " msr-dark" : ""}${arrows ? "" : " msr-bar-only"}`} ref={ctlRef} hidden={!scrollable}>
      {arrows && <button type="button" className="msr-btn msr-prev" aria-label={labels.prev} disabled={edge.start} onClick={() => go(-1)}><Arrow /></button>}
      <span className="msr-bar" aria-hidden="true"><span className="msr-thumb" /></span>
      {arrows && <button type="button" className="msr-btn msr-next" aria-label={labels.next} disabled={edge.end} onClick={() => go(1)}><Arrow /></button>}
    </div>
  );
}

export default function MobileSnapRow({
  as: Tag = "ul",
  className = "",
  label,
  labels = { prev: "", next: "" },
  children,
  arrows = true,
  dark = false,
  autoAdvance,
  dataCount,
}: {
  as?: "ul" | "ol";
  className?: string;
  label: string;
  labels?: SnapLabels;
  children: ReactNode;
  arrows?: boolean;
  dark?: boolean;
  /** Milliseconds between automatic steps (phones only, stops after any interaction, off with reduced motion) */
  autoAdvance?: number;
  dataCount?: number;
}) {
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);
  const { ctl, scrollable, edge, go } = useSnapScroller(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || !autoAdvance || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pausedUntil = 0;
    let visible = false;
    const pause = () => { pausedUntil = Date.now() + 9000; };
    const events = ["touchstart", "pointerdown", "wheel", "keydown", "focusin", "mouseenter"] as const;
    events.forEach((e) => el.addEventListener(e, pause, { passive: true }));
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.6 });
    io.observe(el);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < pausedUntil || el.scrollWidth <= el.clientWidth + 2) return;
      const max = el.scrollWidth - el.clientWidth;
      if (Math.abs(el.scrollLeft) >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
      else go(1);
    }, autoAdvance);
    return () => { window.clearInterval(timer); io.disconnect(); events.forEach((e) => el.removeEventListener(e, pause)); };
  }, [autoAdvance, go]);

  return (
    <div className="msr" role="region" aria-roledescription="carousel" aria-label={label}>
      <Tag className={`${className} msr-track`} ref={ref as never} data-count={dataCount} tabIndex={scrollable ? 0 : undefined}>{children}</Tag>
      <SnapControls ctlRef={ctl} scrollable={scrollable} edge={edge} go={go} labels={labels} arrows={arrows} dark={dark} />
    </div>
  );
}
