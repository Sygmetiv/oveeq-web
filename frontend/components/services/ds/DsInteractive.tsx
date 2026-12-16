"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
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
export function FilterGrid({ categories, allLabel, countLabel, aria, items, className }: { categories: string[]; allLabel: string; countLabel: string; aria: string; items: { cat: number; node: ReactNode }[]; className?: string }) {
  const [cat, setCat] = useState(-1);
  const shown = items.filter((x) => cat < 0 || x.cat === cat).length;
  return (
    <div className="ds-filter">
      <div className="ds-filterbar">
        <div className="ds-filterbar-chips" role="group" aria-label={aria}>
          {[allLabel, ...categories].map((c, n) => (
            <button key={c} type="button" className="ds-fchip" aria-pressed={cat === n - 1} onClick={() => setCat(n - 1)}>{c}</button>
          ))}
        </div>
        <span className="ds-filter-count" aria-live="polite">{countLabel.replace("{n}", String(shown)).replace("{total}", String(items.length))}</span>
      </div>
      <ul className={className}>
        {items.map((x, n) => <li key={n} hidden={cat >= 0 && x.cat !== cat} className="ds-bento-item" data-n={n}>{x.node}</li>)}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ picker */
export function Picker({ rows, labels }: { rows: { situation: string; start: string; questions: string[]; get: string }[]; labels: { aria: string; start: string; questions: string; get: string } }) {
  const ready = useReady();
  const [i, setI] = useState(0);
  return (
    <div className="ds-picker" data-ready={ready ? "" : undefined}>
      <div className="ds-picker-chips" role="group" aria-label={labels.aria}>
        {rows.map((r, n) => <button key={r.situation} type="button" className="ds-fchip" aria-pressed={ready ? i === n : undefined} onClick={() => setI(n)}>{r.situation}</button>)}
      </div>
      <div className="ds-picker-results" aria-live="polite">
        {rows.map((r, n) => (
          <article key={r.situation} className="ds-pick" hidden={ready && i !== n}>
            <h3 className="ds-pick-situation">{r.situation}</h3>
            <dl>
              <div><dt>{labels.start}</dt><dd>{r.start}</dd></div>
              <div><dt>{labels.questions}</dt><dd><ul>{r.questions.map((q) => <li key={q}><Tick />{q}</li>)}</ul></dd></div>
              <div><dt>{labels.get}</dt><dd>{r.get}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ paths (pill tab switcher) */
export function PathSwitcher({ items, aria }: { items: { title: string; outcome: string; text: string }[]; aria: string }) {
  const ready = useReady();
  const [i, setI] = useState(0);
  return (
    <div className="ds-paths" data-ready={ready ? "" : undefined}>
      <div className="ds-picker-chips" role="group" aria-label={aria}>
        {items.map((p, n) => <button key={p.title} type="button" className="ds-fchip" aria-pressed={ready ? i === n : undefined} onClick={() => setI(n)}>{p.title}</button>)}
      </div>
      <div className="ds-path-cards" aria-live="polite">
        {items.map((p, n) => (
          <article key={p.title} className="ds-path" hidden={ready && i !== n}>
            <span className="ds-outcome">{p.outcome}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ scroll rail */
export function ScrollRail({ items, aria }: { items: { id: string; label: string }[]; aria: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((x) => document.getElementById(x.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id); }, { rootMargin: "-20% 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <div className="ds-rail" role="navigation" aria-label={aria}>
      {items.map((x) => <a key={x.id} href={`#${x.id}`} className="ds-rail-link" aria-current={active === x.id ? "true" : undefined}>{x.label}</a>)}
    </div>
  );
}

/* ------------------------------------------------------------------ integration map with chapters */
export function MapChapters({ nodes, chapters, aria }: { nodes: string[]; chapters: { node: number; title: string; text: string }[]; aria: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(Number((v.target as HTMLElement).dataset.n)); }, { rootMargin: "-30% 0px -50% 0px" });
    refs.current.forEach((e) => e && io.observe(e));
    return () => io.disconnect();
  }, []);
  const hot = chapters[active]?.node ?? 0;
  const pos = [[18, 22], [82, 22], [18, 78], [82, 78], [50, 90]];
  return (
    <div className="ds-mapwrap">
      <div className="ds-mapsticky">
        <div className="ds-map" role="img" aria-label={aria}>
          <svg className="ds-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {nodes.map((_, n) => <line key={n} x1="50" y1="52" x2={pos[n][0]} y2={pos[n][1]} vectorEffect="non-scaling-stroke" data-hot={hot === n ? "" : undefined} />)}
          </svg>
          <div className="ds-map-core"><span>Integration layer</span></div>
          {nodes.map((label, n) => <span key={label} className="ds-map-node" style={{ insetInlineStart: `${pos[n][0]}%`, insetBlockStart: `${pos[n][1]}%` }} data-hot={hot === n ? "" : undefined}>{label}</span>)}
        </div>
      </div>
      <ol className="ds-chapters">
        {chapters.map((c, n) => (
          <li key={c.title} className="ds-chapter" data-n={n} ref={(el) => { refs.current[n] = el; }} data-active={active === n ? "" : undefined}>
            <span className="ds-chapter-n" aria-hidden="true">{n + 1}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
