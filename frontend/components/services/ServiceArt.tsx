import type { ReactElement } from "react";
import { ICONS, type IconKey } from "@/components/technology/shared/icons";
import { PRO_HERO, PRO_SERVICE } from "@/components/services/professional/ProArt";
import { DG_HERO, DG_SERVICE } from "@/components/services/digital/DgArt";
import BayFace, { FACE_H, FACE_W, HW_SLUGS } from "@/components/services/hardware/RackFaces";

/**
 * Original illustrations for the Services pages, referenced by string key from content/services/*.ts (same idea as VendorArt).
 * Hero keys: one large drawing per pillar. Service keys: one small drawing per service (same names as the service icon keys).
 * Hardware (Phase 2): the rack elevation and the six faceplate drawings (components/services/hardware/RackFaces.tsx).
 * Professional (Phase 3): the compass and roadmap and the six service drawings (components/services/professional/ProArt.tsx).
 * Digital (Phase 4): the node network and the five service drawings (components/services/digital/DgArt.tsx).
 */
export type ServiceArtKey =
  | "rack-elevation"
  | "compass-roadmap"
  | "node-network"
  | "servers-storage"
  | "networking"
  | "security-appliances"
  | "communication"
  | "workstations"
  | "power-dc"
  | "it-deployment"
  | "cyber-consulting"
  | "cloud-migration"
  | "managed-it"
  | "disaster-recovery"
  | "security-ops"
  | "cloud-services"
  | "cyber-software"
  | "collaboration"
  | "data-analytics"
  | "system-integration";

export const SERVICE_ART_KEYS: ServiceArtKey[] = [
  "rack-elevation", "compass-roadmap", "node-network",
  "servers-storage", "networking", "security-appliances", "communication", "workstations", "power-dc",
  "it-deployment", "cyber-consulting", "cloud-migration", "managed-it", "disaster-recovery", "security-ops",
  "cloud-services", "cyber-software", "collaboration", "data-analytics", "system-integration",
];


const HERO: Partial<Record<ServiceArtKey, ReactElement>> = {
  "rack-elevation": (
    <svg viewBox="0 0 300 300" role="img" aria-hidden="true">
      <rect x="64" y="12" width="172" height="276" rx="3" className="hw-f-line" strokeWidth="2.4" />
      <rect x="72" y="20" width="156" height="260" rx="1" className="hw-f-line hw-f-paper" opacity="0.9" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${150 - (FACE_W * 0.6) / 2} ${22 + i * 43 + (43 - FACE_H * 0.6) / 2}) scale(0.6)`}>
          <BayFace slug={HW_SLUGS[i]} />
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M250 ${22 + i * 43}h10M250 ${22 + i * 43}v0`} className="hw-f-acc" />
      ))}
      <path d="M255 22v258" className="hw-f-acc" />
      <path d="M36 22h14M36 280h14M43 22v258" className="hw-f-line" opacity="0.6" />
    </svg>
  ),
};

/** Decorative drawing for a key. Always aria-hidden: the page text carries the meaning. */
/** Hardware service drawing: the faceplate on a drawing sheet, with dimension lines and crosshairs. */
function HardwareArt({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 240 240" role="img" aria-hidden="true">
      <g transform={`translate(12 ${(240 - FACE_H) / 2})`}>
        <BayFace slug={slug} />
      </g>
      <path d="M12 70h216M12 64v12M228 64v12" className="hw-f-acc" />
      <path d="M12 178h216M12 172v12M228 172v12" className="hw-f-acc" />
      <path d="M12 20v12M6 26h12M228 20v12M222 26h12M12 208v12M6 214h12M228 208v12M222 214h12" className="hw-f-line" opacity="0.5" />
    </svg>
  );
}

export default function ServiceArt({ name, className }: { name: ServiceArtKey; className?: string }) {
  const pro = PRO_SERVICE[name] ? (
    <svg viewBox="0 0 240 240" role="img" aria-hidden="true">{PRO_SERVICE[name]}</svg>
  ) : undefined;
  const dg = DG_SERVICE[name] ? (
    <svg viewBox="0 0 240 240" role="img" aria-hidden="true">{DG_SERVICE[name]}</svg>
  ) : undefined;
  const hero = HERO[name] ?? PRO_HERO[name] ?? DG_HERO[name] ?? pro ?? dg ?? (HW_SLUGS.includes(name) ? <HardwareArt slug={name} /> : undefined);
  return (
    <span className={["sv-art", `sv-art-${name}`, className].filter(Boolean).join(" ")} aria-hidden="true">
      {hero ?? ICONS[name as IconKey]}
    </span>
  );
}
