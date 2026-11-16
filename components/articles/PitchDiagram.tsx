/*
 * Top-down picture of a youth soccer field, drawn to US Soccer's recommended markings.
 * Your team (white) attacks up the page; the goalkeeper (orange) stands at the bottom.
 * Optional: build-out lines (dashed orange) and opponents (navy) waiting behind them.
 *
 * All three fields are drawn 200 units wide and 300 long, because each format's
 * recommended size is roughly 2:3 (4v4 about 20 × 30 yards, 7v7 40 × 60, 9v9 50 × 75).
 */

type Format = "4v4" | "7v7" | "9v9";

const W = 200;
const H = 300;
const NAVY = "#1f3b73";
const LINE = "rgba(255,255,255,0.75)";

// Yards → drawing units, and each format's markings in yards (US Soccer small-sided standards).
const SPEC: Record<Format, { unit: number; box?: [number, number]; six?: [number, number]; circle?: number; goal: number; keeper: boolean }> = {
  "4v4": { unit: 10, goal: 2, keeper: false }, // 6-foot goals, no goalkeepers or penalty areas
  "7v7": { unit: 5, box: [24, 12], six: [8, 4], circle: 8, goal: 6.2, keeper: true },
  "9v9": { unit: 4, box: [36, 14], six: [16, 5], circle: 8, goal: 6.2, keeper: true },
};

const DEFAULT_NAMES = ["D", "M", "F"];

function lineNames(lines: number[], labels?: string[][]): string[][] {
  return lines.map((n, i) => {
    if (labels?.[i]?.length === n) return labels[i];
    // Back line "D", front line "F", everything in between "M"
    const base = i === 0 ? DEFAULT_NAMES[0] : i === lines.length - 1 ? DEFAULT_NAMES[2] : DEFAULT_NAMES[1];
    return Array.from({ length: n }, () => base);
  });
}

function spreadX(n: number): number[] {
  if (n === 1) return [W / 2];
  const left = 34;
  const right = W - 34;
  return Array.from({ length: n }, (_, i) => left + ((right - left) * i) / (n - 1));
}

function Player({ x, y, label, team = "us" }: { x: number; y: number; label: string; team?: "us" | "keeper" | "them" }) {
  const fill = team === "keeper" ? "var(--cone)" : team === "them" ? NAVY : "#fff";
  const text = team === "us" ? "#16241b" : "#fff";
  return (
    <g>
      <circle cx={x} cy={y} r="10.5" fill={fill} stroke={team === "us" ? "#16241b" : "#fff"} strokeWidth="1.6" />
      {label && (
        <text x={x} y={y + 3.4} textAnchor="middle" fontSize={label.length > 2 ? 7.5 : 9} fontWeight="800" fill={text} fontFamily="system-ui, sans-serif">
          {label}
        </text>
      )}
    </g>
  );
}

