import type { CSSProperties, ReactNode } from "react";
import type { VendorTheme } from "@/lib/technology";
import { deriveArt } from "@/lib/content/theme";

/**
 * Exposes a vendor's colour tokens as CSS variables for everything inside it.
 * display: contents, so it adds no box. Without a theme the page falls back to the
 * OVEEQ defaults defined in styles/pages/technology-shared.css.
 */
export function themeStyle(theme: VendorTheme): CSSProperties {
  const art = theme.art ?? deriveArt(theme.accent);
  return {
    "--vendor-accent": theme.accent,
    "--vendor-accent-light": theme.accentLight,
    "--vendor-deep": theme.accentDeep,
    "--vendor-btn-from": theme.btnFrom,
    "--vendor-btn-to": theme.btnTo,
    "--vendor-on-accent": theme.onAccent,
    ...(theme.glowStrength ? { "--vendor-glow-strength": `${theme.glowStrength}%` } : {}),
    "--vendor-tint": theme.tint,
    "--vendor-glow": theme.glow,
    "--vendor-ink": theme.ink,
    "--vendor-ink-dark": theme.inkOnDark,
    "--art-main": art.main,
    "--art-main-hi": art.mainHi,
    "--art-deep": art.deep,
    "--art-soft": art.soft,
    "--art-tint": art.tint,
    "--art-accent": art.accent,
    "--art-main-dark": art.mainDark,
    "--art-deep-dark": art.deepDark,
    "--art-accent-dark": art.accentDark,
  } as CSSProperties;
}

export default function VendorThemeProvider({
  theme,
  className,
  children,
}: {
  theme?: VendorTheme;
  /** Extra class for category-specific CSS (e.g. "tx-cy" for Cybersecurity) */
  className?: string;
  children: ReactNode;
}) {
  const cls = ["tx-theme", theme && "tx-vendor-themed", className].filter(Boolean).join(" ");
  return (
    <div className={cls} style={theme ? themeStyle(theme) : undefined}>
      {children}
    </div>
  );
}
