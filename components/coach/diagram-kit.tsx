import type { CSSProperties, ReactNode } from "react";

/*
 * The drawing kit for drill pictures: a field, players, cones, goals and movement lines.
 *
 * Movement lines follow the convention coaches already know:
 *   wavy line   = dribbling with the ball
 *   solid line  = the ball travelling (a pass or a shot)
 *   dashed line = a player running without the ball
 *
 * Two looks: "pitch" (dark grass, for screens) and "paper" (pale grass, dark ink, for printing).
 * Colors come from CSS variables set on the <svg>, so these pieces work in server and client components alike.
 */

export const W = 200;
export const H = 130;
export type P = [number, number];
export type DiagramTheme = "pitch" | "paper";

const INK = "#16241b";
const NAVY = "#1f3b73";

export const THEME_VARS: Record<DiagramTheme, CSSProperties> = {
  pitch: {
    "--dg-field": "#1d5a34",
    "--dg-edge": "transparent",
    "--dg-stripe": "rgba(255,255,255,0.045)",
    "--dg-line": "rgba(255,255,255,0.62)",
    "--dg-zone": "rgba(255,255,255,0.15)",
    "--dg-move": "#ffffff",
    "--dg-pass": "#ffd166",
    "--dg-a-edge": INK,
    "--dg-b-edge": "#ffffff",
    "--dg-coach-edge": "#ffffff",
    "--dg-text": "#ffffff",
    "--dg-goal": "#ffffff",
  } as CSSProperties,
  paper: {
    "--dg-field": "#e8f1e1",
    "--dg-edge": "rgba(29,90,52,0.28)",
    "--dg-stripe": "rgba(29,90,52,0.05)",
    "--dg-line": "rgba(29,90,52,0.7)",
    "--dg-zone": "rgba(29,90,52,0.14)",
    "--dg-move": INK,
    "--dg-pass": INK,
    "--dg-a-edge": INK,
    "--dg-b-edge": NAVY,
    "--dg-coach-edge": INK,
    "--dg-text": INK,
    "--dg-goal": INK,
  } as CSSProperties,
};

const r1 = (n: number) => Math.round(n * 10) / 10;

// ───────────────────────────── Field ─────────────────────────────

/** The grass. Everything else is drawn on top of it. */
export function Pitch({ children }: { children?: ReactNode }) {
  return (
    <>
      <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="9" fill="var(--dg-field)" stroke="var(--dg-edge)" strokeWidth="1" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 30 + 2} y="1" width="15" height={H - 2} fill="var(--dg-stripe)" />
      ))}
      {children}
    </>
  );
}

/** A marked-out playing area with a cone on each corner. */
export function Box({ x = 14, y = 12, w = 172, h = 106, cones = true }: { x?: number; y?: number; w?: number; h?: number; cones?: boolean }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="1.5" fill="none" stroke="var(--dg-line)" strokeWidth="1.2" />
      {cones &&
        ([[x, y], [x + w, y], [x, y + h], [x + w, y + h]] as P[]).map((c, i) => <Cone key={i} at={c} />)}
    </>
  );
}

/** A line on the grass that isn't a boundary: a start line, a shooting line, a halfway line. */
export function Mark({ from, to, dashed = true, bold = false }: { from: P; to: P; dashed?: boolean; bold?: boolean }) {
  return <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={bold ? "var(--dg-text)" : "var(--dg-line)"} strokeWidth={bold ? 2.6 : 1.2} strokeLinecap="round" strokeDasharray={dashed && !bold ? "3 3" : undefined} />;
}

export function Ring({ at: [x, y], r, dashed = true }: { at: P; r: number; dashed?: boolean }) {
  return <circle cx={x} cy={y} r={r} fill="none" stroke="var(--dg-line)" strokeWidth="1.2" strokeDasharray={dashed ? "3 3" : undefined} />;
}

