"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
import MobileSnapRow, { SnapControls, useSnapScroller } from "../shared/MobileSnapRow";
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
const GoalTick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff" /><circle cx="12" cy="12" r="10" fill="currentColor" /><path d="M7.500 12.500l3.200 3.200L16.500 9" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const EmptyArt = () => (
  <svg viewBox="0 0 96 78" aria-hidden="true" focusable="false">
    <rect x="14" y="44" width="68" height="18" rx="9" fill="#dbe9ff" />
    <rect x="22" y="26" width="52" height="18" rx="9" fill="#b8d4ff" />
    <rect x="30" y="8" width="36" height="18" rx="9" fill="#8fc3ff" />
    <circle cx="70" cy="17" r="4" fill="#fff" />
  </svg>
);
/**
 * "Build your stack": five goal cards (real checkboxes) and a result window below. Without JavaScript the server markup shows all five service cards;
 * once the page is interactive the window shows the picked goals only, or a friendly empty state.
 */
export function StackBuilder({ chips, services, labels, quoteBase, topic }: {
  chips: { label: string; serviceSlug: string }[];
  services: StackService[];
  labels: { panelTitle: string; talk: string; summary: string; empty: string; clear: string; view: string; aria: string };
  quoteBase: string;
  topic: string;
}) {
  const ready = useReady();
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  const shown = ready ? services.filter((s) => picked.includes(s.slug)) : services;
  const t = picked.length ? `${topic}: ${shown.map((s) => s.name).join(", ")}` : topic;
  return (
    <div className="ds-stack">
      <fieldset className="ds-goals">
        <legend className="sv-sr">{labels.aria}</legend>
        {chips.map((c) => {
          const s = bySlug.get(c.serviceSlug);
          return (
            <label className="ds-goal" key={c.serviceSlug}>
              <input type="checkbox" checked={picked.includes(c.serviceSlug)} onChange={() => toggle(c.serviceSlug)} />
              <span className="ds-goal-ico" aria-hidden="true">{s && <ServiceArt name={s.art} />}</span>
              <span className="ds-goal-text">{c.label}</span>
              <span className="ds-goal-tick" aria-hidden="true"><GoalTick /></span>
            </label>
          );
        })}
      </fieldset>
      <div className="ds-panel" data-picked={picked.length ? "" : undefined}>
        <div className="ds-panel-bar">
          <span className="ds-panel-title">{labels.panelTitle}</span>
          <span className="ds-panel-count" aria-live="polite" hidden={!ready}>{labels.summary.replace("{n}", String(picked.length))}</span>
        </div>
        {ready && !picked.length ? (
          <div className="ds-stack-empty"><EmptyArt /><p>{labels.empty}</p></div>
        ) : (
          <ul className="ds-stack-list">
            {shown.map((s) => (
              <li className="ds-stack-card" key={s.slug}>
                <span className="ds-stack-art"><ServiceArt name={s.art} /></span>
                <span className="ds-stack-text"><strong>{s.name}</strong><span>{s.summary}</span></span>
                <Link className="tx-btn tx-btn-outline ds-go" href={s.href}><span>{labels.view}</span><Arrow /></Link>
              </li>
            ))}
          </ul>
        )}
        <div className="ds-panel-foot">
          <Link className="tx-btn ds-talk" href={`${quoteBase}?topic=${encodeURIComponent(t)}`}><span>{labels.talk}</span><Arrow /></Link>
          {ready && picked.length > 0 && <button type="button" className="tx-btn tx-btn-outline ds-clear" onClick={() => setPicked([])}>{labels.clear}</button>}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ tab workspace */
export type ExplorerTab = { slug: string; name: string; summary: string; href: string; checks: string[]; vendors: { slug: string; name: string; logo: string; href: string }[]; screen: DsScreenKind };
export function TabWorkspace({ tabs, aria, viewLabel, nav = { prev: "Previous", next: "Next" } }: { tabs: ExplorerTab[]; aria: string; viewLabel: string; nav?: { prev: string; next: string } }) {
  const ready = useReady();
  const [i, setI] = useState(0);
  const base = useId().replace(/:/g, "");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const sc = useSnapScroller(listRef);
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
      <div className="ds-tabnav">
      <div className="ds-tablist" ref={listRef} role={ready ? "tablist" : undefined} aria-label={aria} aria-orientation="vertical" onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button key={t.slug} ref={(el) => { refs.current[n] = el; }} type="button" className="ds-tab" role={ready ? "tab" : undefined} id={`${base}-t${n}`} aria-controls={`${base}-p${n}`} aria-selected={ready ? i === n : undefined} tabIndex={ready && i !== n ? -1 : 0} onClick={() => setI(n)}>
            <span>{t.name}</span>
          </button>
        ))}
      </div>
      <SnapControls ctlRef={sc.ctl} scrollable={sc.scrollable} edge={sc.edge} go={sc.go} labels={nav} dark />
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
