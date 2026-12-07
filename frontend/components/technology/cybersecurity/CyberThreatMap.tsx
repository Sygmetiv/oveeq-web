"use client";

import { useId, useState } from "react";
import CyberSectionHead from "./CyberSectionHead";
import type { Vendor } from "@/lib/content/types";

/**
 * Section 4: threat to control (`vendor.threatMap`). One DOM for every screen size: each threat is a disclosure
 * button with its panel; one is open at a time and the first is open on first paint, so it works before JavaScript.
 * Wide containers lay the buttons out as a row of chamfered tabs with the open panel under them (tabs look);
 * narrow containers stack them as an accordion. The layout switch is CSS only (container query).
 */
export default function CyberThreatMap({
  index,
  threatMap,
  labels,
}: {
  index: number;
  threatMap: NonNullable<Vendor["threatMap"]>;
  labels: { listAria: string; threat: string; control: string };
}) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <section className="cv-sec cv-threats" id="cv-threats" data-nav="dark">
      <CyberSectionHead index={index} eyebrow={threatMap.eyebrow} title={threatMap.headline} accent={threatMap.highlight} lead={threatMap.paragraph} />
      <div className="cv-threat-wrap">
        <ul className="cv-threat-list" aria-label={labels.listAria}>
          {threatMap.items.map((it, i) => {
            const active = i === open;
            const btn = `${uid}-b${i}`;
            const panel = `${uid}-p${i}`;
            return (
              <li className="cv-threat-item" data-active={active} key={it.threat}>
                <button type="button" id={btn} className="cv-threat-btn" aria-expanded={active} aria-controls={panel} onClick={() => setOpen(i)}>
                  <span className="cv-threat-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cv-threat-name">{it.threat}</span>
                  <span className="cv-chev" aria-hidden="true" />
                </button>
                <div id={panel} role="region" aria-labelledby={btn} className="cv-threat-panel cv-panel" hidden={!active}>
                  <div className="cv-threat-flow">
                    <span className="cv-flow-chip">
                      <span className="cv-flow-kicker">{labels.threat}</span>
                      {it.threat}
                    </span>
                    <span className="cv-flow-arrow" aria-hidden="true" />
                    <span className="cv-flow-chip cv-flow-control">
                      <span className="cv-flow-kicker">{labels.control}</span>
                      {it.control}
                    </span>
                  </div>
                  <p className="cv-threat-text">{it.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
