import { useId } from "react";
import { ICONS, type IconKey } from "@/components/technology/shared/icons";
import { HERO_SCENES } from "./art/HeroScenes";
import { SERVICE_ICONS } from "./art/ServiceIcons";

/**
 * Illustrations for the Services pages, referenced by string key from content/services/*.ts (same idea as VendorArt).
 * Hero keys: one large filled scene per pillar. Service keys: one small filled illustration per service.
 * All use the page's --art-* variables (see components/services/art), so each pillar's accent colours them.
 */
export type ServiceArtKey =
  | "rack-elevation"
  | "compass-roadmap"
  | "node-network"
  | "scene-servers-storage"
  | "scene-networking"
  | "scene-security"
  | "scene-communication"
  | "scene-workstations"
  | "scene-power"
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
  "rack-elevation", "compass-roadmap", "node-network", "scene-servers-storage", "scene-networking", "scene-security", "scene-communication", "scene-workstations", "scene-power",
  "servers-storage", "networking", "security-appliances", "communication", "workstations", "power-dc",
  "it-deployment", "cyber-consulting", "cloud-migration", "managed-it", "disaster-recovery", "security-ops",
  "cloud-services", "cyber-software", "collaboration", "data-analytics", "system-integration",
];

/** Decorative illustration for a key. Always aria-hidden: the page text carries the meaning. `dark` uses the lightened palette for dark bands. */
export default function ServiceArt({ name, className, dark = false }: { name: ServiceArtKey; className?: string; dark?: boolean }) {
  const id = useId().replace(/:/g, "");
  const Scene = HERO_SCENES[name];
  const Icon = SERVICE_ICONS[name];
  return (
    <span className={["sv-art", `sv-art-${name}`, className].filter(Boolean).join(" ")} aria-hidden="true" data-tone={dark ? "dark" : undefined}>
      {Scene ? (
        <svg viewBox="0 0 400 340" focusable="false"><Scene id={id} /></svg>
      ) : Icon ? (
        <svg viewBox="0 0 160 130" focusable="false"><Icon id={id} /></svg>
      ) : (
        ICONS[name as IconKey]
      )}
    </span>
  );
}