export default function PitchDiagram({
  format,
  formation,
  labels,
  buildOut = false,
  opponentsBehindLine = 0,
  offsideZones = false,
  caption,
}: {
  format: Format;
  formation?: string;
  labels?: string[][];
  buildOut?: boolean;
  opponentsBehindLine?: number;
  offsideZones?: boolean;
  caption: string;
}) {
  const s = SPEC[format];
  const u = s.unit;
  const mid = H / 2;
  const boxDepth = s.box ? s.box[1] * u : 0;
  // US Soccer: build-out lines sit halfway between the penalty area line and the halfway line.
  const buildOutTop = (boxDepth + mid) / 2;
  const buildOutBottom = H - buildOutTop;

  const lines = formation ? formation.split("-").map(Number).filter((n) => n > 0) : [];
  const names = lineNames(lines, labels);
  const yBack = format === "4v4" ? 238 : 236;
  const yFront = format === "4v4" ? 92 : 96;
  const lineY = (i: number) => (lines.length === 1 ? (yBack + yFront) / 2 : yBack - ((yBack - yFront) * i) / (lines.length - 1));

  const goalW = s.goal * u;

  return (
    <figure className="my-8">
      <div className="mx-auto max-w-[340px] rounded-3xl bg-[var(--pitch-deep)] p-3 shadow-[0_2px_0_var(--line)]">
        <svg viewBox={`-12 -12 ${W + 24} ${H + 24}`} role="img" aria-label={caption} className="h-auto w-full">
          <rect x="-12" y="-12" width={W + 24} height={H + 24} rx="16" fill="var(--pitch)" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="-12" y={-12 + i * 32.4} width={W + 24} height="16.2" fill="#fff" opacity="0.045" />
          ))}
          {/* Touchlines, halfway line, centre */}
          <rect x="0" y="0" width={W} height={H} fill="none" stroke={LINE} strokeWidth="1.6" />
          <line x1="0" y1={mid} x2={W} y2={mid} stroke={LINE} strokeWidth="1.4" />
          {s.circle ? <circle cx={W / 2} cy={mid} r={s.circle * u} fill="none" stroke={LINE} strokeWidth="1.4" /> : null}
          <circle cx={W / 2} cy={mid} r="1.8" fill={LINE} />
          {/* Penalty and goal areas, top and bottom */}
          {s.box &&
            [0, 1].map((end) => {
              const bw = s.box![0] * u;
              const sw = s.six![0] * u;
              const sd = s.six![1] * u;
              const y = end === 0 ? 0 : H - boxDepth;
              const y6 = end === 0 ? 0 : H - sd;
              return (
                <g key={end}>
                  <rect x={(W - bw) / 2} y={y} width={bw} height={boxDepth} fill="none" stroke={LINE} strokeWidth="1.4" />
                  <rect x={(W - sw) / 2} y={y6} width={sw} height={sd} fill="none" stroke={LINE} strokeWidth="1.4" />
                </g>
              );
            })}
          {/* Goals */}
          <rect x={(W - goalW) / 2} y="-7" width={goalW} height="7" fill="none" stroke="#fff" strokeWidth="2" />
          <rect x={(W - goalW) / 2} y={H} width={goalW} height="7" fill="none" stroke="#fff" strokeWidth="2" />

          {/* Where offside can be called in the half your team attacks */}
          {offsideZones && (
            <g fontFamily="system-ui, sans-serif" fontWeight="800" textAnchor="middle">
              <rect x="0" y="0" width={W} height={buildOutTop} fill="var(--cone)" opacity="0.22" />
              <rect x="38" y={buildOutTop / 2 + 8} width={W - 76} height="16" rx="4" fill="var(--pitch-deep)" opacity="0.85" />
              <text x={W / 2} y={buildOutTop / 2 + 19.5} fontSize="8.5" fill="#fff">OFFSIDE CAN BE CALLED</text>
              <rect x="56" y={(buildOutTop + mid) / 2 - 8} width={W - 112} height="16" rx="4" fill="var(--pitch-deep)" opacity="0.85" />
              <text x={W / 2} y={(buildOutTop + mid) / 2 + 3.5} fontSize="8.5" fill="#fff">NO OFFSIDE HERE</text>
            </g>
          )}

          {/* Build-out lines */}
          {buildOut &&
            [buildOutTop, buildOutBottom].map((y, i) => {
              // Labels sit on the outer side of each line, away from the middle where players stand.
              const ly = i === 0 ? y - 15 : y + 3;
              return (
                <g key={y}>
                  <line x1="0" y1={y} x2={W} y2={y} stroke="var(--cone)" strokeWidth="2.4" strokeDasharray="7 5" />
                  <rect x={W - 70} y={ly} width="66" height="12" rx="3" fill="var(--pitch-deep)" opacity="0.85" />
                  <text x={W - 37} y={ly + 9} textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#ffd2b8" fontFamily="system-ui, sans-serif">
                    BUILD-OUT LINE
                  </text>
                </g>
              );
            })}

          {/* Opponents waiting behind the build-out line */}
          {opponentsBehindLine > 0 &&
            spreadX(Math.min(opponentsBehindLine, 4)).map((x, i) => <Player key={`o1-${i}`} x={x} y={buildOutBottom - 20} label="" team="them" />)}
          {opponentsBehindLine > 4 &&
            spreadX(opponentsBehindLine - 4).map((x, i) => <Player key={`o2-${i}`} x={x} y={buildOutBottom - 52} label="" team="them" />)}

          {/* Your team */}
          {names.map((row, i) => spreadX(row.length).map((x, j) => <Player key={`${i}-${j}`} x={x} y={lineY(i)} label={row[j]} />))}
          {s.keeper && (formation || opponentsBehindLine > 0) && <Player x={W / 2} y={H - 14} label="GK" team="keeper" />}
          {opponentsBehindLine > 0 && (
            <g>
              <circle cx={W / 2 + 13} cy={H - 22} r="3.6" fill="#fff" stroke="#16241b" strokeWidth="1" />
              <circle cx={W / 2 + 13} cy={H - 22} r="1.2" fill="#16241b" />
            </g>
          )}
        </svg>
      </div>
      <figcaption className="mx-auto mt-3 max-w-[460px] text-center text-sm leading-snug text-[var(--muted)]">{caption}</figcaption>
    </figure>
  );
}