/** A shaded area: an end zone, a home base, a safe zone. */
export function Zone({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx="1.5" fill="var(--dg-zone)" />;
}

// ───────────────────────────── Equipment ─────────────────────────────

export function Cone({ at: [x, y], size = 4.6 }: { at: P; size?: number }) {
  return <path d={`M${x} ${r1(y - size)} L${r1(x + size * 0.85)} ${r1(y + size * 0.6)} H${r1(x - size * 0.85)} Z`} fill="#f26a21" stroke="#7a2e07" strokeWidth="0.6" strokeLinejoin="round" />;
}

/** A tall cone used as a target. `down` draws it knocked over. */
export function TallCone({ at: [x, y], down = false }: { at: P; down?: boolean }) {
  return (
    <g transform={down ? `rotate(78 ${x} ${y})` : undefined}>
      <path d={`M${x} ${y - 8} L${x + 5} ${y + 5} H${x - 5} Z`} fill="#f26a21" stroke="#7a2e07" strokeWidth="0.7" strokeLinejoin="round" />
      <path d={`M${x - 2.1} ${y - 2.4} h4.2 l1.1 2.9 h-6.4 Z`} fill="#fff" opacity="0.92" />
    </g>
  );
}

/** Two small cones to dribble or pass through. */
export function Gate({ at: [x, y], vertical = true, gap = 7 }: { at: P; vertical?: boolean; gap?: number }) {
  return vertical ? (
    <>
      <Cone at={[x, y - gap]} size={3.6} />
      <Cone at={[x, y + gap]} size={3.6} />
    </>
  ) : (
    <>
      <Cone at={[x - gap, y]} size={3.6} />
      <Cone at={[x + gap, y]} size={3.6} />
    </>
  );
}

/** A goal on the left or right edge of the playing area. `x` is the goal line. */
export function Goal({ x, y = 65, h = 34, side }: { x: number; y?: number; h?: number; side: "left" | "right" }) {
  const depth = 7;
  const gx = side === "left" ? x - depth : x;
  return (
    <g>
      <rect x={gx} y={y - h / 2} width={depth} height={h} fill="var(--dg-zone)" stroke="var(--dg-goal)" strokeWidth="1.5" />
      {[1, 2, 3].map((i) => (
        <line key={i} x1={gx} x2={gx + depth} y1={y - h / 2 + (h / 4) * i} y2={y - h / 2 + (h / 4) * i} stroke="var(--dg-goal)" strokeOpacity="0.4" strokeWidth="0.6" />
      ))}
    </g>
  );
}

export function Ball({ at: [x, y] }: { at: P }) {
  return (
    <g>
      <circle cx={x} cy={y} r="2.7" fill="#fff" stroke={INK} strokeWidth="0.9" />
      <circle cx={x} cy={y} r="1" fill={INK} />
    </g>
  );
}

export function Balls({ at }: { at: P[] }) {
  return (
    <>
      {at.map((p, i) => (
        <Ball key={i} at={p} />
      ))}
    </>
  );
}

// ───────────────────────────── People ─────────────────────────────

type Team = "a" | "b" | "c";
const TEAM_FILL: Record<Team, string> = { a: "#ffffff", b: NAVY, c: "#f6b04e" };
const TEAM_EDGE: Record<Team, string> = { a: "var(--dg-a-edge)", b: "var(--dg-b-edge)", c: INK };
const TEAM_TEXT: Record<Team, string> = { a: INK, b: "#ffffff", c: INK };

/**
 * One player. Team "a" (white) is your players or the attackers, "b" (navy) is the defenders or the other team,
 * "c" (amber) is a third group. `ball` puts a ball at their feet, offset from the player's center.
 */
export function Player({ at: [x, y], team = "a", label, ball }: { at: P; team?: Team; label?: string; ball?: P }) {
  return (
    <g>
      <circle cx={x} cy={y} r="5.2" fill={TEAM_FILL[team]} stroke={TEAM_EDGE[team]} strokeWidth="1.4" />
      {label && (
        <text x={x} y={y + 2.3} textAnchor="middle" fontSize="6.4" fontWeight="700" fill={TEAM_TEXT[team]}>
          {label}
        </text>
      )}
      {ball && <Ball at={[x + ball[0], y + ball[1]]} />}
    </g>
  );
}

export function Players({ at, team = "a", ball }: { at: P[]; team?: Team; ball?: P }) {
  return (
    <>
      {at.map((p, i) => (
        <Player key={i} at={p} team={team} ball={ball} />
      ))}
    </>
  );
}

/** You. */
export function Coach({ at: [x, y] }: { at: P }) {
  return (
    <g>
      <circle cx={x} cy={y} r="6.4" fill={INK} stroke="var(--dg-coach-edge)" strokeWidth="1.3" />
      <text x={x} y={y + 2.7} textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#fff">
        C
      </text>
    </g>
  );
}

// ───────────────────────────── Words ─────────────────────────────

/** A short label on the grass, like TAGGER or SAFE. */
export function Tag({ at: [x, y], children, anchor = "middle", rotate, size = 6.5 }: { at: P; children: string; anchor?: "start" | "middle" | "end"; rotate?: number; size?: number }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      fontSize={size}
      fontWeight="700"
      letterSpacing="0.05em"
      fill="var(--dg-text)"
      stroke="var(--dg-field)"
      strokeWidth="2.4"
      strokeLinejoin="round"
      style={{ paintOrder: "stroke", textTransform: "uppercase" }}
    >
      {children}
    </text>
  );
}

/** Something shouted, in a speech bubble. `tail` is where the bubble points. */
export function Shout({ at: [x, y], children, tail = "down" }: { at: P; children: string; tail?: "down" | "up" | "left" | "right" }) {
  const w = children.length * 3.5 + 9;
  const h = 11;
  const t =
    tail === "down"
      ? `M${x - 3} ${y + h / 2 - 0.4} L${x} ${y + h / 2 + 4.5} L${x + 3} ${y + h / 2 - 0.4}`
      : tail === "up"
        ? `M${x - 3} ${y - h / 2 + 0.4} L${x} ${y - h / 2 - 4.5} L${x + 3} ${y - h / 2 + 0.4}`
        : tail === "left"
          ? `M${x - w / 2 + 0.4} ${y - 3} L${x - w / 2 - 4.5} ${y} L${x - w / 2 + 0.4} ${y + 3}`
          : `M${x + w / 2 - 0.4} ${y - 3} L${x + w / 2 + 4.5} ${y} L${x + w / 2 - 0.4} ${y + 3}`;
  return (
    <g>
      <path d={t} fill="#fff" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="5.5" fill="#fff" stroke={INK} strokeWidth="0.9" />
      <path d={t} fill="#fff" />
      <text x={x} y={y + 2.3} textAnchor="middle" fontSize="6.4" fontWeight="700" fill={INK}>
        {children}
      </text>
    </g>
  );
}

