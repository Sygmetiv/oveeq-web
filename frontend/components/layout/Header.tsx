"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

export type NavPage = "home" | "about" | "services" | "partners" | "contact";

/**
 * Site header: the original <nav id="nav"> + mobile menu panel, markup unchanged.
 * Behaviour ported from the original inline scripts:
 *  - `scrolled` class once the page is scrolled past 60px
 *  - `nav-light` class when the section under the nav has data-nav="light"
 *  - burger menu: open/close, aria-expanded, z-index bump, body scroll lock,
 *    closes on link click and when the window grows past 860px
 * The "Technology" mega-dropdown is pure CSS (:hover / :focus-within).
 */
export default function Header({ locale, active }: { locale: Locale; active: NavPage }) {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const onScrollState = () => navEl.classList.toggle("scrolled", window.scrollY > 60);
    const updateNav = () => {
      const navMidY = navEl.getBoundingClientRect().bottom - 10;
      let theme = "dark";
      document.querySelectorAll("[data-nav]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= navMidY && r.bottom >= navMidY) theme = s.getAttribute("data-nav") || theme;
      });
      navEl.classList.toggle("nav-light", theme === "light");
    };
    window.addEventListener("scroll", onScrollState);
    window.addEventListener("scroll", updateNav, { passive: true });
    updateNav();
    return () => {
      window.removeEventListener("scroll", onScrollState);
      window.removeEventListener("scroll", updateNav);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav id="nav" ref={navRef} style={open ? { zIndex: 200 } : undefined}>
        <Link href={`/${locale}`} className="nav-logo">
          <img src="/assets/logos/brandmark-reverse.png" alt="OVEEQ" className="logo-w" />{" "}
          <img src="/assets/logos/logo-rgb.png" alt="OVEEQ" className="logo-b logo-purple" />
        </Link>{" "}
        <ul className="nav-links">
          <li className="nav-item has-dd">
            <Link href={`/${locale}/partners`} className={active === "partners" ? "active" : undefined}>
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
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/dell`}>Dell</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/cisco`}>Cisco</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/hpe-aruba`}>HPE / Aruba</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/synology`}>Synology</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/exagrid`}>ExaGrid</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/kemp`}>KEMP</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/radware`}>Radware</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/f5`}>F5</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/schneider-electric`}>Schneider Electric</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/infrastructure/panduit`}>Panduit</Link>
                    </li>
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
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/palo-alto-networks`}>Palo Alto Networks</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/crowdstrike`}>CrowdStrike</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/fortinet`}>Fortinet</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/sophos`}>Sophos</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/kaspersky`}>Kaspersky</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/trend-micro`}>Trend Micro</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/beyondtrust`}>BeyondTrust</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/barracuda`}>Barracuda</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/linkshadow`}>LinkShadow</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/cybersecurity/gfi-software`}>GFI Software</Link>
                    </li>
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
                    <li>
                      <Link href={`/${locale}/technology/software/microsoft`}>Microsoft</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/vmware`}>VMware</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/veeam`}>Veeam</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/red-hat`}>Red Hat</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/adobe`}>Adobe</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/acronis`}>Acronis</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/avaya`}>Avaya</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/ribbon`}>Ribbon</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/veritas`}>Veritas</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/technology/software/logitech`}>Logitech</Link>
                    </li>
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
                    <Link href={`/${locale}/services#hardware`} className="nav-dd-cat">
                      Hardware &amp; Infrastructure
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    <li>
                      <Link href={`/${locale}/services#svc-networking`}>Networking Equipment</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-servers-storage`}>Servers &amp; Storage</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-security-appliances`}>Security Appliances</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-communication`}>Communication Systems</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-workstations`}>Workstations &amp; End-User Devices</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-power-dc`}>Power &amp; Data Centre Infrastructure</Link>
                    </li>
                  </ul>
                </div>
                <div className="nav-dd-col">
                  <div className="nav-dd-cathead">
                    <span className="nav-dd-cat-icon">
                      <svg viewBox="0 0 256 256" fill="currentColor">
                        <path d="M232,120v72a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V120Z" opacity="0.2" />
                        <path d="M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM32,80H224v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32ZM224,192H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" />
                      </svg>
                    </span>
                    <Link href={`/${locale}/services#professional`} className="nav-dd-cat">
                      Professional Services
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    <li>
                      <Link href={`/${locale}/services#svc-it-deployment`}>IT Infrastructure Deployment</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-cyber-consulting`}>
                        Cybersecurity Consulting &amp; NCA Compliance
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-cloud-migration`}>Cloud Migration</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-managed-it`}>Managed IT Support</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-disaster-recovery`}>
                        Disaster Recovery &amp; Business Continuity
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-security-ops`}>Security Operations</Link>
                    </li>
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
                    <Link href={`/${locale}/services#digital`} className="nav-dd-cat">
                      Digital Solutions
                    </Link>
                  </div>
                  <ul className="nav-dd-sublist">
                    <li>
                      <Link href={`/${locale}/services#svc-cloud-services`}>Cloud Services</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-cyber-software`}>Cybersecurity Software</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-collaboration`}>Collaboration Platforms</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-data-analytics`}>Data Analytics &amp; AI Platforms</Link>
                    </li>
                    <li>
                      <Link href={`/${locale}/services#svc-system-integration`}>System Integration</Link>
                    </li>
                  </ul>
                </div>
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
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <div className={"nav-mobile" + (open ? " open" : "")} id="navMobile">
        <div className="nav-mobile-inner">
          <Link
            href={`/${locale}/partners`}
            className={"nav-mobile-link" + (active === "partners" ? " active" : "")}
            onClick={close}
          >
            Technology
          </Link>{" "}
          <Link
            href={`/${locale}/services`}
            className={"nav-mobile-link" + (active === "services" ? " active" : "")}
            onClick={close}
          >
            Services
          </Link>{" "}
          <Link
            href={`/${locale}/about`}
            className={"nav-mobile-link" + (active === "about" ? " active" : "")}
            onClick={close}
          >
            About
          </Link>{" "}
          <Link
            href={`/${locale}/contact`}
            className={"nav-mobile-cta" + (active === "contact" ? " active" : "")}
            onClick={close}
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
