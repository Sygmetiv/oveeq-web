"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import type { NavMenu, NavPage } from "./Header";

type Item = { slug: string; name: string; logo?: string };
type Group = { slug: string; name: string; href: string; items: Item[]; allLabel: string };
type Section = { key: "tech" | "services"; title: string; allHref: string; allLabel: string; base: string; groups: Group[] };

const TECH_CATS = [
  { slug: "infrastructure", name: "Infrastructure & Hardware", short: "infrastructure" },
  { slug: "cybersecurity", name: "Cybersecurity", short: "cybersecurity" },
  { slug: "software", name: "Software & Platforms", short: "software" },
] as const;

const Chevron = () => (
  <svg className="mm-chev" viewBox="0 0 12 8" fill="none" aria-hidden="true">
    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Full-height mobile / tablet / touch menu. Built from the same NavMenu data as the desktop
 * dropdowns, so a vendor or service added in the content provider shows up in both.
 * Only mounted while open: state (open section, search) resets on every open.
 */
export default function MobileMenu({
  locale,
  active,
  menu,
  open,
  onClose,
  burgerRef,
}: {
  locale: Locale;
  active: NavPage;
  menu?: NavMenu;
  open: boolean;
  onClose: () => void;
  burgerRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div className="nav-mobile" id="navMobile" hidden={!open}>
      {open && <Sheet locale={locale} active={active} menu={menu} onClose={onClose} burgerRef={burgerRef} />}
    </div>
  );
}

function Sheet({
  locale,
  active,
  menu,
  onClose,
  burgerRef,
}: {
  locale: Locale;
  active: NavPage;
  menu?: NavMenu;
  onClose: () => void;
  burgerRef: RefObject<HTMLButtonElement | null>;
}) {
  const pathname = usePathname();
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const L = `/${locale}`;

  const sections = useMemo<Section[]>(
    () => [
      {
        key: "tech",
        title: "Technology",
        allHref: `${L}/partners`,
        allLabel: "All technology",
        base: `${L}/technology`,
        groups: TECH_CATS.map((c) => ({
          slug: c.slug,
          name: c.name,
          href: `${L}/technology/${c.slug}`,
          allLabel: `View all ${c.short}`,
          items: menu?.[c.slug] ?? [],
        })),
      },
      {
        key: "services",
        title: "Services",
        allHref: `${L}/services`,
        allLabel: "All services",
        base: `${L}/services`,
        groups: (menu?.services ?? []).map((p) => ({
          slug: p.slug,
          name: p.name,
          href: `${L}/services/${p.slug}`,
          allLabel: `View all ${p.name.toLowerCase()}`,
          items: p.services,
        })),
      },
    ],
    [L, menu],
  );

  // The page you are on decides which section (and group) starts open.
  const [section, setSection] = useState<string | null>(() => {
    if (pathname.startsWith(`${L}/technology`) || pathname.startsWith(`${L}/partners`)) return "tech";
    if (pathname.startsWith(`${L}/services`)) return "services";
    return null;
  });
  const [group, setGroup] = useState<string | null>(() => {
    const seg = pathname.split("/");
    return seg[2] === "technology" || seg[2] === "services" ? (seg[3] ?? null) : null;
  });
  const [query, setQuery] = useState("");

  // Focus moves into the sheet on open and back to the burger on close.
  useEffect(() => {
    closeRef.current?.focus();
    const burger = burgerRef.current;
    return () => burger?.focus();
  }, [burgerRef]);

  // Escape closes even if focus was dropped on the backdrop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Focus trap: Tab and Shift+Tab cycle through the visible controls inside the sheet.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !rootRef.current) return;
    const nodes = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not([disabled])"),
    ).filter((n) => !n.closest("[hidden]"));
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const cur = document.activeElement;
    if (e.shiftKey && cur === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && cur === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    return sections.flatMap((s) =>
      s.groups.flatMap((g) =>
        g.items
          .filter((i) => i.name.toLowerCase().includes(q))
          .map((i) => ({ ...i, href: `${g.href}/${i.slug}`, where: g.name, key: `${s.key}/${g.slug}/${i.slug}` })),
      ),
    );
  }, [q, sections]);

  const isCurrent = (href: string) => pathname === href || pathname === `${href}/`;
  const cur = (href: string) => (isCurrent(href) ? ("page" as const) : undefined);

  return (
    <div
      className="mm"
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      onKeyDown={onKeyDown}
    >
      <div className="mm-top">
        <Link href={L} className="mm-logo-link" onClick={onClose} aria-label="OVEEQ home">
          <img src="/assets/logos/brandmark-reverse.png" alt="" width={694} height={229} />
        </Link>
        <button type="button" className="mm-close" ref={closeRef} onClick={onClose} aria-label="Close menu">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div className="mm-scroll">
        <div className="mm-search" role="search">
          <label className="mm-sr" htmlFor={`${uid}-q`}>
            Search technology and services
          </label>
          <input
            id={`${uid}-q`}
            ref={searchRef}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search vendors and services"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="mm-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
            >
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
        <p className="mm-count" role="status" aria-live="polite">
          {q ? (results.length ? `${results.length} result${results.length === 1 ? "" : "s"}` : "No results") : ""}
        </p>

        {q ? (
          <ul className="mm-results">
            {results.map((r) => (
              <li key={r.key}>
                <Link href={r.href} className="mm-row" onClick={onClose} aria-current={cur(r.href)}>
                  {r.logo && (
                    <span className="mm-logo">
                      <img src={r.logo} alt="" width={28} height={28} loading="lazy" />
                    </span>
                  )}
                  <span className="mm-name">{r.name}</span>
                  <span className="mm-where">{r.where}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mm-acc">
            {sections.map((s) => {
              const isOpen = section === s.key;
              const pid = `${uid}-${s.key}`;
              return (
                <div className="mm-sec" key={s.key}>
                  <h2 className="mm-h mm-split">
                    <Link href={s.allHref} className="mm-trigger mm-split-link" onClick={onClose} aria-current={cur(s.allHref)}>
                      {s.title}
                    </Link>
                    <button
                      type="button"
                      className="mm-split-btn"
                      id={`${pid}-btn`}
                      aria-expanded={isOpen}
                      aria-controls={pid}
                      aria-label={`${isOpen ? "Collapse" : "Expand"} ${s.title}`}
                      onClick={() => {
                        setSection(isOpen ? null : s.key);
                        if (!isOpen) setGroup(null);
                      }}
                    >
                      <Chevron />
                    </button>
                  </h2>
                  <div className="mm-panel" id={pid} role="region" aria-labelledby={`${pid}-btn`} hidden={!isOpen}>
                    {s.groups.map((g) => {
                      const gOpen = group === g.slug;
                      const gid = `${pid}-${g.slug}`;
                      return (
                        <div className="mm-grp" key={g.slug}>
                          <h3 className="mm-h2 mm-split">
                            <Link href={g.href} className="mm-trigger mm-trigger-sub mm-split-link" onClick={onClose} aria-current={cur(g.href)}>
                              {g.name}
                            </Link>
                            <button
                              type="button"
                              className="mm-split-btn"
                              id={`${gid}-btn`}
                              aria-expanded={gOpen}
                              aria-controls={gid}
                              aria-label={`${gOpen ? "Collapse" : "Expand"} ${g.name}`}
                              onClick={() => setGroup(gOpen ? null : g.slug)}
                            >
                              <Chevron />
                            </button>
                          </h3>
                          <div className="mm-panel" id={gid} hidden={!gOpen}>
                            <ul className={s.key === "tech" ? "mm-grid" : "mm-list"}>
                              {g.items.map((i) => {
                                const href = `${g.href}/${i.slug}`;
                                return (
                                  <li key={i.slug}>
                                    <Link href={href} className="mm-row" onClick={onClose} aria-current={cur(href)}>
                                      {i.logo && (
                                        <span className="mm-logo">
                                          <img src={i.logo} alt="" width={28} height={28} loading="lazy" />
                                        </span>
                                      )}
                                      <span className="mm-name">{i.name}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <div className="mm-sec">
              <h2 className="mm-h">
                <Link
                  href={`${L}/about`}
                  className="mm-trigger mm-linkrow"
                  onClick={onClose}
                  aria-current={active === "about" ? "page" : undefined}
                >
                  About
                </Link>
              </h2>
            </div>
            <div className="mm-sec">
              <h2 className="mm-h">
                <Link
                  href={`${L}/contact`}
                  className="mm-trigger mm-linkrow"
                  onClick={onClose}
                  aria-current={active === "contact" ? "page" : undefined}
                >
                  Contact
                </Link>
              </h2>
            </div>
          </div>
        )}
      </div>

      <div className="mm-bottom">
        <Link href={`${L}/contact`} className="mm-cta" onClick={onClose} aria-current={active === "contact" ? "page" : undefined}>
          Contact us
        </Link>
        <a className="mm-quick" href={CONTACT.phoneHref}>
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z" />
          </svg>
          <span><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></span>
        </a>
        <a className="mm-quick" href={CONTACT.emailHref}>
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
            <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
          </svg>
          <span>{CONTACT.emailLabel}</span>
        </a>
      </div>
    </div>
  );
}
