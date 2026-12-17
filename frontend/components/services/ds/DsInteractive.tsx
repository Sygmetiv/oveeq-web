"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
import MobileSnapRow from "../shared/MobileSnapRow";
import { DsScreen, type DsScreenKind } from "./DsArt";

/** True after the first client render. The server markup shows everything, so the pages also work without JavaScript. */
const noop = () => () => {};
function useReady() {
  return useSyncExternalStore(noop, () => true, () => false);
}
const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.500 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Tick = () => (
  <svg className="ds-tick" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* ------------------------------------------------------------------ stack builder */
export type StackService = { slug: string; name: string; summary: string; href: string; art: ServiceArtKey };
export function StackBuilder({ chips, services, labels, quoteBase, topic }: {
  chips: { label: string; serviceSlug: string }[];
  services: StackService[];
  labels: { panelTitle: string; talk: string; summary: string; empty: string; view: string; aria: string };
  quoteBase: string;
  topic: string;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));
  const shown = picked.length ? services.filter((s) => picked.includes(s.slug)) : services;
  const t = picked.length ? `${topic}: ${shown.map((s) => s.name).join(", ")}` : topic;
  return (
    <div className="ds-stack">
      <fieldset className="ds-chips">
        <legend className="sv-sr">{labels.aria}</legend>
        {chips.map((c) => (
          <label className="ds-chip" key={c.serviceSlug}>
            <input type="checkbox" checked={picked.includes(c.serviceSlug)} onChange={() => toggle(c.serviceSlug)} />
            <span>{c.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="ds-panel">
        <div className="ds-panel-bar">
          <span className="ds-panel-title">{labels.panelTitle}</span>
          <span className="ds-panel-count" aria-live="polite">{picked.length ? labels.summary.replace("{n}", String(picked.length)) : labels.empty}</span>
        </div>
        <ul className="ds-stack-list">
          {shown.map((s) => (
            <li className="ds-stack-card" key={s.slug}>
              <span className="ds-stack-art"><ServiceArt name={s.art} /></span>
              <span className="ds-stack-text"><strong>{s.name}</strong><span>{s.summary}</span></span>
              <Link className="tx-btn tx-btn-outline ds-go" href={s.href}><span>{labels.view}</span><Arrow /></Link>
            </li>
          ))}
        </ul>
        <Link className="tx-btn ds-talk" href={`${quoteBase}?topic=${encodeURIComponent(t)}`}><span>{labels.talk}</span><Arrow /></Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ tab workspace */
export type ExplorerTab = { slug: string; name: string; summary: string; href: string; checks: string[]; vendors: { slug: string; name: string; logo: string; href: string }[]; screen: DsScreenKind };
export function TabWorkspace({ tabs, aria, viewLabel }: { tabs: ExplorerTab[]; aria: string; viewLabel: string }) {
  const ready = useReady();
  const [i, setI] = useState(0);
  const base = useId().replace(/:/g, "");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    const next = k === "ArrowDown" || k === "ArrowRight" ? (i + 1) % tabs.length : k === "ArrowUp" || k === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : k === "Home" ? 0 : k === "End" ? tabs.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="ds-tabs" data-ready={ready ? "" : undefined}>
      <div className="ds-tablist" role={ready ? "tablist" : undefined} aria-label={aria} aria-orientation="vertical" onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button key={t.slug} ref={(el) => { refs.current[n] = el; }} type="button" className="ds-tab" role={ready ? "tab" : undefined} id={`${base}-t${n}`} aria-controls={`${base}-p${n}`} aria-selected={ready ? i === n : undefined} tabIndex={ready && i !== n ? -1 : 0} onClick={() => setI(n)}>
            <span>{t.name}</span>
          </button>
        ))}
      </div>
      <div className="ds-tabpanels">
        {tabs.map((t, n) => (
          <section key={t.slug} className="ds-tabpanel" role={ready ? "tabpanel" : undefined} id={`${base}-p${n}`} aria-labelledby={`${base}-t${n}`} hidden={ready && i !== n}>
            <div className="ds-tabpanel-art" role="img" aria-label={t.name}><TabScreen kind={t.screen} /></div>
            <div className="ds-tabpanel-body">
              <h3>{t.name}</h3>
              <p>{t.summary}</p>
              <ul className="ds-checklist">{t.checks.map((c) => <li key={c}><Tick />{c}</li>)}</ul>
              <ul className="ds-logos">{t.vendors.map((v) => <li key={v.slug}><Link href={v.href} aria-label={v.name}><span className="ds-logo-box"><Image src={v.logo} alt="" fill sizes="120px" style={{ objectFit: "contain" }} /></span></Link></li>)}</ul>
              <Link className="tx-btn ds-go-solid" href={t.href}><span>{viewLabel}</span><Arrow /></Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
function TabScreen({ kind }: { kind: DsScreenKind }) {
  const id = useId().replace(/:/g, "");
  return <svg viewBox="0 0 240 170" focusable="false" aria-hidden="true"><DsScreen id={id} kind={kind} /></svg>;
}

/* ------------------------------------------------------------------ filter bar + catalogue */
export function FilterGrid({ categories, allLabel, countLabel, aria, items, className, nav, region }: { categories: string[]; allLabel: string; countLabel: string; aria: string; items: { cat: number; node: ReactNode }[]; className?: string; nav: { prev: string; next: string }; region: string }) {
  const [cat, setCat] = useState(-1);
  const shown = items.filter((x) => cat < 0 || x.cat === cat).length;
  return (
    <div className="ds-filter">
      {categories.length > 0 && (
        <div className="ds-filterbar">
          <div className="ds-filterbar-chips" role="group" aria-label={aria}>
            {[allLabel, ...categories].map((c, n) => (
              <button key={c} type="button" className="ds-fchip" aria-pressed={cat === n - 1} onClick={() => setCat(n - 1)}>{c}</button>
            ))}
          </div>
          <span className="ds-filter-count" aria-live="polite">{countLabel.replace("{n}", String(shown)).replace("{total}", String(items.length))}</span>
        </div>
      )}
      <MobileSnapRow className={className} label={region} labels={nav}>
        {items.map((x, n) => <li key={n} hidden={cat >= 0 && x.cat !== cat} className="ds-bento-item" data-n={n}>{x.node}</li>)}
      </MobileSnapRow>
    </div>
  );
}

/* ------------------------------------------------------------------ situation board */
export type SituationRow = { situation: string; start: string; questions: string[]; get: string; first: string; note?: string; link?: { href: string; label: string } };
/**
 * "Where should we start?": five situations. Desktop: a vertical pill list and one result card (all cards are in the server markup, so it also works without JavaScript).
 * Phones: the pill list is hidden and every card sits in a swipe row (MobileSnapRow: arrow pills and a thin progress bar).
 */
export function SituationBoard({ rows, labels, nav }: { rows: SituationRow[]; labels: { aria: string; start: string; questions: string; get: string; first: string }; nav: { prev: string; next: string } }) {
  const ready = useReady();
  const [i, setI] = useState(0);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const m = (n + d + rows.length) % rows.length;
    setI(m);
    (e.currentTarget.parentElement?.children[m] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="ds-sit" data-ready={ready ? "" : undefined}>
      <div className="ds-sit-list" role="group" aria-label={labels.aria}>
        {rows.map((r, n) => (
          <button key={r.situation} type="button" className="ds-sit-pill" aria-pressed={ready ? i === n : undefined} tabIndex={ready && i !== n ? -1 : 0} onClick={() => setI(n)} onKeyDown={(e) => onKey(e, n)}>
            <span className="ds-sit-n" aria-hidden="true">{n + 1}</span><span>{r.situation}</span>
          </button>
        ))}
      </div>
      <MobileSnapRow className="ds-sit-cards" label={labels.aria} labels={nav}>
        {rows.map((r, n) => (
          <li key={r.situation} className="ds-sit-card" data-active={!ready || i === n ? "" : undefined}>
            <h3><span className="ds-sit-n ds-sit-n-card" aria-hidden="true">{n + 1}</span>{r.situation}</h3>
            <dl>
              <div><dt>{labels.start}</dt><dd>{r.start}</dd></div>
              <div><dt>{labels.questions}</dt><dd><ul>{r.questions.map((q) => <li key={q}><Tick />{q}</li>)}</ul></dd></div>
              <div><dt>{labels.get}</dt><dd>{r.get}</dd></div>
              <div><dt>{labels.first}</dt><dd>{r.first}</dd></div>
            </dl>
            {r.note && <p className="ds-sit-note">{r.note}</p>}
            {r.link && <Link className="tx-btn tx-btn-outline ds-sit-link" href={r.link.href}><span>{r.link.label}</span><Arrow /></Link>}
          </li>
        ))}
      </MobileSnapRow>
    </div>
  );
}
