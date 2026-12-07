import type { DiagramKind } from "@/lib/coaching/types";

/*
 * Simple top-down field pictures for each drill layout.
 * Light players = your team / attackers. Navy players = defenders or the other team.
 * Orange triangles = cones. Dashed lines = where the ball or players move.
 */

const W = 200;
const H = 130;
const NAVY = "#1f3b73";

type P = [number, number];

function Field({ children, inset = 10 }: { children?: React.ReactNode; inset?: number }) {
  return (
    <>
      <rect x="0" y="0" width={W} height={H} rx="10" fill="var(--pitch)" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={i * 30} y="0" width="15" height={H} fill="#fff" opacity="0.045" />
      ))}
      <rect x={inset} y={inset} width={W - inset * 2} height={H - inset * 2} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="0" rx="2" />
      {children}
    </>
  );
}

function Cone({ at: [x, y], size = 5 }: { at: P; size?: number }) {
  return <path d={`M${x} ${y - size} L${x + size * 0.85} ${y + size * 0.6} H${x - size * 0.85} Z`} fill="var(--cone)" stroke="#7a2e07" strokeWidth="0.6" />;
}

function Player({ at: [x, y], team = "a", label }: { at: P; team?: "a" | "b" | "coach"; label?: string }) {
  if (team === "coach") {
    return (
      <g>
        <circle cx={x} cy={y} r="6" fill="#16241b" stroke="#fff" strokeWidth="1.2" />
        <text x={x} y={y + 2.6} textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff" fontFamily="system-ui">C</text>
      </g>
    );
  }
  return (
    <g>
      <circle cx={x} cy={y} r="5" fill={team === "a" ? "#fff" : NAVY} stroke={team === "a" ? "#16241b" : "#fff"} strokeWidth="1.3" />
      {label && <text x={x} y={y + 2.2} textAnchor="middle" fontSize="6" fontWeight="700" fill={team === "a" ? "#16241b" : "#fff"} fontFamily="system-ui">{label}</text>}
    </g>
  );
}

function Ball({ at: [x, y] }: { at: P }) {
  return (
    <g>
      <circle cx={x} cy={y} r="2.6" fill="#fff" stroke="#16241b" strokeWidth="0.8" />
      <circle cx={x} cy={y} r="0.9" fill="#16241b" />
    </g>
  );
}

function Arrow({ d, kind = "run" }: { d: string; kind?: "run" | "pass" }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={kind === "pass" ? "#ffd166" : "#fff"}
      strokeWidth="1.4"
      strokeDasharray={kind === "pass" ? "4 3" : "2 2.5"}
      markerEnd={`url(#arrow-${kind})`}
      opacity="0.95"
    />
  );
}

function Goal({ x, y, h = 30, side }: { x: number; y: number; h?: number; side: "left" | "right" }) {
  const depth = 7;
  const gx = side === "left" ? x - depth : x;
  return (
    <g>
      <rect x={gx} y={y - h / 2} width={depth} height={h} fill="#fff" fillOpacity="0.18" stroke="#fff" strokeWidth="1.6" />
      {[1, 2, 3].map((i) => (
        <line key={i} x1={gx} x2={gx + depth} y1={y - h / 2 + (h / 4) * i} y2={y - h / 2 + (h / 4) * i} stroke="#fff" strokeOpacity="0.4" strokeWidth="0.6" />
      ))}
    </g>
  );
}

function Gate({ at: [x, y], vertical = true }: { at: P; vertical?: boolean }) {
  const o = 7;
  return vertical ? (
    <>
      <Cone at={[x, y - o]} size={3.6} />
      <Cone at={[x, y + o]} size={3.6} />
    </>
  ) : (
    <>
      <Cone at={[x - o, y]} size={3.6} />
      <Cone at={[x + o, y]} size={3.6} />
    </>
  );
}

const corners = (inset = 10): P[] => [
  [inset, inset],
  [W - inset, inset],
  [inset, H - inset],
  [W - inset, H - inset],
];

