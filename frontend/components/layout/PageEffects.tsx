"use client";

import { useEffect } from "react";

/**
 * Page-level behaviour from the original inline scripts, re-run for every page:
 *  - .reveal elements fade in when scrolled into view (they are server-rendered
 *    with `hidden`, which is what the original script added before first paint)
 *  - countUp: .count[data-target] numbers count up when .stats-grid is visible (home)
 *  - pillarNav: highlights the .pnav-item of the pillar section in view (services)
 */
export default function PageEffects({
  countUp = false,
  pillarNav = false,
}: {
  countUp?: boolean;
  pillarNav?: boolean;
}) {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => el.classList.add("hidden"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("hidden");
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    reveals.forEach((el) => obs.observe(el));
    cleanups.push(() => obs.disconnect());

    if (countUp) {
      let counted = false;
      const timers: number[] = [];
      const cObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll<HTMLElement>(".count[data-target]").forEach((el) => {
              const t = parseInt(el.getAttribute("data-target") || "0", 10);
              let s = 0;
              const step = 1800 / (t || 1);
              const i = window.setInterval(() => {
                s++;
                el.textContent = String(s);
                if (s >= t) clearInterval(i);
              }, step);
              timers.push(i);
            });
          }
        },
        { threshold: 0.5 },
      );
      const sg = document.querySelector(".stats-grid");
      if (sg) cObs.observe(sg);
      cleanups.push(() => {
        cObs.disconnect();
        timers.forEach(clearInterval);
      });
    }

    if (pillarNav) {
      const pillars = ["hardware", "professional", "digital"];
      const onScroll = () => {
        const y = window.scrollY + 160;
        pillars.forEach((id) => {
          const el = document.getElementById(id);
          const link = document.querySelector('.pnav-item[href="#' + id + '"]');
          if (el && link) {
            const t = el.offsetTop;
            const b = t + el.offsetHeight;
            if (y >= t && y < b) {
              document.querySelectorAll(".pnav-item").forEach((l) => l.classList.remove("active"));
              link.classList.add("active");
            }
          }
        });
      };
      window.addEventListener("scroll", onScroll);
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [countUp, pillarNav]);

  return null;
}
