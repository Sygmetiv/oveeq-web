import type { CSSProperties } from "react";
import { themeStyle } from "@/components/technology/shared/VendorThemeProvider";
import { deriveTheme } from "@/lib/content/theme";
import type { ServicePillar } from "@/lib/content/types";

/** CSS variables for a pillar: the vendor theme variables the shared hero uses, plus the template colours (--sv-*). */
export function pillarStyle(p: Pick<ServicePillar, "theme" | "colors">): CSSProperties {
  const t = deriveTheme(p.theme);
  return {
    ...themeStyle(t),
    "--sv-surface": p.colors.surface,
    "--sv-surface-alt": p.colors.surfaceAlt,
    "--sv-line": p.colors.line,
    "--sv-decor": p.colors.decor,
    "--sv-decor-text": p.colors.decorText,
    "--sv-accent": t.accent,
    "--sv-accent-light": t.accentLight,
    "--sv-deep": t.accentDeep,
    "--sv-ink": t.ink,
    "--sv-on-accent": t.onAccent,
  } as CSSProperties;
}
