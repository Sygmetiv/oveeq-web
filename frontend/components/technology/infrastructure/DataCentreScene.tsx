import Image from "next/image";

/**
 * Hero illustration for the Infrastructure category page: a data-centre aisle in one-point
 * perspective with two rows of server racks, blinking LEDs, a floor grid, ceiling light strips,
 * soft light beams, animated connection paths and floating particles.
 *
 * CSS + SVG only, generated from geometry below (nothing hand-drawn), decorative (aria-hidden),
 * fixed aspect ratio so it never shifts the layout. Colours are the OVEEQ blues.
 * Optional `photo` slot: if a real photo is supplied it is placed behind the scene.
 */

const W = 800;
const H = 640;
const VP = { x: 400, y: 215 }; // vanishing point = eye level
const AISLE = 190; // lateral distance from the aisle centre to the rack faces
const RACK_W = 140; // rack width, away from the aisle
const TOP = 10; // rack top (just below eye level, so a thin top face shows)
const FLOOR = 330; // floor level below eye level
const k = (d: number) => 1 / (1 + 0.5 * d); // perspective scale at depth d
const f = (v: number) => v.toFixed(1);
const pt = (side: -1 | 1, X: number, Y: number, kk: number) => `${f(VP.x + side * X * kk)},${f(VP.y + Y * kk)}`;
const poly = (...pts: string[]) => pts.join(" ");

const RACKS = Array.from({ length: 7 }, (_, i) => ({ d0: i * 1.15, d1: i * 1.15 + 0.8, i }));
const ROWS = Array.from({ length: 7 }, (_, j) => TOP + 30 + j * 40);
const LED_COLORS = ["#5fff7e", "#80b3ff", "#3385ff"];

function Rack({ side, d0, d1, i }: { side: -1 | 1; d0: number; d1: number; i: number }) {
  const k0 = k(d0);
  const k1 = k(d1);
  const faceSide = poly(pt(side, AISLE, TOP, k0), pt(side, AISLE, TOP, k1), pt(side, AISLE, FLOOR, k1), pt(side, AISLE, FLOOR, k0));
  const faceFront = poly(pt(side, AISLE + RACK_W, TOP, k0), pt(side, AISLE, TOP, k0), pt(side, AISLE, FLOOR, k0), pt(side, AISLE + RACK_W, FLOOR, k0));
  const faceTop = poly(pt(side, AISLE + RACK_W, TOP, k0), pt(side, AISLE, TOP, k0), pt(side, AISLE, TOP, k1), pt(side, AISLE + RACK_W, TOP, k1));
  const lerp = (t: number) => d0 + (d1 - d0) * t;
  return (
    <g className={i >= 4 ? "tx-far" : undefined}>
      <polygon points={faceFront} fill="url(#txRackFront)" stroke="rgba(51,133,255,0.3)" strokeWidth={0.8} />
      {/* front face detail: grille lines and a lit edge on the aisle side */}
      {[0.14, 0.3, 0.46, 0.62, 0.78].map((t) => {
        const Y = TOP + (FLOOR - TOP) * t;
        return <line key={t} x1={VP.x + side * (AISLE + RACK_W) * k0} y1={VP.y + Y * k0} x2={VP.x + side * AISLE * k0} y2={VP.y + Y * k0} stroke="rgba(51,133,255,0.22)" strokeWidth={Math.max(0.5, 1.2 * k0)} />;
      })}
      <line x1={VP.x + side * AISLE * k0} y1={VP.y + TOP * k0} x2={VP.x + side * AISLE * k0} y2={VP.y + FLOOR * k0} stroke="rgba(128,179,255,0.7)" strokeWidth={Math.max(0.8, 2 * k0)} />
      <polygon points={faceTop} fill="rgba(128,179,255,0.35)" />
      <polygon points={faceSide} fill="url(#txRackSide)" stroke="rgba(51,133,255,0.45)" strokeWidth={0.8} />
      {ROWS.map((Y, j) => {
        const ka = k(lerp(0.08));
        const kb = k(lerp(0.74));
        const h = 15;
        const slot = poly(pt(side, AISLE, Y, ka), pt(side, AISLE, Y, kb), pt(side, AISLE, Y + h, kb), pt(side, AISLE, Y + h, ka));
        const phase = (i * 7 + j * 3) % 11;
        return (
          <g key={j}>
            <polygon points={slot} fill="rgba(51,133,255,0.16)" stroke="rgba(128,179,255,0.25)" strokeWidth={0.5} />
            {[0.2, 0.34, 0.5].map((t, m) => {
              const kk = k(lerp(t));
              return (
                <circle
                  key={m}
                  className="tx-led"
                  cx={VP.x + side * AISLE * kk}
                  cy={VP.y + (Y + h / 2) * kk}
                  r={Math.max(1.1, 3.4 * kk)}
                  fill={LED_COLORS[(i + j + m) % 3]}
                  style={{ animationDelay: `${(phase + m * 3) * 0.31}s` }}
                />
              );
            })}
          </g>
        );
      })}
      <polyline points={`${pt(side, AISLE, TOP, k0)} ${pt(side, AISLE, TOP, k1)}`} stroke="url(#txRim)" strokeWidth={Math.max(1, 2.4 * k0)} fill="none" />
    </g>
  );
}

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  x: 90 + ((i * 197) % 620),
  y: 60 + ((i * 131) % 460),
  r: 1 + (i % 3) * 0.7,
  delay: (i % 7) * 0.9,
  dur: 7 + (i % 5) * 1.6,
}));

