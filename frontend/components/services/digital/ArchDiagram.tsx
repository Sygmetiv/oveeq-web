import { format, getDictionary } from "@/lib/content/dictionary";
import type { DigitalServiceBlocks } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * Architecture diagram drawn from data: inputs (left), the platform (centre), outputs (right).
 * Two SVGs share the data: a wide one (3 columns) and a stacked one for phones. CSS shows one of them, so text is never scaled below 14 px.
 * The diagram is decorative for assistive technology; the figcaption lists the same information as text.
 */
type Arch = DigitalServiceBlocks["architecture"];

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if (cur && (cur + " " + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

const nodeH = (lines: number, lh: number) => lines * lh + 28;

function Node({ x, y, w, lines, kind, lh, fill }: { x: number; y: number; w: number; lines: string[]; kind: "in" | "out" | "core"; lh: number; fill?: string }) {
  const h = nodeH(lines.length, lh);
  return (
    <g className={`dg-arch-node dg-arch-${kind}`}>
      <rect x={x} y={y} width={w} height={h} rx={kind === "core" ? 28 : 18} fill={kind === "core" ? fill : undefined} />
      <text x={x + w / 2} y={y + 14 + lh * 0.75} textAnchor="middle">
        {lines.map((l, i) => <tspan key={i} x={x + w / 2} dy={i === 0 ? 0 : lh}>{l}</tspan>)}
      </text>
    </g>
  );
}

function Wide({ a }: { a: Arch }) {
  const W = 960, colW = 260, midW = 240, gap = 12, lh = 22;
  const ins = a.inputs.map((t) => wrap(t, 22));
  const outs = a.outputs.map((t) => wrap(t, 22));
  const core = wrap(a.platform, 18);
  const col = (all: string[][]) => {
    const hs = all.map((l) => nodeH(l.length, lh));
    return { hs, total: hs.reduce((s, h) => s + h, 0) + gap * (all.length - 1) };
  };
  const ci = col(ins), co = col(outs);
  const H = Math.max(ci.total, co.total, nodeH(core.length, lh) + 60);
  const place = (c: ReturnType<typeof col>) => {
    let y = (H - c.total) / 2;
    return c.hs.map((h) => { const r = { y, h }; y += h + gap; return r; });
  };
  const pi = place(ci), po = place(co);
  const cx = (W - midW) / 2, cy = (H - nodeH(core.length, lh)) / 2, cmid = cy + nodeH(core.length, lh) / 2;
  return (
    <svg className="dg-arch-svg dg-arch-wide" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      <defs><linearGradient id="dg-core-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0066ff" stopOpacity="0.55" /><stop offset="1" stopColor="#8c35d6" stopOpacity="0.65" /></linearGradient></defs>
      {pi.map((p, i) => <path key={`a${i}`} className="dg-arch-line" d={`M${colW} ${p.y + p.h / 2}C${colW + 50} ${p.y + p.h / 2} ${cx - 50} ${cmid} ${cx} ${cmid}`} />)}
      {po.map((p, i) => <path key={`b${i}`} className="dg-arch-line" d={`M${cx + midW} ${cmid}C${cx + midW + 50} ${cmid} ${W - colW - 50} ${p.y + p.h / 2} ${W - colW} ${p.y + p.h / 2}`} />)}
      {ins.map((l, i) => <Node key={`i${i}`} x={0} y={pi[i].y} w={colW} lines={l} kind="in" lh={lh} />)}
      <Node x={cx} y={cy} w={midW} lines={core} kind="core" lh={lh} fill="url(#dg-core-w)" />
      {outs.map((l, i) => <Node key={`o${i}`} x={W - colW} y={po[i].y} w={colW} lines={l} kind="out" lh={lh} />)}
    </svg>
  );
}

function Stack({ a }: { a: Arch }) {
  const W = 260, gap = 10, link = 40, lh = 20;
  const ins = a.inputs.map((t) => wrap(t, 26));
  const outs = a.outputs.map((t) => wrap(t, 26));
  const core = wrap(a.platform, 22);
  let y = 0;
  const nodes: { y: number; lines: string[]; kind: "in" | "out" | "core" }[] = [];
  ins.forEach((l) => { nodes.push({ y, lines: l, kind: "in" }); y += nodeH(l.length, lh) + gap; });
  const inEnd = y - gap;
  y = inEnd + link;
  const coreY = y;
  nodes.push({ y, lines: core, kind: "core" });
  y += nodeH(core.length, lh);
  const coreEnd = y;
  y += link;
  const outStart = y;
  outs.forEach((l) => { nodes.push({ y, lines: l, kind: "out" }); y += nodeH(l.length, lh) + gap; });
  const H = y - gap;
  return (
    <svg className="dg-arch-svg dg-arch-stack" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dg-core-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0066ff" stopOpacity="0.55" /><stop offset="1" stopColor="#8c35d6" stopOpacity="0.65" /></linearGradient>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1l8 4-8 4z" className="dg-arch-head" /></marker>
      </defs>
      <path className="dg-arch-line" d={`M${W / 2} ${inEnd}V${coreY - 2}`} markerEnd="url(#dg-arrow)" />
      <path className="dg-arch-line" d={`M${W / 2} ${coreEnd}V${outStart - 2}`} markerEnd="url(#dg-arrow)" />
      {nodes.map((n, i) => <Node key={i} x={0} y={n.y} w={W} lines={n.lines} kind={n.kind} lh={lh} fill="url(#dg-core-s)" />)}
    </svg>
  );
}

export default function ArchDiagram({ locale, arch }: { locale: Locale; arch: Arch }) {
  const t = getDictionary(locale).services.dg;
  return (
    <figure className="dg-arch" aria-label={t.archAria}>
      <div className="dg-arch-cols" aria-hidden="true">
        <span>{t.inputs}</span><span>{t.platform}</span><span>{t.outputs}</span>
      </div>
      <Wide a={arch} />
      <Stack a={arch} />
      <figcaption className="sv-sr">{format(t.archSummary, { inputs: arch.inputs.join(", "), platform: arch.platform, outputs: arch.outputs.join(", ") })}</figcaption>
    </figure>
  );
}
