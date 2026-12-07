"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ICONS, type IconKey } from "@/components/technology/shared/icons";
import VendorArt, { type VendorArtKey } from "@/components/technology/shared/VendorArt";

export type TourItem = {
  slug: string;
  title: string;
  text: string;
  icon: IconKey;
  tags: string[];
  image?: { art: VendorArtKey } | { src: string; alt: string; width?: number; height?: number };
  /** Link for the panel's button (enquiry with the topic filled in) */
  href: string;
};

/**
 * The "product tour" (Software areas): an app window with a tab list on the left and one panel on the right (wide screens), or an accordion
 * with the same markup (phones). One DOM: every panel is in the server HTML with the `hidden` attribute, so it is indexable and,
 * without JavaScript, a <noscript> rule shows every panel. After hydration the ARIA roles follow the screen width
 * (tabs / tabpanel on wide screens, expanded buttons on phones). Arrow keys, Home and End move between tabs.
 */
/** Photos fill the art box; near-square logos and very wide white-background diagrams keep their whole picture. */
function fitOf(img?: TourItem["image"]): "cover" | "white" | "logo" | undefined {
  if (!img || "art" in img) return undefined;
  const r = (img.width ?? 4) / (img.height ?? 3);
  return r >= 1.2 && r <= 1.6 ? "cover" : r > 1.6 ? "white" : "logo";
}

export default function SoftwareTour({ items, label, windowTitle, cta }: { items: TourItem[]; label: string; windowTitle: string; cta: string }) {
  const [mode, setMode] = useState<"tabs" | "accordion">("tabs");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number[]>([0]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const apply = () => setMode(mq.matches ? "tabs" : "accordion");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const tabs = mode === "tabs";
  const isOpen = (i: number) => (tabs ? i === active : open.includes(i));

  const onKey = (e: KeyboardEvent, i: number) => {
    if (!tabs) return;
    const last = items.length - 1;
    const go = { ArrowDown: Math.min(i + 1, last), ArrowRight: Math.min(i + 1, last), ArrowUp: Math.max(i - 1, 0), ArrowLeft: Math.max(i - 1, 0), Home: 0, End: last }[e.key as "Home"];
    if (go === undefined) return;
    e.preventDefault();
    setActive(go);
    refs.current[go]?.focus();
  };
  const toggle = (i: number) => (tabs ? setActive(i) : setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i])));

  const renderTab = (it: TourItem, i: number) => {
    const on = isOpen(i);
    return (
      <button
        key={`t-${it.slug}`}
        type="button"
        id={`sw-tab-${it.slug}`}
        className="sw-tab"
        style={{ "--o": i } as CSSProperties}
        ref={(el) => {
          refs.current[i] = el;
        }}
        role={tabs ? "tab" : undefined}
        aria-selected={tabs ? on : undefined}
        aria-expanded={tabs ? undefined : on}
        aria-controls={`sw-panel-${it.slug}`}
        tabIndex={tabs && !on ? -1 : 0}
        data-on={on ? "true" : undefined}
        onClick={() => toggle(i)}
        onKeyDown={(e) => onKey(e, i)}
      >
        <span className="sw-tab-icon" aria-hidden="true">
          {ICONS[it.icon]}
        </span>
        <span className="sw-tab-title">{it.title}</span>
        <span className="sw-tab-chev" aria-hidden="true" />
      </button>
    );
  };
  const renderPanel = (it: TourItem, i: number) => (
    <div
      key={`p-${it.slug}`}
      id={`sw-panel-${it.slug}`}
      className="sw-panel"
      style={{ "--o": i } as CSSProperties}
      role={tabs ? "tabpanel" : "region"}
      aria-labelledby={`sw-tab-${it.slug}`}
      hidden={!isOpen(i)}
    >
      <div className="sw-panel-art" aria-hidden="true" data-fit={fitOf(it.image)}>
        {it.image && "art" in it.image ? (
          <VendorArt name={it.image.art} />
        ) : it.image ? (
          <Image src={it.image.src} alt="" width={it.image.width ?? 1200} height={it.image.height ?? 900} sizes="(max-width: 900px) 90vw, 420px" loading="lazy" />
        ) : (
          <span className="sw-ph" />
        )}
      </div>
      <div className="sw-panel-copy">
        <h3 className="sw-panel-title">{it.title}</h3>
        <p className="sw-panel-text">{it.text}</p>
        {it.tags.length > 0 && (
          <ul className="sw-chips">
            {it.tags.map((t) => (
              <li key={t} className="sw-chip-tag">
                {t}
              </li>
            ))}
          </ul>
        )}
        <Link href={it.href} className="tx-btn tx-btn-outline sw-panel-cta">
          {cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="sw-window sw-tour" style={{ "--n": items.length } as CSSProperties}>
      <noscript>
        <style>{`.sw-panel[hidden]{display:block!important}.sw-tab{display:none!important}.sw-tour-body{grid-template-columns:minmax(0,1fr)!important}.sw-panel{grid-column:1!important;grid-row:auto!important}`}</style>
      </noscript>
      <div className="sw-chrome" aria-hidden="true">
        <i /> <i /> <i />
        <span className="sw-chrome-title">{windowTitle}</span>
      </div>
      {/* Wide screens: the tab list holds only the tabs and the panels sit beside it (valid tabs markup; display: contents keeps one grid).
          Phones: the same elements interleaved as an accordion. CSS `order` gives both the same look before JavaScript runs. */}
      <div className="sw-tour-body">
        {tabs ? (
          <>
            <div role="tablist" aria-label={label} aria-orientation="vertical" className="sw-tablist">
              {items.map(renderTab)}
            </div>
            <div className="sw-panels">{items.map(renderPanel)}</div>
          </>
        ) : (
          items.flatMap((it, i) => [renderTab(it, i), renderPanel(it, i)])
        )}
      </div>
    </div>
  );
}
