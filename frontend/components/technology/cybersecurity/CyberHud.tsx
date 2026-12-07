import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/content/dictionary";

/**
 * HUD frame around the vendor logo in the hero media box (vendor pages): a chamfered frame with corner brackets,
 * two small mono captions and a very slow ring (still on phones and under reduced motion, see the stylesheet).
 * Decorative only: it adds no text that matters, so the captions are hidden from assistive technology.
 */
export default function CyberHud({ children, dict }: { children: ReactNode; dict: Dictionary }) {
  return (
    <div className="cv-hud">
      <span className="cv-hud-frame cv-panel" aria-hidden="true" />
      <span className="cv-hud-ring" aria-hidden="true" />
      <span className="cv-hud-cap cv-hud-cap-tl" aria-hidden="true">{dict.cyber.hud.status}</span>
      <span className="cv-hud-cap cv-hud-cap-br" aria-hidden="true">
        <i className="cv-led" />
        {dict.cyber.status.active}
      </span>
      {children}
    </div>
  );
}
