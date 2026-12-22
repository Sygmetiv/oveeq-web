"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * "Brands we specify" as a row of logos. Five or more brands slide slowly and endlessly (phones included): the row pauses on hover,
 * touch, focus, when off screen, and on a click on empty space (click again to resume). The repeats are `inert`. Up to four brands
 * sit still, centred on larger screens and slide on phones. With reduced motion the logos wrap into a still, centred grid. More than 10 brands run as two opposite rows.
 */
const TILE = 200; // px, logo width plus gap (matches sv-carousel.css)
const MARQUEE_FROM = 5;

export default function BrandCarousel({ children, region }: { children: ReactNode; region: string }) {
  const tiles = Children.toArray(children);
  const count = tiles.length;
  const [phone, setPhone] = useState(false);
  const moving = count >= MARQUEE_FROM || (phone && count >= 2);
  const rows = count > 10 ? 2 : 1;
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const lanes = Array.from({ length: rows }, (_, r) => tiles.filter((_, i) => i % rows === r));
  return (
    <div className="sx-mq-wrap" ref={wrap} data-mode={moving ? "marquee" : "static"}>
      <div className="sx-mq" onClick={(e) => { if (moving && !(e.target as HTMLElement).closest("a")) setPaused((p) => !p); }} role="group" aria-label={region}>
        {lanes.map((lane, r) => {
          const copies = moving ? Math.max(1, Math.ceil(2400 / Math.max(1, lane.length * TILE))) : 1;
          const dur = Math.min(60, Math.max(40, lane.length * copies * 4));
          return (
            <div
              className={`sx-mq-lane${r % 2 ? " sx-mq-rev" : ""}${paused || !onScreen ? " is-paused" : ""}`}
              key={r}
              style={moving ? ({ "--mq-dur": `${dur}s` } as CSSProperties) : undefined}
            >
              {Array.from({ length: moving ? copies * 2 : 1 }, (_, c) => (
                <ul className={`sx-brands sx-brands-logos${c ? " sx-mq-dup" : ""}`} key={c} {...(c ? { "aria-hidden": true, inert: true } : {})}>
                  {lane}
                </ul>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
