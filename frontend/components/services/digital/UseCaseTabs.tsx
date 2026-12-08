"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type UseCase = { title: string; story: string; chips: string[] };

/**
 * Use cases: tabs on wide screens, an accordion on phones. Every panel is in the server-rendered HTML (inactive ones use `hidden`),
 * so the content is indexable and readable without JavaScript. The script only switches roles and keeps the active item.
 * Tabs: roving tabindex, arrow keys, Home and End. Accordion: aria-expanded buttons, one open at a time (it can also be closed).
 * The layout itself is CSS (sv-dg.css); this component only decides the semantics through the same media query.
 */
export default function UseCaseTabs({ items, ariaLabel, chipsAria }: { items: UseCase[]; ariaLabel: string; chipsAria: string }) {
  const uid = useId();
  const [tabs, setTabs] = useState(true);
  const [active, setActive] = useState<number | null>(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const sync = () => {
      setTabs(mq.matches);
      if (mq.matches) setActive((a) => a ?? 0);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const shown = (i: number) => (tabs ? (active ?? 0) === i : active === i);
  const onKey = (e: KeyboardEvent, i: number) => {
    if (!tabs) return;
    const last = items.length - 1;
    const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % items.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + items.length) % items.length : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(to);
    btns.current[to]?.focus();
  };

  return (
    <div className="dg-tabs" data-count={items.length} role={tabs ? "tablist" : "group"} aria-label={ariaLabel}>
      {items.map((u, i) => {
        const on = shown(i);
        const bid = `${uid}-b${i}`;
        const pid = `${uid}-p${i}`;
        return (
          <div className="dg-uc" key={u.title} data-on={on ? "true" : "false"}>
            <button
              ref={(el) => { btns.current[i] = el; }}
              id={bid}
              type="button"
              className="dg-uc-btn"
              {...(tabs ? { role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1 } : { "aria-expanded": on })}
              aria-controls={pid}
              onClick={() => setActive(tabs ? i : on ? null : i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="dg-uc-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="dg-uc-name">{u.title}</span>
              <span className="dg-uc-icon" aria-hidden="true" />
            </button>
            <div id={pid} className="dg-uc-panel" role={tabs ? "tabpanel" : "region"} aria-labelledby={bid} hidden={!on}>
              <p className="dg-uc-story">{u.story}</p>
              <ul className="dg-chips" aria-label={chipsAria}>
                {u.chips.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
