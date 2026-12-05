import type { ThemeInput, VendorTheme } from "./types";

const hex = (h: string) => {
  const s = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const toHex = (c: number[]) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a: string, b: string, t: number) => {
  const x = hex(a);
  const y = hex(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
};
const lum = (h: string) => {
  const [r, g, b] = hex(h).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(a: string, b: string): number {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Moves `c` toward `target` until it reaches `min` contrast against `bg` (or gives up at the target). */
function reach(c: string, target: string, bg: string, min: number) {
  for (let t = 0; t <= 1.0001; t += 0.05) {
    const v = mix(c, target, t);
    if (contrast(v, bg) >= min) return v;
  }
  return target;
}

/**
 * Fills in every theme variable the CSS needs from the four hex colours an editor provides.
 * Any value set in `input` wins, so hand-tuned themes (Dell, Cisco) stay exactly as they are.
 */
export function deriveTheme(input: ThemeInput): VendorTheme {
  const { accent, accentLight, deep, glow } = input;
  const tint = input.tint ?? mix(accent, "#ffffff", 0.93);
  const onAccent = input.onAccent ?? (contrast("#04060f", accent) >= contrast("#ffffff", accent) ? "#04060f" : "#ffffff");
  return {
    accent,
    accentLight,
    accentDeep: deep,
    glow,
    tint,
    ink: input.ink ?? reach(accent, "#04060f", tint, 4.5),
    inkOnDark: input.inkOnDark ?? reach(accent, "#ffffff", deep, 4.5),
    btnFrom: input.btnFrom ?? accent,
    btnTo: input.btnTo ?? accentLight,
    onAccent,
    ...(input.glowStrength ? { glowStrength: input.glowStrength } : {}),
  };
}
