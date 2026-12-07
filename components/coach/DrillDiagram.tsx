import { Box, Coach, Cone, H, Move, Pitch, Player, THEME_VARS, W, type DiagramTheme } from "./diagram-kit";
import { SCENES } from "./drill-scenes";

/*
 * A top-down picture of one drill. The pictures themselves live in drill-scenes.tsx, one per drill.
 * theme "pitch" is the dark grass used on the website; "paper" is the pale, ink-saving look used in print.
 */

/** Shown only if a drill has no picture of its own yet: a marked square with a few dribblers. */
function Fallback() {
  return (
    <Pitch>
      <Box />
      <Player at={[52, 40]} ball={[7, 3]} />
      <Move pts={[[62, 46], [80, 62]]} />
      <Player at={[140, 52]} ball={[-7, 3]} />
      <Move pts={[[130, 58], [112, 74]]} />
      <Player at={[92, 96]} ball={[7, -3]} />
      <Move pts={[[102, 91], [126, 88]]} />
    </Pitch>
  );
}

export const hasScene = (slug: string) => slug in SCENES;

export default function DrillDiagram({ slug, title, className = "", theme = "pitch" }: { slug: string; title: string; className?: string; theme?: DiagramTheme }) {
  const Scene = SCENES[slug] ?? Fallback;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Setup diagram for ${title}`} className={`h-auto w-full ${className}`} style={THEME_VARS[theme]}>
      {Scene()}
    </svg>
  );
}

function Swatch({ children, w = 34 }: { children: React.ReactNode; w?: number }) {
  return (
    <svg viewBox={`0 0 ${w} 14`} width={w * 1.15} height={14 * 1.15} aria-hidden="true" style={THEME_VARS.paper} className="shrink-0">
      {children}
    </svg>
  );
}

/** The key to the pictures: who is who, and what each kind of line means. */
export function DiagramLegend() {
  const item = "flex items-center gap-1.5";
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--muted)]">
      <li className={item}><Swatch w={14}><Player at={[7, 7]} /></Swatch> Your players</li>
      <li className={item}><Swatch w={14}><Player at={[7, 7]} team="b" /></Swatch> Defenders</li>
      <li className={item}><Swatch w={15}><Coach at={[7.5, 7]} /></Swatch> You</li>
      <li className={item}><Swatch w={12}><Cone at={[6, 8]} /></Swatch> Cone</li>
      <li className={item}><Swatch><Move pts={[[1, 7], [33, 7]]} /></Swatch> Dribble</li>
      <li className={item}><Swatch><Move kind="pass" pts={[[1, 7], [33, 7]]} /></Swatch> Pass or shot</li>
      <li className={item}><Swatch><Move kind="run" pts={[[1, 7], [33, 7]]} /></Swatch> Run</li>
    </ul>
  );
}
