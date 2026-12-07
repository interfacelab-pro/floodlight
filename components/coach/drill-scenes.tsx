import type { ReactNode } from "react";
import { Ball, Balls, Box, Coach, Cone, Gate, Goal, Mark, Measure, Move, Pitch, Player, Players, Ring, Shout, Sway, Tag, TallCone, Zone } from "./diagram-kit";

/*
 * One picture per drill, keyed by the drill's slug. Each picture shows the setup and the first
 * few seconds of the game: who stands where, where the balls start, and who moves.
 *
 * White players are your team or the attackers. Navy players are defenders, taggers or the other
 * team. Wavy line = dribble, solid line = pass or shot, dashed line = run without the ball.
 * The field is 200 wide and 130 tall.
 *
 * Adding a drill? Add its picture here. The Season Pack build stops if one is missing.
 */
export const SCENES: Record<string, () => ReactNode> = {
  // ───────────── Warm-ups ─────────────

  "red-light-green-light": () => (
    <Pitch>
      <Box />
      <Mark from={[34, 14]} to={[34, 116]} />
      <Tag at={[34, 127]}>Start</Tag>
      <Player at={[58, 28]} ball={[7, 1]} />
      <Move pts={[[70, 29], [98, 29]]} />
      <Player at={[84, 49]} ball={[7, 1]} />
      <Move pts={[[96, 50], [124, 50]]} />
      <Player at={[48, 70]} ball={[7, 1]} />
      <Move pts={[[60, 71], [88, 71]]} />
      <Player at={[96, 91]} ball={[7, 1]} />
      <Move pts={[[108, 92], [136, 92]]} />
      <Player at={[66, 108]} ball={[7, 1]} />
      <Move pts={[[78, 109], [106, 109]]} />
      <Coach at={[168, 68]} />
      <Shout at={[158, 48]}>Green light!</Shout>
    </Pitch>
  ),

  "body-part-dribble": () => (
    <Pitch>
      <Box />
      <Player at={[44, 36]} ball={[6, 5]} />
      <Move pts={[[53, 45], [66, 58], [58, 76]]} />
      <Player at={[98, 30]} ball={[7, -2]} />
      <Move pts={[[108, 27], [128, 24], [144, 36]]} />
      <Player at={[72, 98]} ball={[7, -3]} />
      <Move pts={[[82, 93], [98, 84], [114, 94]]} />
      <Player at={[136, 64]} ball={[-7, -3]} />
      <Move pts={[[126, 58], [114, 50], [100, 56]]} />
      <Player at={[34, 98]} ball={[7, 2]} />
      <Coach at={[166, 100]} />
      <Shout at={[160, 82]}>“Knee!”</Shout>
    </Pitch>
  ),

  "copy-the-coach": () => (
    <Pitch>
      <Box />
      <Coach at={[100, 30]} />
      <Ball at={[108, 36]} />
      <Shout at={[142, 26]} tail="left">
        Copy me!
      </Shout>
      <Players at={[[48, 76], [82, 70], [116, 70], [150, 76]]} ball={[7, -4]} />
      <Players at={[[64, 104], [98, 100], [132, 104]]} ball={[7, -4]} />
    </Pitch>
  ),

  "toe-taps-and-tick-tocks": () => (
    <Pitch>
      <Box />
      <Tag at={[100, 27]}>Toe taps on top</Tag>
      <Players at={[[52, 44], [100, 44], [148, 44]]} ball={[0, 6]} />
      <Tag at={[100, 77]}>Tick-tocks, side to side</Tag>
      <Players at={[[52, 91], [100, 91], [148, 91]]} ball={[0, 8]} />
      <Sway at={[52, 107]} />
      <Sway at={[100, 107]} />
      <Sway at={[148, 107]} />
    </Pitch>
  ),

  "ball-tag": () => (
    <Pitch>
      <Box />
      <Player at={[64, 28]} ball={[7, -2]} />
      <Move pts={[[74, 25], [104, 24]]} />
      <Player at={[152, 30]} ball={[7, 3]} />
      <Move pts={[[162, 36], [172, 50]]} />
      <Player at={[92, 48]} team="b" />
      <Tag at={[92, 39]}>Tagger</Tag>
      <Move kind="run" pts={[[99, 51], [124, 60]]} />
      <Player at={[136, 63]} ball={[7, 4]} />
      <Move pts={[[146, 70], [160, 82], [170, 98]]} />
      <Player at={[40, 66]} ball={[-5, -6]} />
      <Move pts={[[33, 56], [28, 44], [36, 30]]} />
      <Player at={[70, 90]} team="b" />
      <Tag at={[70, 104]}>Tagger</Tag>
      <Move kind="run" pts={[[64, 86], [48, 74]]} />
      <Player at={[112, 98]} ball={[7, 3]} />
      <Move pts={[[122, 102], [144, 106]]} />
    </Pitch>
  ),

  "hungry-hippos": () => (
    <Pitch>
      <Box />
      <Zone x={14} y={12} w={24} h={19} />
      <Zone x={162} y={12} w={24} h={19} />
      <Zone x={14} y={99} w={24} h={19} />
      <Zone x={162} y={99} w={24} h={19} />
      <Tag at={[27, 24]}>Home</Tag>
      <Balls at={[[100, 65], [92, 61], [108, 61], [93, 70], [107, 70], [100, 56], [100, 75]]} />
      <Player at={[48, 22]} />
      <Player at={[40, 40]} />
      <Move kind="run" pts={[[47, 43], [84, 58]]} />
      <Player at={[172, 42]} />
      <Player at={[132, 46]} ball={[7, -4]} />
      <Move pts={[[143, 39], [164, 26]]} />
      <Ball at={[176, 20]} />
      <Player at={[46, 108]} />
      <Player at={[42, 90]} />
      <Move kind="run" pts={[[49, 87], [84, 73]]} />
      <Ball at={[24, 110]} />
      <Player at={[152, 110]} />
      <Player at={[132, 82]} ball={[7, 4]} />
      <Move pts={[[143, 89], [164, 103]]} />
      <Ball at={[177, 111]} />
    </Pitch>
  ),

  "pairs-passing-warmup": () => (
    <Pitch>
      {[28, 60, 92].map((y, i) => (
        <g key={y}>
          <Cone at={[41, y + 3]} size={3.6} />
          <Cone at={[159, y + 3]} size={3.6} />
          <Player at={[54, y]} ball={i % 2 === 0 ? [8, 1] : undefined} />
          <Player at={[146, y]} ball={i % 2 === 1 ? [-8, 1] : undefined} />
          <Move kind="pass" pts={i % 2 === 0 ? [[66, y + 1], [137, y + 1]] : [[134, y + 1], [63, y + 1]]} />
        </g>
      ))}
      <Measure from={[54, 114]} to={[146, 114]}>
        8–10 yd apart
      </Measure>
    </Pitch>
  ),

  "pass-and-follow": () => (
    <Pitch>
      <Cone at={[66, 38]} size={4} />
      <Cone at={[134, 38]} size={4} />
      <Cone at={[134, 92]} size={4} />
      <Cone at={[66, 92]} size={4} />
      <Player at={[40, 18]} />
      <Player at={[54, 24]} ball={[7, 3]} />
      <Player at={[146, 24]} />
      <Player at={[160, 112]} />
      <Player at={[146, 106]} ball={[-7, -3]} />
      <Player at={[54, 106]} />
      <Move kind="pass" pts={[[65, 23], [138, 23]]} />
      <Move kind="run" pts={[[60, 30], [100, 34], [138, 30]]} />
      <Move kind="pass" pts={[[135, 107], [62, 107]]} />
      <Move kind="run" pts={[[140, 100], [100, 96], [62, 100]]} />
      <Tag at={[100, 67]}>Pass, then follow it</Tag>
    </Pitch>
  ),

  "dynamic-warmup": () => (
    <Pitch>
      <Mark from={[36, 14]} to={[36, 116]} />
      <Mark from={[166, 14]} to={[166, 116]} />
      <Cone at={[36, 14]} />
      <Cone at={[36, 116]} />
      <Cone at={[166, 14]} />
      <Cone at={[166, 116]} />
      <Tag at={[101, 24]}>Jog, skip, shuffle</Tag>
      <Player at={[26, 36]} />
      <Move kind="run" pts={[[34, 36], [160, 36]]} />
      <Player at={[176, 60]} />
      <Move kind="run" pts={[[168, 60], [42, 60]]} />
      <Tag at={[101, 86]}>Then with a ball</Tag>
      <Player at={[26, 98]} ball={[8, 1]} />
      <Move pts={[[40, 99], [160, 99]]} />
    </Pitch>
  ),

  "juggling-challenge": () => (
    <Pitch>
      <Player at={[38, 46]} ball={[7, -3]} />
      <Player at={[92, 38]} ball={[7, -3]} />
      <Shout at={[106, 19]}>“3!”</Shout>
      <Player at={[150, 48]} ball={[7, -3]} />
      <Shout at={[164, 29]}>“2!”</Shout>
      <Player at={[58, 96]} ball={[7, -3]} />
      <Shout at={[72, 77]}>“5!”</Shout>
      <Player at={[116, 92]} ball={[7, -3]} />
      <Player at={[168, 96]} ball={[-7, -3]} />
      <Tag at={[100, 121]}>Count out loud. Beat your best.</Tag>
    </Pitch>
  ),

  "rondo-4v1": () => (
    <Pitch>
      <Box x={56} y={19} w={88} h={88} />
      <Player at={[100, 19]} ball={[7, 6]} />
      <Player at={[144, 63]} />
      <Player at={[100, 107]} />
      <Player at={[56, 63]} />
      <Player at={[90, 62]} team="b" />
      <Tag at={[90, 76]}>Defender</Tag>
      <Move kind="pass" pts={[[110, 29], [138, 56]]} />
      <Move kind="pass" pts={[[138, 70], [108, 101]]} />
      <Move kind="run" pts={[[97, 59], [120, 48]]} />
      <Measure from={[56, 121]} to={[144, 121]}>
        8 yd
      </Measure>
    </Pitch>
  ),

  // ───────────── Activities ─────────────

  "sharks-and-minnows": () => (
    <Pitch>
      <Box />
      <Zone x={162} y={12} w={24} h={106} />
      <Tag at={[176, 65]} rotate={-90}>
        Safe
      </Tag>
      <Player at={[28, 28]} ball={[8, 1]} />
      <Move pts={[[40, 29], [72, 24], [102, 30]]} />
      <Player at={[28, 53]} ball={[8, 1]} />
      <Move pts={[[40, 54], [86, 60]]} />
      <Player at={[28, 78]} ball={[8, 1]} />
      <Move pts={[[40, 79], [98, 74]]} />
      <Player at={[28, 103]} ball={[8, 1]} />
      <Move pts={[[40, 104], [94, 106]]} />
      <Player at={[132, 46]} team="b" />
      <Tag at={[132, 37]}>Shark</Tag>
      <Move kind="run" pts={[[125, 43], [110, 35]]} />
      <Player at={[130, 90]} team="b" />
      <Tag at={[130, 81]}>Shark</Tag>
      <Move kind="run" pts={[[123, 93], [104, 102]]} />
    </Pitch>
  ),

  "gates-dribbling": () => (
    <Pitch>
      <Box />
      <Gate at={[50, 34]} gap={9} />
      <Gate at={[100, 26]} vertical={false} gap={9} />
      <Gate at={[150, 40]} gap={9} />
      <Gate at={[64, 94]} vertical={false} gap={9} />
      <Gate at={[112, 80]} gap={9} />
      <Gate at={[158, 98]} vertical={false} gap={9} />
      <Player at={[30, 62]} ball={[5, -6]} />
      <Move pts={[[38, 53], [50, 34], [68, 30]]} />
      <Player at={[92, 58]} ball={[7, 3]} />
      <Move pts={[[102, 64], [112, 80], [130, 90]]} />
      <Player at={[134, 70]} ball={[4, -7]} />
      <Move pts={[[140, 60], [150, 40], [168, 30]]} />
      <Player at={[92, 110]} ball={[-7, -2]} />
      <Move pts={[[82, 105], [64, 94], [50, 78]]} />
    </Pitch>
  ),

  "pirate-ship": () => (
    <Pitch>
      <Box />
      <Coach at={[100, 62]} />
      <Tag at={[100, 78]}>Pirate (you)</Tag>
      <Move kind="run" pts={[[108, 64], [136, 78]]} />
      <Player at={[148, 84]} ball={[7, 4]} />
      <Move pts={[[158, 92], [172, 104]]} />
      <Player at={[52, 40]} ball={[-6, 5]} />
      <Move pts={[[43, 49], [34, 64], [40, 82]]} />
      <Player at={[116, 30]} ball={[7, -3]} />
      <Move pts={[[126, 26], [146, 22], [164, 34]]} />
      <Player at={[66, 98]} ball={[-7, 2]} />
      <Move pts={[[56, 101], [34, 104]]} />
    </Pitch>
  ),

  "dribble-relay": () => (
    <Pitch>
      <Tag at={[108, 14]}>Around the cone and back</Tag>
      {[36, 70, 104].map((y) => (
        <g key={y}>
          <Cone at={[46, y + 10]} size={3.8} />
          <Cone at={[166, y]} />
          <Player at={[18, y]} />
          <Player at={[31, y]} />
          <Player at={[46, y]} ball={[8, 1]} />
        </g>
      ))}
      <Move pts={[[58, 33], [120, 27], [160, 25], [180, 36], [160, 47], [120, 46], [78, 46]]} />
      <Move pts={[[58, 71], [122, 71]]} />
      <Move pts={[[58, 105], [96, 105]]} />
    </Pitch>
  ),

  "clean-your-room": () => (
    <Pitch>
      <Box />
      <Mark from={[100, 12]} to={[100, 118]} />
      <Cone at={[100, 12]} size={3.8} />
      <Cone at={[100, 118]} size={3.8} />
      <Tag at={[57, 26]}>Team 1’s room</Tag>
      <Tag at={[143, 26]}>Team 2’s room</Tag>
      <Players at={[[40, 46], [38, 100], [82, 52]]} />
      <Player at={[62, 76]} ball={[7, -2]} />
      <Players team="b" at={[[160, 46], [140, 62], [164, 96]]} />
      <Player at={[124, 90]} team="b" ball={[-7, 2]} />
      <Balls at={[[26, 72], [84, 110], [176, 72], [144, 108], [118, 42], [60, 36]]} />
      <Move kind="pass" pts={[[72, 73], [128, 52]]} />
      <Move kind="pass" pts={[[114, 93], [58, 104]]} />
    </Pitch>
  ),

  "hit-the-coach": () => (
    <Pitch>
      <Box />
      <Coach at={[102, 60]} />
      <Move kind="run" pts={[[110, 58], [140, 50]]} />
      <Player at={[44, 34]} ball={[7, 3]} />
      <Move pts={[[54, 40], [74, 50]]} />
      <Move kind="pass" pts={[[77, 51], [95, 58]]} />
      <Player at={[156, 92]} ball={[-7, -3]} />
      <Move kind="pass" pts={[[146, 87], [110, 66]]} />
      <Player at={[50, 92]} ball={[7, -3]} />
      <Move pts={[[60, 87], [86, 74]]} />
      <Player at={[166, 58]} ball={[-7, 2]} />
      <Tag at={[100, 113]}>Hit my shoes = 1 point</Tag>
    </Pitch>
  ),

  "knock-down-the-cones": () => (
    <Pitch>
      <Box h={98} />
      <Mark from={[58, 14]} to={[58, 108]} />
      <Mark from={[142, 14]} to={[142, 108]} />
      <TallCone at={[100, 24]} />
      <TallCone at={[100, 43]} />
      <TallCone at={[100, 62]} />
      <TallCone at={[100, 81]} down />
      <TallCone at={[100, 98]} />
      <Players at={[[36, 34], [42, 62], [34, 92]]} ball={[8, 1]} />
      <Players team="b" at={[[164, 44], [158, 82]]} ball={[-8, 1]} />
      <Move kind="pass" pts={[[54, 63], [93, 62]]} />
      <Move kind="pass" pts={[[146, 83], [109, 82]]} />
      <Measure from={[58, 121]} to={[100, 121]}>
        6–10 yd
      </Measure>
    </Pitch>
  ),

  "defend-the-castle": () => (
    <Pitch>
      <Ring at={[100, 65]} r={34} />
      <Cone at={[100, 31]} size={3.8} />
      <Cone at={[134, 65]} size={3.8} />
      <Cone at={[100, 99]} size={3.8} />
      <Cone at={[66, 65]} size={3.8} />
      <TallCone at={[100, 68]} />
      <Tag at={[100, 54]}>Castle</Tag>
      <Player at={[82, 82]} team="b" />
      <Player at={[36, 30]} ball={[8, 3]} />
      <Move kind="pass" pts={[[48, 35], [92, 61]]} />
      <Player at={[166, 28]} ball={[-7, 4]} />
      <Move pts={[[156, 36], [146, 62], [154, 88]]} />
      <Player at={[32, 100]} ball={[8, -1]} />
      <Player at={[168, 106]} ball={[-8, -1]} />
    </Pitch>
  ),

  "steal-the-bacon": () => (
    <Pitch>
      <Box h={92} />
      <Goal x={14} y={58} h={18} side="left" />
      <Goal x={186} y={58} h={18} side="right" />
      <Player at={[27, 24]} label="1" />
      <Player at={[27, 38]} label="2" />
      <Player at={[27, 78]} label="3" />
      <Player at={[27, 92]} label="4" />
      <Player at={[173, 24]} team="b" label="1" />
      <Player at={[173, 38]} team="b" label="2" />
      <Player at={[173, 78]} team="b" label="3" />
      <Player at={[173, 92]} team="b" label="4" />
      <Ball at={[100, 58]} />
      <Move kind="run" pts={[[34, 40], [92, 56]]} />
      <Move kind="run" pts={[[166, 40], [108, 56]]} />
      <Coach at={[84, 117]} />
      <Shout at={[118, 117]} tail="left">
        “Twos!”
      </Shout>
    </Pitch>
  ),

  "one-v-one-to-line": () => (
    <Pitch>
      <Box x={24} y={16} w={152} h={42} />
      <Box x={24} y={72} w={152} h={42} />
      <Player at={[162, 37]} team="b" ball={[-8, 2]} />
      <Player at={[38, 37]} />
      <Move kind="pass" pts={[[150, 39], [48, 39]]} />
      <Move kind="run" pts={[[156, 30], [118, 26]]} />
      <Player at={[58, 93]} ball={[8, 2]} />
      <Player at={[118, 91]} team="b" />
      <Move pts={[[70, 97], [104, 107], [140, 106], [170, 98]]} />
      <Tag at={[172, 82]} anchor="end">
        Stop it on the line
      </Tag>
    </Pitch>
  ),

  "turn-and-burn": () => (
    <Pitch>
      {[32, 66, 100].map((y) => (
        <g key={y}>
          <Cone at={[34, y + 10]} size={3.8} />
          <Cone at={[168, y]} />
        </g>
      ))}
      <Tag at={[100, 22]}>Dribble out</Tag>
      <Player at={[36, 32]} ball={[8, 1]} />
      <Move pts={[[48, 33], [152, 33]]} />
      <Tag at={[146, 68.2]} anchor="end">
        Turn
      </Tag>
      <Player at={[112, 56]} ball={[8, -1]} />
      <Move pts={[[124, 55], [160, 54], [182, 66], [160, 78], [124, 77]]} />
      <Tag at={[84, 91]}>Sprint back</Tag>
      <Player at={[132, 100]} ball={[-8, 1]} />
      <Move pts={[[120, 101], [46, 101]]} />
    </Pitch>
  ),

  "gates-passing": () => (
    <Pitch>
      <Box />
      <Gate at={[58, 36]} gap={9} />
      <Gate at={[150, 56]} gap={9} />
      <Gate at={[72, 92]} vertical={false} gap={9} />
      <Gate at={[112, 28]} vertical={false} gap={9} />
      <Gate at={[128, 98]} gap={9} />
      <Player at={[38, 36]} ball={[8, 1]} />
      <Player at={[82, 36]} />
      <Move kind="pass" pts={[[50, 37], [74, 37]]} />
      <Move kind="run" pts={[[38, 45], [44, 78], [60, 104]]} />
      <Move kind="run" pts={[[84, 44], [90, 62], [82, 80]]} />
      <Player at={[128, 56]} ball={[8, 1]} />
      <Player at={[172, 56]} />
      <Move kind="pass" pts={[[140, 57], [164, 57]]} />
    </Pitch>
  ),

  "keep-away-4v2": () => (
    <Pitch>
      <Box x={40} y={12} w={120} h={100} />
      <Player at={[54, 26]} ball={[8, 2]} />
      <Player at={[146, 26]} />
      <Player at={[146, 98]} />
      <Player at={[54, 98]} />
      <Player at={[92, 58]} team="b" />
      <Player at={[110, 78]} team="b" />
      <Move kind="pass" pts={[[66, 28], [138, 27]]} />
      <Move kind="pass" pts={[[146, 35], [146, 90]]} />
      <Move kind="run" pts={[[98, 54], [124, 40]]} />
      <Tag at={[100, 124]}>5 passes = 1 point</Tag>
    </Pitch>
  ),

  "rondo-5v2": () => (
    <Pitch>
      <Box x={46} y={14} w={108} h={92} />
      <Player at={[100, 14]} ball={[-7, 5]} />
      <Player at={[100, 106]} />
      <Player at={[46, 60]} />
      <Player at={[154, 36]} />
      <Player at={[154, 86]} />
      <Player at={[82, 58]} team="b" />
      <Player at={[118, 62]} team="b" />
      <Move kind="pass" pts={[[100, 23], [100, 98]]} />
      <Tag at={[100, 122]}>Between the two = double</Tag>
    </Pitch>
  ),

  "triangle-passing": () => (
    <Pitch>
      <Cone at={[100, 14]} />
      <Cone at={[38, 106]} />
      <Cone at={[162, 106]} />
      <Player at={[100, 28]} ball={[-6, 7]} />
      <Player at={[52, 98]} />
      <Player at={[148, 98]} />
      <Move kind="pass" pts={[[91, 39], [59, 90]]} />
      <Move kind="run" pts={[[92, 26], [60, 50], [44, 86]]} />
      <Move kind="pass" pts={[[61, 99], [140, 99]]} />
      <Measure from={[52, 119]} to={[148, 119]}>
        10 yd
      </Measure>
    </Pitch>
  ),

  "end-zone-game": () => (
    <Pitch>
      <Box />
      <Zone x={14} y={12} w={26} h={106} />
      <Zone x={160} y={12} w={26} h={106} />
      <Cone at={[40, 12]} size={3.8} />
      <Cone at={[40, 118]} size={3.8} />
      <Cone at={[160, 12]} size={3.8} />
      <Cone at={[160, 118]} size={3.8} />
      <Tag at={[29, 65]} rotate={-90}>
        End zone
      </Tag>
      <Tag at={[171, 62]} rotate={90}>
        End zone
      </Tag>
      <Player at={[66, 40]} />
      <Player at={[116, 56]} ball={[8, 2]} />
      <Player at={[100, 100]} />
      <Player team="b" at={[142, 38]} />
      <Player team="b" at={[132, 84]} />
      <Player team="b" at={[88, 66]} />
      <Move kind="pass" pts={[[128, 60], [170, 90]]} />
      <Move kind="run" pts={[[108, 103], [140, 110], [168, 100]]} />
    </Pitch>
  ),

  "one-v-one-to-goal": () => (
    <Pitch>
      <Box />
      <Goal x={186} y={65} h={34} side="right" />
      <Player at={[46, 60]} />
      <Player at={[32, 70]} />
      <Player at={[22, 82]} />
      <Tag at={[36, 97]}>Attackers</Tag>
      <Player team="b" at={[176, 22]} />
      <Player team="b" at={[174, 35]} ball={[-8, 3]} />
      <Tag at={[160, 23]} anchor="end">
        Defenders
      </Tag>
      <Move kind="pass" pts={[[162, 40], [56, 58]]} />
      <Move kind="run" pts={[[176, 44], [160, 62], [136, 68]]} />
      <Move pts={[[54, 66], [100, 82], [140, 80]]} />
      <Move kind="pass" pts={[[144, 79], [184, 70]]} />
    </Pitch>
  ),

  "two-touch-finishing": () => (
    <Pitch>
      <Box />
      <Goal x={186} y={65} h={34} side="right" />
      <Player at={[72, 60]} />
      <Player at={[56, 66]} />
      <Player at={[42, 74]} />
      <Coach at={[110, 24]} />
      <Balls at={[[97, 20], [123, 20], [118, 30]]} />
      <Move kind="pass" pts={[[104, 31], [80, 54]]} />
      <Move pts={[[80, 66], [96, 78]]} />
      <Tag at={[70, 82]}>Touch</Tag>
      <Move kind="pass" pts={[[100, 79], [184, 76]]} />
      <Tag at={[140, 90]}>Shoot</Tag>
      <Measure from={[72, 108]} to={[186, 108]}>
        18 yd
      </Measure>
    </Pitch>
  ),

  "world-cup-game": () => (
    <Pitch>
      <Box y={28} h={90} />
      <Goal x={186} y={73} h={34} side="right" />
      <Player at={[112, 50]} label="1" />
      <Player at={[146, 98]} label="1" />
      <Player team="b" at={[134, 66]} label="2" />
      <Player team="b" at={[158, 50]} label="2" />
      <Player team="c" at={[118, 94]} label="3" />
      <Player team="c" at={[98, 72]} label="3" />
      <Coach at={[36, 73]} />
      <Balls at={[[26, 62], [26, 84]]} />
      <Move kind="pass" pts={[[44, 73], [86, 73]]} />
      <Player at={[58, 14]} label="4" />
      <Player at={[72, 14]} label="4" />
      <Tag at={[82, 16.4]} anchor="start">
        Scored, so through
      </Tag>
    </Pitch>
  ),

  "two-v-one-attack": () => (
    <Pitch>
      <Box />
      <Goal x={186} y={65} h={34} side="right" />
      <Player at={[26, 30]} />
      <Player at={[40, 36]} />
      <Player at={[26, 102]} />
      <Player at={[40, 96]} />
      <Player team="b" at={[176, 22]} />
      <Player team="b" at={[174, 35]} ball={[-8, 3]} />
      <Move kind="pass" pts={[[162, 38], [50, 36]]} />
      <Move kind="run" pts={[[176, 44], [160, 62], [138, 68]]} />
      <Move pts={[[48, 43], [94, 58]]} />
      <Move kind="run" pts={[[48, 97], [112, 97]]} />
      <Move kind="pass" pts={[[98, 61], [120, 90]]} />
    </Pitch>
  ),

  "one-v-one-defending-channel": () => (
    <Pitch>
      <Box x={20} y={16} w={160} h={40} />
      <Box x={20} y={74} w={160} h={40} />
      <Player at={[58, 36]} ball={[8, 1]} />
      <Player at={[86, 36]} team="b" />
      <Tag at={[98, 38.2]} anchor="start">
        Arm’s length away
      </Tag>
      <Player at={[44, 97]} ball={[8, -2]} />
      <Move pts={[[56, 94], [100, 86], [152, 82]]} />
      <Player at={[104, 100]} team="b" />
      <Move kind="run" pts={[[111, 98], [152, 92]]} />
      <Tag at={[111, 110]} anchor="start">
        Push them wide
      </Tag>
    </Pitch>
  ),

  // ───────────── Games ─────────────

  "classic-scrimmage": () => (
    <Pitch>
      <Box cones={false} />
      <Mark from={[100, 12]} to={[100, 118]} dashed={false} />
      <Ring at={[100, 65]} r={14} dashed={false} />
      <Goal x={14} h={30} side="left" />
      <Goal x={186} h={30} side="right" />
      <Players at={[[46, 40], [58, 90], [120, 36]]} />
      <Player at={[86, 62]} ball={[7, 2]} />
      <Players team="b" at={[[156, 44], [142, 92], [114, 78], [74, 30]]} />
      <Move kind="pass" pts={[[95, 58], [114, 42]]} />
      <Move pts={[[128, 38], [146, 62], [174, 64]]} />
    </Pitch>
  ),

  "dribble-in-to-score": () => (
    <Pitch>
      <Box x={22} w={156} />
      <Cone at={[100, 12]} size={3.8} />
      <Cone at={[100, 118]} size={3.8} />
      <Mark from={[22, 16]} to={[22, 114]} bold />
      <Mark from={[178, 16]} to={[178, 114]} bold />
      <Player at={[66, 38]} />
      <Player at={[64, 92]} />
      <Player at={[116, 56]} ball={[8, 2]} />
      <Player team="b" at={[146, 38]} />
      <Player team="b" at={[104, 106]} />
      <Player team="b" at={[84, 64]} />
      <Move pts={[[128, 60], [152, 76], [172, 78]]} />
      <Ball at={[178, 78]} />
      <Tag at={[172, 96]} anchor="end">
        Stop it on the line
      </Tag>
    </Pitch>
  ),

  "three-pass-scrimmage": () => (
    <Pitch>
      <Box cones={false} />
      <Mark from={[100, 12]} to={[100, 118]} dashed={false} />
      <Goal x={14} h={30} side="left" />
      <Goal x={186} h={30} side="right" />
      <Player at={[50, 84]} ball={[7, -3]} />
      <Player at={[84, 44]} />
      <Player at={[118, 86]} />
      <Player at={[150, 48]} />
      <Players team="b" at={[[108, 28], [74, 104], [142, 104], [166, 86]]} />
      <Move kind="pass" pts={[[59, 77], [78, 51]]} />
      <Tag at={[60, 62]} size={8}>
        1
      </Tag>
      <Move kind="pass" pts={[[90, 51], [112, 79]]} />
      <Tag at={[110, 62]} size={8}>
        2
      </Tag>
      <Move kind="pass" pts={[[124, 80], [144, 55]]} />
      <Tag at={[126, 66]} size={8}>
        3
      </Tag>
      <Move kind="pass" pts={[[157, 51], [184, 62]]} />
    </Pitch>
  ),

  "four-goal-game": () => (
    <Pitch>
      <Box cones={false} />
      <Goal x={14} y={36} h={18} side="left" />
      <Goal x={14} y={94} h={18} side="left" />
      <Goal x={186} y={36} h={18} side="right" />
      <Goal x={186} y={94} h={18} side="right" />
      <Player at={[60, 58]} />
      <Player at={[84, 98]} />
      <Player at={[114, 52]} ball={[8, 3]} />
      <Player team="b" at={[146, 44]} />
      <Player team="b" at={[162, 32]} />
      <Player team="b" at={[88, 70]} />
      <Move kind="pass" pts={[[125, 59], [150, 92]]} />
      <Move kind="run" pts={[[92, 101], [142, 101]]} />
      <Move kind="pass" pts={[[158, 97], [184, 95]]} />
      <Tag at={[116, 82]}>Switch!</Tag>
    </Pitch>
  ),

  "long-shot-bonus": () => (
    <Pitch>
      <Box cones={false} />
      <Goal x={14} h={30} side="left" />
      <Goal x={186} h={30} side="right" />
      <Zone x={66} y={12} w={68} h={106} />
      <Mark from={[66, 12]} to={[66, 118]} />
      <Mark from={[134, 12]} to={[134, 118]} />
      <Cone at={[66, 12]} size={3.8} />
      <Cone at={[66, 118]} size={3.8} />
      <Cone at={[134, 12]} size={3.8} />
      <Cone at={[134, 118]} size={3.8} />
      <Tag at={[100, 26]}>Score from here</Tag>
      <Tag at={[100, 35]}>= 2 points</Tag>
      <Players at={[[44, 46], [56, 92], [84, 100]]} />
      <Player at={[110, 64]} ball={[8, 2]} />
      <Players team="b" at={[[152, 40], [158, 92], [96, 52], [124, 98]]} />
      <Move kind="pass" pts={[[122, 67], [184, 68]]} />
    </Pitch>
  ),

  "win-it-and-score": () => (
    <Pitch>
      <Box h={92} cones={false} />
      <Mark from={[100, 12]} to={[100, 104]} dashed={false} />
      <Goal x={14} y={58} h={28} side="left" />
      <Goal x={186} y={58} h={28} side="right" />
      <Player at={[23, 58]} label="K" />
      <Player at={[177, 58]} team="b" label="K" />
      <Player at={[96, 56]} ball={[8, 2]} />
      <Tag at={[96, 45]}>Won it!</Tag>
      <Move pts={[[108, 59], [148, 58]]} />
      <Move kind="pass" pts={[[151, 57], [184, 49]]} />
      <Player at={[82, 68]} team="b" />
      <Players at={[[58, 32], [64, 88], [130, 90]]} />
      <Players team="b" at={[[142, 34], [126, 76]]} />
      <Coach at={[68, 117]} />
      <Shout at={[110, 117]} tail="left">
        “1… 2… 3…”
      </Shout>
    </Pitch>
  ),

  "king-of-the-court": () => (
    <Pitch>
      <Box h={88} />
      <Goal x={14} y={56} h={18} side="left" />
      <Goal x={186} y={56} h={18} side="right" />
      <Tag at={[100, 24]}>Winner stays on</Tag>
      <Players at={[[54, 40], [68, 80]]} />
      <Player at={[94, 56]} ball={[8, 2]} />
      <Players team="b" at={[[148, 40], [134, 78], [120, 42]]} />
      <Move pts={[[106, 60], [142, 58]]} />
      <Players team="c" at={[[62, 116], [77, 116], [92, 116]]} />
      <Balls at={[[105, 118], [112, 113]]} />
      <Tag at={[122, 118.2]} anchor="start">
        Next on
      </Tag>
    </Pitch>
  ),

  "gates-scrimmage": () => (
    <Pitch>
      <Box h={100} />
      <Gate at={[46, 40]} gap={9} />
      <Gate at={[100, 28]} vertical={false} gap={9} />
      <Gate at={[156, 44]} gap={9} />
      <Gate at={[70, 96]} vertical={false} gap={9} />
      <Gate at={[136, 92]} gap={9} />
      <Player at={[84, 60]} ball={[8, 3]} />
      <Player at={[156, 100]} />
      <Player at={[56, 74]} />
      <Players team="b" at={[[112, 52], [124, 104], [72, 34]]} />
      <Move kind="pass" pts={[[96, 67], [148, 96]]} />
      <Move pts={[[162, 93], [168, 72], [156, 44], [142, 34]]} />
      <Tag at={[100, 124]}>Any gate = 1 point</Tag>
    </Pitch>
  ),
};