export default function DataCentreScene({ photo }: { photo?: { src: string; alt: string } }) {
  const floorLines = [-700, -500, -350, -220, -120, -40, 40, 120, 220, 350, 500, 700];
  const crossDepths = Array.from({ length: 12 }, (_, i) => i * 0.75 - 0.4);
  const beams = [0.9, 2.4, 4.2];
  return (
    <div className="tx-scene" aria-hidden="true">
      {photo && <Image className="tx-scene-photo" src={photo.src} alt="" fill sizes="(max-width: 1100px) 90vw, 640px" style={{ objectFit: "cover" }} />}
      <svg className="tx-scene-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id="txRackSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c1a4a" />
            <stop offset="1" stopColor="#050a22" />
          </linearGradient>
          <linearGradient id="txRackFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#07102e" />
            <stop offset="1" stopColor="#03050f" />
          </linearGradient>
          <linearGradient id="txRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0066ff" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <radialGradient id="txAisle" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#3385ff" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#0066ff" stopOpacity="0.2" />
            <stop offset="1" stopColor="#0066ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="txBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe1ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3385ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="txFloorFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.9" />
          </linearGradient>
          <mask id="txFloorMask">
            <rect x="0" y={VP.y} width={W} height={H - VP.y} fill="url(#txFloorFade)" />
          </mask>
          <filter id="txGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* glow where the aisle meets the horizon */}
        <ellipse cx={VP.x} cy={VP.y + 70} rx={260} ry={170} fill="url(#txAisle)" />

        {/* floor grid, fading into the distance */}
        <g mask="url(#txFloorMask)" stroke="rgba(51,133,255,0.34)" strokeWidth={0.8} fill="none">
          {floorLines.map((X) => (
            <line key={X} x1={VP.x + X * 0.1} y1={VP.y + FLOOR * 0.1} x2={VP.x + X * 1.5} y2={VP.y + FLOOR * 1.5} />
          ))}
          {crossDepths.map((d) => {
            const kk = k(d);
            return <line key={d} x1={VP.x - 900 * kk} y1={VP.y + FLOOR * kk} x2={VP.x + 900 * kk} y2={VP.y + FLOOR * kk} />;
          })}
        </g>

        {/* ceiling light strips */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <line
              x1={VP.x + s * 95 * 0.14}
              y1={VP.y - 300 * 0.14}
              x2={VP.x + s * 95 * 1.1}
              y2={VP.y - 300 * 1.1}
              stroke="#80b3ff"
              strokeWidth={5}
              opacity={0.7}
              filter="url(#txGlow)"
            />
            <line x1={VP.x + s * 95 * 0.14} y1={VP.y - 300 * 0.14} x2={VP.x + s * 95 * 1.1} y2={VP.y - 300 * 1.1} stroke="#fff" strokeWidth={1.6} opacity={0.95} />
          </g>
        ))}

        {/* light beams from the ceiling to the floor */}
        {beams.flatMap((d) => {
          const kk = k(d);
          return [-1, 1].map((s) => {
            const x = VP.x + s * 95 * kk;
            return (
              <polygon
                key={`${d}-${s}`}
                className="tx-beam"
                points={`${f(x - 5 * kk)},${f(VP.y - 300 * kk)} ${f(x + 5 * kk)},${f(VP.y - 300 * kk)} ${f(x + 70 * kk)},${f(VP.y + FLOOR * kk)} ${f(x - 70 * kk)},${f(VP.y + FLOOR * kk)}`}
                fill="url(#txBeam)"
                style={{ animationDelay: `${d * 0.6}s` }}
              />
            );
          });
        })}

        {/* racks, far to near (painter's order) */}
        {[...RACKS].reverse().map((r) => (
          <g key={r.i}>
            <Rack side={-1} {...r} />
            <Rack side={1} {...r} />
          </g>
        ))}

        {/* connection paths across the floor */}
        <g fill="none" strokeLinecap="round">
          <path className="tx-path" d="M96 560 C 260 470, 470 600, 704 500" stroke="#80b3ff" strokeWidth={2} />
          <path className="tx-path tx-path-2" d="M140 600 C 330 540, 520 620, 660 560" stroke="#3385ff" strokeWidth={1.6} />
        </g>
        {[
          [96, 560],
          [704, 500],
        ].map(([cx, cy]) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r={11} fill="#3385ff" opacity={0.35} filter="url(#txGlow)" />
            <circle cx={cx} cy={cy} r={4.5} fill="#fff" />
          </g>
        ))}

        {/* particles */}
        {PARTICLES.map((p, i) => (
          <circle
            key={i}
            className="tx-particle"
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="#cfe1ff"
            style={{ animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
