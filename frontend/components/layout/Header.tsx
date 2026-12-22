"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import MobileMenu from "./MobileMenu";
import "@/styles/header.css";

const PILLAR_ICONS = [
  <span className="nav-dd-cat-icon" key="0">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path
                          d="M216,152v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H208A8,8,0,0,1,216,152ZM208,48H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V56A8,8,0,0,0,208,48Z"
                          opacity="0.2"
                        />
                        <path d="M208,136H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,64H48V152H208v48Zm0-160H48A16,16,0,0,0,32,56v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm0,64H48V56H208v48ZM192,80a12,12,0,1,1-12-12A12,12,0,0,1,192,80Zm0,96a12,12,0,1,1-12-12A12,12,0,0,1,192,176Z" />
                      </svg>
                    </span>,
  <span className="nav-dd-cat-icon" key="1">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path d="M232,120v72a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V120Z" opacity="0.2" />
                        <path d="M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM32,80H224v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32ZM224,192H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" />
                      </svg>
                    </span>,
  <span className="nav-dd-cat-icon" key="2">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path
                          d="M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z"
                          opacity="0.2"
                        />
                        <path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z" />
                      </svg>
                    </span>,
];

/** Pillars and services of the Services mega menu, read from the content provider by PageShell */
export type NavPillar = { slug: string; name: string; services: { slug: string; name: string }[] };

/** Vendor links of the Technology mega menu, read from the content provider by PageShell */
export type NavMenu = Partial<Record<"infrastructure" | "cybersecurity" | "software", { slug: string; name: string; logo?: string }[]>> & { services?: NavPillar[] };

export type NavPage = "home" | "about" | "services" | "partners" | "technology" | "contact";

/** Burger + mobile menu show up to this width and on every touch device (desktop dropdowns need real hover) */
const MOBILE_QUERY = "(max-width: 1100px), (hover: none)";

/**
 * Site header: the original <nav id="nav"> + mobile menu panel, markup unchanged.
 * Behaviour ported from the original inline scripts:
 *  - `scrolled` class once the page is scrolled past 60px
 *  - `nav-light` class when the section under the nav has data-nav="light"
 *  - burger menu: open/close, aria-expanded, body scroll lock,
 *    closes on link click, on route change and when the window leaves the mobile range (see MobileMenu)
 * The "Technology" mega-dropdown is pure CSS (:hover / :focus-within).
 */
export default function Header({ locale, active, menu }: { locale: Locale; active: NavPage; menu?: NavMenu }) {
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // The menu is open only for the route it was opened on, so any route change (links, back/forward) closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const close = useCallback(() => setOpenAt(null), []);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    // Sections are listed once per page instead of on every scroll event.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      navEl.classList.toggle("scrolled", window.scrollY > 60);
      const navMidY = navEl.getBoundingClientRect().bottom - 10;
      let theme = "dark";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= navMidY && r.bottom >= navMidY) theme = s.getAttribute("data-nav") || theme;
      }
      navEl.classList.toggle("nav-light", theme === "light");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      if (!mq.matches) setOpenAt(null);
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav id="nav" ref={navRef}>
        <Link href={`/${locale}`} className="nav-logo">
          <img src="/assets/logos/brandmark-reverse.png" alt="OVEEQ" className="logo-w" width={694} height={229} />{" "}
          <img src="/assets/logos/logo-rgb.png" alt="OVEEQ" className="logo-b logo-purple" width={694} height={229} />
        </Link>{" "}
        <ul className="nav-links">
          <li className="nav-item has-dd">
            <Link href={`/${locale}/technology`} className={active === "technology" || active === "partners" ? "active" : undefined}>
              Technology
              <svg className="nav-caret" viewBox="0 0 12 8" fill="none">
                <path
                  d="M1 1.5L6 6.5L11 1.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>{" "}
            <div className="nav-dd">
              <div className="nav-dd-panel nav-dd-panel-wide">
                <div className="nav-dd-col">
                  <div className="nav-dd-cathead">
                    <span className="nav-dd-cat-icon">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path
                          d="M216,152v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H208A8,8,0,0,1,216,152ZM208,48H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V56A8,8,0,0,0,208,48Z"
                          opacity="0.2"
                        />
                        <path d="M208,136H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,64H48V152H208v48Zm0-160H48A16,16,0,0,0,32,56v48a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm0,64H48V56H208v48ZM192,80a12,12,0,1,1-12-12A12,12,0,0,1,192,80Zm0,96a12,12,0,1,1-12-12A12,12,0,0,1,192,176Z" />
                      </svg>
                    </span>
                    <Link href={`/${locale}/technology/infrastructure`} className="nav-dd-cat">
                      Infrastructure &amp; Hardware
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    {(menu?.infrastructure ?? []).map((v) => (
                      <li key={v.slug}>
                        <Link href={`/${locale}/technology/infrastructure/${v.slug}`}>{v.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="nav-dd-col">
                  <div className="nav-dd-cathead">
                    <span className="nav-dd-cat-icon">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path
                          d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z"
                          opacity="0.2"
                        />
                        <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z" />
                      </svg>
                    </span>
                    <Link href={`/${locale}/technology/cybersecurity`} className="nav-dd-cat">
                      Cybersecurity
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    {(menu?.cybersecurity ?? []).map((v) => (
                      <li key={v.slug}>
                        <Link href={`/${locale}/technology/cybersecurity/${v.slug}`}>{v.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="nav-dd-col">
                  <div className="nav-dd-cathead">
                    <span className="nav-dd-cat-icon">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path
                          d="M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z"
                          opacity="0.2"
                        />
                        <path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z" />
                      </svg>
                    </span>
                    <Link href={`/${locale}/technology/software`} className="nav-dd-cat">
                      Software &amp; Platforms
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    {(menu?.software ?? []).map((v) => (
                      <li key={v.slug}>
                        <Link href={`/${locale}/technology/software/${v.slug}`}>{v.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
          <li className="nav-item has-dd">
            <Link href={`/${locale}/services`} className={active === "services" ? "active" : undefined}>
              Services
              <svg className="nav-caret" viewBox="0 0 12 8" fill="none">
                <path
                  d="M1 1.5L6 6.5L11 1.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>{" "}
            <div className="nav-dd nav-dd-wide">
              <div className="nav-dd-panel nav-dd-panel-wide">
                {(menu?.services ?? []).map((p, i) => (
                  <div className="nav-dd-col" key={p.slug}>
                    <div className="nav-dd-cathead">
                      {PILLAR_ICONS[i]}
                      <Link href={`/${locale}/services/${p.slug}`} className="nav-dd-cat">
                        {p.name}
                      </Link>
                    </div>
                    <ul className="nav-dd-sublist">
                      {p.services.map((sv) => (
                        <li key={sv.slug}>
                          <Link href={`/${locale}/services/${p.slug}/${sv.slug}`}>{sv.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
          <li>
            <Link href={`/${locale}/about`} className={active === "about" ? "active" : undefined}>
              About
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/contact`} className="nav-cta">
              Contact
            </Link>
          </li>
        </ul>{" "}
        <button
          className={"nav-burger" + (open ? " open" : "")}
          id="navBurger"
          ref={burgerRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navMobile"
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <MobileMenu locale={locale} active={active} menu={menu} open={open} onClose={close} burgerRef={burgerRef} />
    </>
  );
}