function Layout({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case "box":
      return (
        <Field>
          {corners(10).map((c, i) => <Cone key={i} at={c} />)}
          {([[50, 40], [95, 30], [145, 50], [70, 90], [130, 95]] as P[]).map((p, i) => (
            <g key={i}>
              <Player at={p} />
              <Ball at={[p[0] + 7, p[1] + 3]} />
            </g>
          ))}
          <Arrow d="M58 45 C 75 60, 70 72, 82 78" />
          <Arrow d="M150 58 C 160 70, 150 80, 140 86" />
          <Arrow d="M102 34 C 115 25, 125 30, 132 40" />
        </Field>
      );
    case "gates":
      return (
        <Field>
          {([[45, 35], [100, 28], [155, 40], [60, 95], [110, 85], [160, 98]] as P[]).map((p, i) => (
            <Gate key={i} at={p} vertical={i % 2 === 0} />
          ))}
          <Player at={[30, 65]} /><Ball at={[37, 67]} />
          <Player at={[130, 60]} /><Ball at={[137, 62]} />
          <Player at={[85, 108]} team="b" />
          <Arrow d="M38 62 C 45 50, 42 42, 45 30" />
          <Arrow d="M138 58 C 150 50, 154 46, 168 40" />
        </Field>
      );
    case "halves":
      return (
        <Field>
          {[18, 42, 66, 90, 112].map((y) => <Cone key={y} at={[100, y]} size={3.6} />)}
          {([[40, 35], [55, 80], [70, 55]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          {([[160, 40], [140, 75], [130, 100]] as P[]).map((p, i) => <Player key={i} at={p} team="b" />)}
          {([[30, 100], [80, 25], [120, 30], [170, 90], [85, 100], [150, 60]] as P[]).map((p, i) => <Ball key={i} at={p} />)}
          <Arrow d="M76 56 L 120 50" kind="pass" />
          <Arrow d="M134 76 L 90 86" kind="pass" />
        </Field>
      );
    case "lanes":
      return (
        <Field>
          {[32, 65, 98].map((y) => (
            <g key={y}>
              <Cone at={[28, y]} />
              <Cone at={[165, y]} />
              <Player at={[18, y]} />
              <Ball at={[36, y + 4]} />
            </g>
          ))}
          <Arrow d="M40 30 C 100 22, 150 20, 168 26" />
          <Arrow d="M160 38 C 120 44, 80 42, 42 38" />
          <Arrow d="M40 96 L 156 96" />
        </Field>
      );
    case "channels":
      return (
        <Field inset={8}>
          {[40, 90].map((y) => (
            <g key={y}>
              <line x1="22" x2="178" y1={y - 17} y2={y - 17} stroke="#fff" strokeOpacity="0.7" strokeDasharray="3 3" />
              <line x1="22" x2="178" y1={y + 17} y2={y + 17} stroke="#fff" strokeOpacity="0.7" strokeDasharray="3 3" />
              {[[22, y - 17], [178, y - 17], [22, y + 17], [178, y + 17]].map((c, i) => <Cone key={i} at={c as P} size={4} />)}
              <Player at={[40, y]} />
              <Ball at={[48, y + 3]} />
              <Player at={[120, y]} team="b" />
              <Arrow d={`M52 ${y} C 80 ${y - 10}, 110 ${y - 12}, 170 ${y - 4}`} />
            </g>
          ))}
        </Field>
      );
    case "pairs":
      return (
        <Field>
          {[30, 65, 100].map((y) => (
            <g key={y}>
              <Cone at={[55, y + 8]} size={3.6} />
              <Cone at={[145, y + 8]} size={3.6} />
              <Player at={[55, y]} />
              <Player at={[145, y]} />
              <Ball at={[63, y + 2]} />
              <Arrow d={`M66 ${y} L 136 ${y}`} kind="pass" />
            </g>
          ))}
        </Field>
      );
    case "circle":
      return (
        <Field>
          {[[50, 22], [150, 22], [50, 108], [150, 108]].map((c, i) => <Cone key={i} at={c as P} />)}
          {([[100, 22], [50, 65], [150, 65], [75, 108], [125, 108]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          <Player at={[90, 62]} team="b" />
          <Player at={[112, 72]} team="b" />
          <Ball at={[107, 26]} />
          <Arrow d="M104 28 L 145 60" kind="pass" />
          <Arrow d="M145 70 L 82 104" kind="pass" />
        </Field>
      );
    case "triangle":
      return (
        <Field>
          {([[100, 22], [45, 105], [155, 105]] as P[]).map((p, i) => (
            <g key={i}>
              <Cone at={[p[0], p[1] + 9]} size={3.6} />
              <Player at={p} />
            </g>
          ))}
          <Ball at={[107, 26]} />
          <Arrow d="M96 30 L 52 96" kind="pass" />
          <Arrow d="M56 106 L 144 106" kind="pass" />
          <Arrow d="M105 34 C 120 55, 135 75, 150 94" />
        </Field>
      );
    case "one-goal":
      return (
        <Field>
          <Goal x={190} y={65} h={36} side="left" />
          <rect x="150" y="35" width="40" height="60" fill="none" stroke="#fff" strokeOpacity="0.5" />
          <Player at={[178, 65]} team="b" label="K" />
          <Player at={[150, 100]} team="b" />
          {([[30, 50], [22, 62], [30, 80], [22, 92]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          <Ball at={[40, 54]} />
          <Arrow d="M44 52 C 80 44, 110 50, 135 60" />
          <Arrow d="M138 62 L 180 58" kind="pass" />
          <Arrow d="M148 94 C 140 82, 138 74, 140 68" />
        </Field>
      );
    case "two-goals":
      return (
        <Field>
          <line x1="100" x2="100" y1="10" y2="120" stroke="#fff" strokeOpacity="0.5" />
          <circle cx="100" cy="65" r="14" fill="none" stroke="#fff" strokeOpacity="0.5" />
          <Goal x={10} y={65} side="left" />
          <Goal x={190} y={65} side="right" />
          {([[45, 40], [60, 85], [85, 60], [120, 35]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          {([[155, 45], [140, 90], [115, 75], [75, 30]] as P[]).map((p, i) => <Player key={i} at={p} team="b" />)}
          <Ball at={[93, 64]} />
          <Arrow d="M92 58 L 124 40" kind="pass" />
          <Arrow d="M128 36 C 150 34, 165 48, 178 58" />
        </Field>
      );
    case "endzones":
      return (
        <Field>
          <rect x="10" y="10" width="26" height="110" fill="#fff" fillOpacity="0.14" />
          <rect x="164" y="10" width="26" height="110" fill="#fff" fillOpacity="0.14" />
          {[[36, 10], [36, 120], [164, 10], [164, 120]].map((c, i) => <Cone key={i} at={c as P} />)}
          {([[70, 40], [90, 85], [120, 55]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          {([[140, 40], [110, 95], [80, 60]] as P[]).map((p, i) => <Player key={i} at={p} team="b" />)}
          <Ball at={[127, 58]} />
          <Arrow d="M95 82 C 130 92, 160 90, 176 80" />
          <Arrow d="M128 62 L 172 78" kind="pass" />
        </Field>
      );
    case "four-goals":
      return (
        <Field>
          <Goal x={10} y={30} h={20} side="left" />
          <Goal x={10} y={100} h={20} side="left" />
          <Goal x={190} y={30} h={20} side="right" />
          <Goal x={190} y={100} h={20} side="right" />
          {([[60, 50], [80, 90], [110, 65]] as P[]).map((p, i) => <Player key={i} at={p} />)}
          {([[150, 35], [135, 80], [95, 40]] as P[]).map((p, i) => <Player key={i} at={p} team="b" />)}
          <Ball at={[117, 68]} />
          <Arrow d="M118 74 L 150 102" kind="pass" />
          <Arrow d="M154 100 L 180 100" />
        </Field>
      );
    case "targets":
      return (
        <Field>
          {[22, 44, 66, 88, 110].map((y) => (
            <g key={y}>
              <Cone at={[100, y]} size={6} />
              <circle cx="100" cy={y - 7} r="2.4" fill="#fff" stroke="#16241b" strokeWidth="0.6" />
            </g>
          ))}
          <line x1="55" x2="55" y1="12" y2="118" stroke="#fff" strokeOpacity="0.7" strokeDasharray="3 3" />
          <line x1="145" x2="145" y1="12" y2="118" stroke="#fff" strokeOpacity="0.7" strokeDasharray="3 3" />
          {([[35, 35], [40, 75], [30, 100]] as P[]).map((p, i) => <g key={i}><Player at={p} /><Ball at={[p[0] + 8, p[1]]} /></g>)}
          {([[165, 45], [160, 85]] as P[]).map((p, i) => <g key={i}><Player at={p} team="b" /><Ball at={[p[0] - 8, p[1]]} /></g>)}
          <Arrow d="M46 75 L 94 66" kind="pass" />
          <Arrow d="M152 45 L 106 44" kind="pass" />
        </Field>
      );
    case "castle":
      return (
        <Field>
          <circle cx="100" cy="65" r="34" fill="none" stroke="#fff" strokeOpacity="0.7" strokeDasharray="3 3" />
          {([[100, 31], [134, 65], [100, 99], [66, 65]] as P[]).map((c, i) => <Cone key={i} at={c} size={4} />)}
          <Cone at={[100, 66]} size={10} />
          <circle cx="100" cy="54" r="2.6" fill="#fff" stroke="#16241b" strokeWidth="0.7" />
          <Player at={[84, 80]} team="b" />
          {([[38, 32], [162, 30], [34, 100], [166, 102]] as P[]).map((p, i) => (
            <g key={i}>
              <Player at={p} />
              <Ball at={[p[0] + (p[0] < 100 ? 8 : -8), p[1] + 3]} />
            </g>
          ))}
          <Arrow d="M48 36 L 90 58" kind="pass" />
          <Arrow d="M156 33 C 140 40, 125 46, 110 58" />
        </Field>
      );
    case "spots":
      return (
        <Field>
          {corners(10).map((c, i) => <Cone key={i} at={c} />)}
          {([[42, 34], [82, 28], [124, 36], [58, 70], [100, 64], [142, 72], [44, 102], [90, 100]] as P[]).map((p, i) => (
            <g key={i}>
              <Player at={p} />
              <Ball at={[p[0] + 7, p[1] + 4]} />
            </g>
          ))}
          <Player at={[166, 102]} team="coach" />
        </Field>
      );
    case "lines":
      return (
        <Field>
          {[18, 112].map((y) => <Cone key={y} at={[24, y]} />)}
          {[18, 112].map((y) => <Cone key={y} at={[176, y]} />)}
          {[30, 50, 70, 90, 108].map((y, i) => (
            <g key={y}>
              <Player at={[24, y]} />
              <Ball at={[32, y + 2]} />
              {i % 2 === 0 && <Arrow d={`M38 ${y} L ${90 + i * 8} ${y}`} />}
            </g>
          ))}
          <Player at={[176, 65]} team="coach" />
        </Field>
      );
  }
}

export default function DrillDiagram({ kind, title, className = "" }: { kind: DiagramKind; title: string; className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Setup diagram for ${title}`} className={`h-auto w-full ${className}`}>
      <defs>
        <marker id="arrow-run" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#fff" />
        </marker>
        <marker id="arrow-pass" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#ffd166" />
        </marker>
      </defs>
      <Layout kind={kind} />
    </svg>
  );
}

export function DiagramLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
      <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border-2 border-[var(--foreground)] bg-white" /> Your players</li>
      <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-[#1f3b73]" /> Defenders</li>
      <li className="flex items-center gap-1.5"><svg width="12" height="12" viewBox="0 0 10 10"><path d="M5 0 L10 10 H0 Z" fill="var(--cone)" /></svg> Cones</li>
      <li className="flex items-center gap-1.5"><span className="inline-block w-4 border-t-2 border-dashed border-[#d9a400]" /> Pass</li>
      <li className="flex items-center gap-1.5"><span className="inline-block w-4 border-t-2 border-dotted border-[var(--foreground)]" /> Run / dribble</li>
    </ul>
  );
}
