import Link from "next/link";
import { getDictionary } from "@/lib/content/dictionary";
import { servicePath } from "@/lib/content/links";
import type { Service } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import BayFace, { FACE_W } from "./RackFaces";

type Bay = { serviceSlug: string; bay: string };

/**
 * "Rack elevation index": an SVG 42U rack whose six bays are real links (focusable), next to the six services as spec rows.
 * Hovering or focusing a bay highlights its row and the other way round, with CSS only (:has), so it works without JavaScript.
 * Below 1000 px the rack becomes a compact strip of six links and the rows stack. Text comes from the pillar data and the dictionary.
 */
export default function HwRack({ locale, bays, services }: { locale: Locale; bays: Bay[]; services: Service[] }) {
  const t = getDictionary(locale).services.hw;
  const items = bays.flatMap((b, i) => {
    const s = services.find((x) => x.slug === b.serviceSlug);
    return s ? [{ i: i + 1, bay: b.bay, s, code: s.blocks?.kind === "hardware" ? s.blocks.code : `HW-0${i + 1}` }] : [];
  });
  const PITCH = 94;
  const TOP = 16;
  return (
    <div className="hw-index">
      <svg className="hw-rack" viewBox="0 0 380 600" role="group" aria-label={t.rackAria}>
        <rect x="70" y="8" width="240" height="584" rx="3" className="hw-f-line hw-rack-frame" />
        <rect x="76" y="14" width="228" height="572" rx="1" className="hw-f-line hw-f-paper" opacity="0.6" />
        {items.map(({ i, bay, s, code }) => {
          const y = TOP + (i - 1) * PITCH;
          return (
            <Link key={s.slug} href={`/${locale}${servicePath(s)}`} className="hw-bay" data-i={i} aria-label={`${code} ${s.name}, ${bay}`}>
              <rect className="hw-bay-box" x="82" y={y} width={FACE_W} height="88" rx="2" />
              <g transform={`translate(82 ${y + 7})`}>
                <BayFace slug={s.slug} />
              </g>
              <text className="hw-bay-label" x="62" y={y + 49} textAnchor="end">{bay}</text>
            </Link>
          );
        })}
        <path d="M330 16v564" className="hw-f-acc" />
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <path key={k} d={`M324 ${TOP + k * PITCH - (k === 6 ? 6 : 0)}h12`} className="hw-f-acc" />
        ))}
      </svg>

      <ol className="hw-strip" aria-label={t.stripAria}>
        {items.map(({ i, bay, s, code }) => (
          <li key={s.slug}>
            <Link href={`/${locale}${servicePath(s)}`} className="hw-strip-cell" data-i={i}>
              <span className="hw-strip-code">{code}</span>
              <span className="hw-strip-bay">{bay}</span>
            </Link>
          </li>
        ))}
      </ol>

      <ol className="hw-rows" aria-label={t.indexAria}>
        {items.map(({ i, s, code }) => (
          <li key={s.slug}>
            <Link href={`/${locale}${servicePath(s)}`} className="hw-row" data-i={i}>
              <span className="hw-row-code">{code}</span>
              <span className="hw-row-main">
                <span className="hw-row-name">{s.name}</span>
                <span className="hw-row-text">{s.summary}</span>
              </span>
              <span className="hw-row-go">
                {t.viewSpec}
                <span aria-hidden="true"> →</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
