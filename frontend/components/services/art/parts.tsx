import type { ReactNode } from "react";

/**
 * Shared pieces of the Services illustrations. Same recipe as the Technology vendor art (VendorArt / StepIllustrations):
 * filled rounded shapes, a soft halo, a ground shadow, colours from the page's --art-* variables (each has a fallback).
 * --art-main / -main-hi / -deep / -soft / -tint come from the pillar's accent; --art-accent is the second hue.
 */
export const MAIN = { fill: "var(--art-main, #2f7bff)" };
export const DOT = { fill: "var(--art-accent, #22b8e6)" };
export const DEEP = "var(--art-deep, #0a3ec2)";

export function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--art-main-hi, #4d92ff)" />
        <stop offset="1" stopColor="var(--art-deep, #0a3ec2)" />
      </linearGradient>
      <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="var(--art-soft, #dbe9ff)" />
      </linearGradient>
      <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--art-accent, #22b8e6)" />
        <stop offset="1" stopColor="var(--art-accent-deep, var(--art-accent, #0e8fb8))" />
      </linearGradient>
    </defs>
  );
}

/** soft round halo behind a small icon */
export const Halo = ({ cx = 80, cy = 60, r = 50 }: { cx?: number; cy?: number; r?: number }) => <circle cx={cx} cy={cy} r={r} style={MAIN} opacity="0.13" />;
/** ground shadow ellipse */
export const Ground = ({ cx = 80, cy = 112, rx = 46 }: { cx?: number; cy?: number; rx?: number }) => <ellipse cx={cx} cy={cy} rx={rx} ry="5" fill="#04060f" opacity="0.1" />;
/** a glossy highlight strip on top of a filled shape */
export const Shine = ({ x, y, w, r = 6 }: { x: number; y: number; w: number; r?: number }) => <rect x={x} y={y} width={w} height={r * 1.6} rx={r * 0.8} fill="#fff" opacity="0.22" />;

export function Icon({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <Defs id={id} />
      {children}
    </>
  );
}
