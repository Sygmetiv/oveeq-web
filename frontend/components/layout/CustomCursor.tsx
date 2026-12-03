"use client";

import { useEffect, useRef } from "react";

/**
 * The original custom cursor (dot + ring), fine pointers only. Switches to its
 * light style over sections marked data-nav="light". Mounted once in the layout.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const el = dotRef.current;
    const ring = ringRef.current;
    if (!el || !ring) return;
    document.documentElement.classList.add("oveeq-cursor-active");
    let lastX = 0,
      lastY = 0,
      ticking = false;

    function updateTheme(x: number, y: number) {
      let node: Element | null = document.elementFromPoint(x, y);
      let theme = "dark";
      while (node) {
        if (node.hasAttribute && node.hasAttribute("data-nav")) {
          theme = node.getAttribute("data-nav") || theme;
          break;
        }
        node = node.parentElement;
      }
      el!.classList.toggle("on-light", theme === "light");
      ring!.classList.toggle("on-light", theme === "light");
    }
    const both = (fn: (n: HTMLElement) => void) => {
      fn(el);
      fn(ring);
    };
    const move = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      const t = "translate3d(" + lastX + "px," + lastY + "px,0)";
      el.style.transform = t;
      ring.style.transform = t;
      if (!el.classList.contains("is-visible")) both((n) => n.classList.add("is-visible"));
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateTheme(lastX, lastY);
          ticking = false;
        });
      }
    };
    const down = () => both((n) => n.classList.add("is-down"));
    const up = () => both((n) => n.classList.remove("is-down"));
    const leave = () => both((n) => n.classList.remove("is-visible"));
    const enter = () => both((n) => n.classList.add("is-visible"));
    const hoverSel = 'a,button,input,textarea,select,[role="button"],.btn-primary,.btn-white,.btn-ghost-blue,label';
    const over = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(hoverSel)) both((n) => n.classList.add("is-hover"));
    };
    const out = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(hoverSel)) both((n) => n.classList.remove("is-hover"));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down, { passive: true });
    window.addEventListener("mouseup", up, { passive: true });
    document.addEventListener("mouseleave", leave, { passive: true });
    document.addEventListener("mouseenter", enter, { passive: true });
    document.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseout", out, { passive: true });
    return () => {
      document.documentElement.classList.remove("oveeq-cursor-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return (
    <>
      <div className="oveeq-cursor" id="oveeqCursor" aria-hidden="true" ref={dotRef}>
        <span className="oveeq-cursor-dot" />
      </div>
      <div className="oveeq-cursor-ring" id="oveeqCursorRing" aria-hidden="true" ref={ringRef} />
    </>
  );
}