/** A distance, drawn as a thin line with a tick at each end. */
export function Measure({ from, to, children }: { from: P; to: P; children: string }) {
  const horizontal = from[1] === to[1];
  const mid: P = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  const tick = (p: P) => (horizontal ? `M${p[0]} ${p[1] - 2.5} v5` : `M${p[0] - 2.5} ${p[1]} h5`);
  return (
    <g>
      <path d={`M${from[0]} ${from[1]} L${to[0]} ${to[1]} ${tick(from)} ${tick(to)}`} fill="none" stroke="var(--dg-text)" strokeWidth="0.8" opacity="0.75" />
      <Tag at={horizontal ? [mid[0], mid[1] - 2.8] : [mid[0] - 2.8, mid[1]]} rotate={horizontal ? undefined : -90}>
        {children}
      </Tag>
    </g>
  );
}

// ───────────────────────────── Movement ─────────────────────────────

function spline(pts: P[]): P[] {
  if (pts.length < 3) return pts;
  const out: P[] = [];
  const at = (i: number) => pts[Math.min(pts.length - 1, Math.max(0, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < 16; k++) {
      const t = k / 16;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** Points spaced evenly along a line, `step` apart. */
function resample(line: P[], step: number): P[] {
  const out: P[] = [line[0]];
  let carry = 0;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1];
    const [bx, by] = line[i];
    const seg = Math.hypot(bx - ax, by - ay);
    let d = step - carry;
    while (d <= seg) {
      out.push([ax + ((bx - ax) * d) / seg, ay + ((by - ay) * d) / seg]);
      d += step;
    }
    carry = (carry + seg) % step;
  }
  return out;
}

const HEAD = 5.4;

/**
 * A movement line with an arrowhead.
 * dribble = wavy (with the ball), pass = solid (the ball travels), run = dashed (no ball).
 * `pts` are waypoints the line curves through. For two points, `bend` bows the line sideways.
 */
export function Move({ pts, kind = "dribble", bend = 0, head = true }: { pts: P[]; kind?: "dribble" | "pass" | "run"; bend?: number; head?: boolean }) {
  let way = pts;
  if (pts.length === 2 && bend) {
    const [a, b] = pts;
    way = [a, [(a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend], b];
  }
  const line = resample(spline(way), 0.9);
  const end = way[way.length - 1];
  const n = line.length;
  const back = line[Math.max(0, n - 6)];
  const len = Math.hypot(end[0] - back[0], end[1] - back[1]) || 1;
  const ux = (end[0] - back[0]) / len;
  const uy = (end[1] - back[1]) / len;
  // The shaft stops at the base of the arrowhead.
  const cut = head ? Math.max(2, n - Math.round((HEAD * 0.75) / 0.9)) : n;
  const shaft = line.slice(0, cut);
  const total = shaft.length;
  const pts2 =
    kind === "dribble"
      ? shaft.map(([x, y], i) => {
          const a = shaft[Math.max(0, i - 1)];
          const b = shaft[Math.min(total - 1, i + 1)];
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const nx = -(b[1] - a[1]) / l;
          const ny = (b[0] - a[0]) / l;
          // Fade the wave in and out so the line leaves the player and meets the arrowhead straight.
          const fade = Math.min(1, i / 4, (total - 1 - i) / 7);
          const off = Math.sin((i * 0.9 * 2 * Math.PI) / 7.6) * 1.9 * Math.max(0, fade);
          return [x + nx * off, y + ny * off] as P;
        })
      : shaft;
  const d = pts2.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("");
  const color = kind === "pass" ? "var(--dg-pass)" : "var(--dg-move)";
  const bx = end[0] - ux * HEAD;
  const by = end[1] - uy * HEAD;
  const hw = HEAD * 0.46;
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={kind === "pass" ? 1.6 : 1.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={kind === "run" ? "3.4 2.8" : undefined} />
      {head && <path d={`M${r1(end[0])} ${r1(end[1])} L${r1(bx - uy * hw)} ${r1(by + ux * hw)} L${r1(bx + uy * hw)} ${r1(by - ux * hw)} Z`} fill={color} />}
    </g>
  );
}

/** A small two-way arrow: the ball rocking side to side. */
export function Sway({ at: [x, y], w = 13 }: { at: P; w?: number }) {
  const a = x - w / 2;
  const b = x + w / 2;
  return <path d={`M${a + 2.6} ${y - 2.2} L${a} ${y} L${a + 2.6} ${y + 2.2} M${a} ${y} H${b} M${b - 2.6} ${y - 2.2} L${b} ${y} L${b - 2.6} ${y + 2.2}`} fill="none" stroke="var(--dg-move)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />;
}
