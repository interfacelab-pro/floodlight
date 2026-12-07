// Short "sideline" wording for every drill, used only on the Season Pack drill cards.
// The website keeps the full wording in lib/coaching/drills.ts. These are written to be read in
// a glance mid-practice: the drawing shows the setup, so the words only say what to do.
// buildCheck() fails the pack build if a drill is missing here or any line runs too long.
import { DRILLS } from "@/lib/coaching/drills";

export interface Sideline {
  /** What the game is, in one line. */
  sum: string;
  /** Space first, then kit. Short chips, not sentences. */
  gear: string[];
  /** Up to three things to do, in order. */
  steps: string[];
  /** The one thing to shout. */
  say: string;
  easier: string;
  harder: string;
}

export const LIMITS = {
  sum: 9,
  gearItems: 4,
  gear: 4,
  steps: 3,
  step: 10,
  say: 6,
  adjust: 7,
} as const;

export const SIDELINE: Record<string, Sideline> = {
  "red-light-green-light": {
    sum: "The playground game, with a ball at every foot.",
    gear: ["20 × 20 yd", "1 ball each", "4 cones"],
    steps: [
      "“Green light!” Everyone dribbles toward you.",
      "“Red light!” Foot on the ball. Freeze.",
      "Ball still rolling? Three steps back.",
    ],
    say: "Small touches, eyes up!",
    easier: "Stop it with any body part.",
    harder: "Add “yellow light”: slow-motion dribbling.",
  },
  "body-part-dribble": {
    sum: "Stop the ball with whatever body part you shout.",
    gear: ["15 × 15 yd", "1 ball each", "4 cones"],
    steps: [
      "Everyone dribbles anywhere in the square.",
      "Shout a body part: “Knee!” “Elbow!” “Bottom!”",
      "Last one to stop it does a silly dance.",
    ],
    say: "Little taps, find empty space!",
    easier: "Only foot, knee and hand.",
    harder: "Call two body parts at once.",
  },
  "copy-the-coach": {
    sum: "You do a move. They copy it.",
    gear: ["15 × 15 yd", "1 ball each", "4 cones"],
    steps: [
      "Show a move: toe taps, side rolls, step-overs.",
      "Everyone copies you for 20 seconds.",
      "Dribble until “Freeze!”, then show the next move.",
    ],
    say: "Gentle taps. Use both feet!",
    easier: "Do the moves standing still.",
    harder: "Let a player lead the moves.",
  },
  "toe-taps-and-tick-tocks": {
    sum: "A quick ball-control circuit for both feet.",
    gear: ["15 × 15 yd", "1 ball each", "4 cones"],
    steps: [
      "Toe taps on top of the ball, 30 seconds.",
      "Tick-tocks between both insides, 30 seconds.",
      "Sole rolls across your body, then free dribble.",
    ],
    say: "Light touches, quick feet!",
    easier: "Go slower, arms out for balance.",
    harder: "Eyes on you, not the ball.",
  },
  "ball-tag": {
    sum: "Tag, but everyone being chased dribbles a ball.",
    gear: ["20 × 20 yd", "1 ball each", "2 pinnies", "4 cones"],
    steps: [
      "Two taggers hold a pinnie. No ball.",
      "Tagged? Swap: take the pinnie, give your ball.",
      "Play 60-second rounds, then pick new taggers.",
    ],
    say: "Ball close, change direction!",
    easier: "One tagger, bigger square.",
    harder: "Three taggers, smaller square.",
  },
  "hungry-hippos": {
    sum: "Teams race to dribble balls home from the middle.",
    gear: ["20 × 20 yd", "10+ balls", "4 cones"],
    steps: [
      "Balls in the middle, one group in each corner.",
      "On “Go!”, hippos take turns dribbling balls home.",
      "Middle empty? Steal from others. Most balls wins.",
    ],
    say: "Feet only. Dribble, don't kick!",
    easier: "Two groups, no stealing.",
    harder: "Weaker foot only.",
  },
  "pairs-passing-warmup": {
    sum: "Partners pass back and forth to warm up.",
    gear: ["8–10 yd apart", "1 ball per pair", "2 cones per pair"],
    steps: [
      "Inside-foot pass. Partner stops it, passes back.",
      "Switch feet every minute.",
      "Then: one touch to set up, one to pass.",
    ],
    say: "Ankle locked, pass to feet.",
    easier: "Cones closer, take any touches.",
    harder: "One-touch only. Count in a row.",
  },
  "pass-and-follow": {
    sum: "Pass to the next cone, then run after it.",
    gear: ["12 × 12 yd", "2 balls", "4 cones"],
    steps: [
      "1–3 players per cone. Two corners start with balls.",
      "Pass clockwise, then follow your pass.",
      "Change direction every 2 minutes.",
    ],
    say: "Pass, then move! Call names.",
    easier: "Use one ball only.",
    harder: "Three balls, two touches each.",
  },
  "dynamic-warmup": {
    sum: "Skips, shuffles and dribbles to wake bodies up.",
    gear: ["20 yd lanes", "1 ball each", "4 cones"],
    steps: [
      "Jog across and back.",
      "High knees, butt kicks, side shuffles, skips.",
      "Dribble across right foot only, back left only.",
    ],
    say: "Arms moving, stay light!",
    easier: "Fewer moves, more jogging.",
    harder: "Sprint the last 5 yards.",
  },
  "juggling-challenge": {
    sum: "Everyone tries to beat their own juggling record.",
    gear: ["Any space", "1 ball each"],
    steps: [
      "Drop it, kick it up once, catch. That's one.",
      "Then two kicks before catching, then three.",
      "Last minute: count out loud for a personal best.",
    ],
    say: "Toe pointed, ankle locked.",
    easier: "One bounce between kicks.",
    harder: "Alternate feet, or add thighs.",
  },
  "rondo-4v1": {
    sum: "Four players keep the ball from one defender.",
    gear: ["Groups of 5", "8 × 8 yd box", "1 ball each group"],
    steps: [
      "Four on the edges pass. One defender hunts.",
      "Defender touches it? The passer goes in.",
      "Ten passes is a point. Swap every minute.",
    ],
    say: "Move to help the passer.",
    easier: "Bigger box, three touches.",
    harder: "Two-touch, then one-touch.",
  },
  "sharks-and-minnows": {
    sum: "Minnows dribble across. Sharks kick their balls out.",
    gear: ["25 × 20 yd", "1 ball each", "4 cones", "Shark pinnies"],
    steps: [
      "On “Swim!”, minnows dribble to the other end.",
      "Sharks try to kick balls out of the square.",
      "Lose your ball? You're a shark too.",
    ],
    say: "Shark near? Keep it close!",
    easier: "Sharks walk.",
    harder: "Cross through a middle cone gate.",
  },
  "gates-dribbling": {
    sum: "Dribble through as many cone gates as you can.",
    gear: ["25 × 25 yd", "1 ball each", "12–16 cones"],
    steps: [
      "Dribble through gates for 60 seconds. Count!",
      "The same gate twice in a row doesn't count.",
      "Rest 30 seconds, then beat your score.",
    ],
    say: "Eyes up, find an open gate!",
    easier: "Wider gates, repeats allowed.",
    harder: "Add a defender who blocks gates.",
  },
  "pirate-ship": {
    sum: "Kids protect their treasure from you, the pirate.",
    gear: ["20 × 20 yd", "1 ball each", "4 cones"],
    steps: [
      "Kids dribble in the ship. You slowly steal treasure.",
      "Ball kicked out? Fetch it, 5 toe taps, rejoin.",
      "Be dramatic, not fast. Let them win often.",
    ],
    say: "Hide the treasure with your body!",
    easier: "The pirate hops on one leg.",
    harder: "More pirates, smaller ship.",
  },
  "dribble-relay": {
    sum: "Short relay races with a ball, small teams.",
    gear: ["15 yd lanes", "1 ball per team", "2 cones per team"],
    steps: [
      "Teams of 2–3. Around the far cone and back.",
      "Stop the ball for the next teammate.",
      "Everyone done? Sit down. Change feet each race.",
    ],
    say: "Stop it, don't kick it!",
    easier: "Shorter lanes, any part of the foot.",
    harder: "Weave three cones on the way out.",
  },
  "clean-your-room": {
    sum: "Kick balls into the other team's room.",
    gear: ["30 × 20 yd, split", "10+ balls", "6 cones"],
    steps: [
      "One team per half. Balls everywhere.",
      "On “Go!”, kick balls low into their room.",
      "On “Stop!”, freeze. Fewest balls wins.",
    ],
    say: "Inside of the foot, aim low!",
    easier: "Any kind of kick.",
    harder: "Balls must go through a middle gate.",
  },
  "hit-the-coach": {
    sum: "Kids pass to hit your shoes while you move.",
    gear: ["20 × 20 yd", "1 ball each", "4 cones"],
    steps: [
      "Kids dribble close, then pass at your shoes.",
      "Every hit is a point. Act very upset.",
      "Keep walking. After 2 minutes, a kid's the target.",
    ],
    say: "Get close, then pass!",
    easier: "Stand still.",
    harder: "Only weaker-foot hits count.",
  },
  "knock-down-the-cones": {
    sum: "Teams shoot to knock down targets in the middle.",
    gear: ["20 × 15 yd", "1 ball each", "6–10 tall cones"],
    steps: [
      "A row of targets, one team on each side.",
      "Shoot from your line, 6–10 yards out.",
      "All down? Count, reset, move the line back.",
    ],
    say: "Plant foot next to the ball.",
    easier: "Move the line closer.",
    harder: "Weaker foot only.",
  },
  "defend-the-castle": {
    sum: "Attackers knock down a castle. One defender guards it.",
    gear: ["15 × 15 yd", "1 ball per attacker", "1 tall cone", "4 cones"],
    steps: [
      "A tall cone castle in a circle. One defender inside.",
      "Attackers pass from outside to knock it down.",
      "Castle falls? Whoever hit it defends next.",
    ],
    say: "Move the ball, find a gap!",
    easier: "Make the circle bigger.",
    harder: "Two castles, one defender.",
  },
  "steal-the-bacon": {
    sum: "Call a number. Two players race out and battle.",
    gear: ["25 × 20 yd", "2 small goals", "1 ball + spares"],
    steps: [
      "Teams on opposite sides. Give everyone a number.",
      "Call a number. Both run out. Win it, score.",
      "Call two numbers, or “Everyone!” to finish.",
    ],
    say: "First to the ball, then shoot!",
    easier: "Score through wide cone gates.",
    harder: "Two numbers, two balls.",
  },
  "one-v-one-to-line": {
    sum: "Beat the defender to their end line.",
    gear: ["15 × 10 yd channels", "1 ball per pair", "4 cones each"],
    steps: [
      "Defender passes to the attacker, then steps up.",
      "Attacker scores by stopping it on the far line.",
      "Defender wins it? They attack. Swap every go.",
    ],
    say: "Fake one way, go the other!",
    easier: "Wider channel, defender starts late.",
    harder: "Narrower channel, 6 seconds to score.",
  },
  "turn-and-burn": {
    sum: "Learn two turns, then race with them.",
    gear: ["15 yd lanes", "1 ball each", "2 cones per lane"],
    steps: [
      "Show the pull-back and the inside hook.",
      "Dribble to the far cone, turn, sprint back.",
      "Race: first back after three turns wins.",
    ],
    say: "Slow to turn, then explode!",
    easier: "Pull-back only, walking pace.",
    harder: "A defender chases from the far cone.",
  },
  "gates-passing": {
    sum: "Partners score by passing through cone gates.",
    gear: ["25 × 25 yd", "1 ball per pair", "12–16 cones"],
    steps: [
      "Pass to your partner through a gate: 1 point.",
      "Move to a new gate. No repeats in a row.",
      "60-second rounds. Count points out loud.",
    ],
    say: "Talk: which gate next?",
    easier: "Bigger gates, longer rounds.",
    harder: "Add two defenders.",
  },
  "keep-away-4v2": {
    sum: "Four attackers keep the ball from two defenders.",
    gear: ["Groups of 6", "15 × 15 yd box", "1 ball", "Pinnies"],
    steps: [
      "Four pass anywhere in the box. Two defend.",
      "Five passes in a row is a point.",
      "Defenders win it? Swap with the two who lost it.",
    ],
    say: "Spread out, make it big!",
    easier: "Play 4 v 1.",
    harder: "Two-touch only.",
  },
  "rondo-5v2": {
    sum: "Five keep the ball from two hunters.",
    gear: ["Groups of 7", "12 × 12 yd box", "1 ball", "Pinnies"],
    steps: [
      "Five on the edges pass. Two defenders hunt.",
      "A pass between the two defenders counts double.",
      "Defender wins it? The two who lost it go in.",
    ],
    say: "Check your shoulder first.",
    easier: "Make the box bigger.",
    harder: "Two-touch, then one-touch.",
  },
  "triangle-passing": {
    sum: "Groups of three pass and move around a triangle.",
    gear: ["Groups of 3", "10 yd triangle", "3 cones each", "1 ball each"],
    steps: [
      "Pass to the next cone, then follow your pass.",
      "Receive on your back foot, facing the next cone.",
      "Change direction every minute.",
    ],
    say: "Open up before it arrives.",
    easier: "Stay at your cone.",
    harder: "One-touch, and call their name.",
  },
  "end-zone-game": {
    sum: "Score with a pass into the end zone.",
    gear: ["30 × 20 yd", "5 yd end zones", "8 cones", "1 ball, pinnies"],
    steps: [
      "Two teams, no keepers. First to 5 wins.",
      "Score: a teammate controls your pass in the zone.",
      "No waiting in the zone. Run onto the pass.",
    ],
    say: "Look forward first!",
    easier: "One player may wait in the zone.",
    harder: "Three touches max each.",
  },
  "one-v-one-to-goal": {
    sum: "Attacker vs defender. Race to get a shot off.",
    gear: ["20 × 15 yd", "1 goal", "Spare balls", "4 cones"],
    steps: [
      "Attackers 20 yards out. Defenders beside the goal.",
      "Defender passes out, then runs to defend.",
      "Attacker tries to score. Then swap lines.",
    ],
    say: "Go fast, shoot early!",
    easier: "Defender starts behind the attacker.",
    harder: "5 seconds to shoot.",
  },
  "two-touch-finishing": {
    sum: "One touch out of your feet, then shoot.",
    gear: ["18 yd from goal", "1–2 goals", "Lots of balls", "2 cones"],
    steps: [
      "Line up 18 yards out. You pass from the side.",
      "Touch it sideways, shoot with the second touch.",
      "After 5 minutes, pass from the other side.",
    ],
    say: "Low and in the corners!",
    easier: "As many touches as needed.",
    harder: "A defender chases from behind.",
  },
  "world-cup-game": {
    sum: "Pairs battle around one goal. Score to stay in.",
    gear: ["Half a field", "1 goal", "Lots of balls"],
    steps: [
      "Pairs pick a country. Throw a ball in.",
      "Score and you're through. Wait on the side.",
      "Last pair to score is out. Play to a champion.",
    ],
    say: "Work with your partner!",
    easier: "Nobody's out. Just count goals.",
    harder: "Weaker-foot goals only.",
  },
  "two-v-one-attack": {
    sum: "Two attackers vs one defender. Pass or dribble?",
    gear: ["25 × 20 yd", "1 goal", "Balls", "Pinnies"],
    steps: [
      "Two attacker lines 25 yards out. Defenders by goal.",
      "Defender passes out, steps up. Go 2v1!",
      "Defender wins it? Dribble over halfway. Rotate.",
    ],
    say: "Defender comes? Pass. If not, go!",
    easier: "Defender starts 3 seconds late.",
    harder: "A second defender joins after 3 seconds.",
  },
  "one-v-one-defending-channel": {
    sum: "Defenders learn to get low, side-on and patient.",
    gear: ["20 × 8 yd channels", "1 ball per pair", "4 cones each"],
    steps: [
      "Show it: knees bent, side-on, arm's length away.",
      "Attacker dribbles at the defender to the far line.",
      "Defender slows them and pushes wide. Then swap.",
    ],
    say: "Get low. Don't dive in!",
    easier: "Attacker walks. Practice the stance.",
    harder: "Defender must win the ball.",
  },
  "classic-scrimmage": {
    sum: "A real game in your age format. Just play.",
    gear: ["Your field", "2 goals", "1 ball", "Pinnies"],
    steps: [
      "Even teams. Extra kids? Run two games.",
      "Coach less, cheer more. Rotate positions.",
      "Freeze once, at most, to show today's skill.",
    ],
    say: "What did we practice today?",
    easier: "Bigger goals, smaller field.",
    harder: "Smaller goals, or a touch limit.",
  },
  "dribble-in-to-score": {
    sum: "No goals. Stop the ball on their end line.",
    gear: ["30 × 20 yd", "6 cones", "1 ball", "Pinnies"],
    steps: [
      "Two teams, no keepers.",
      "Score: dribble over their line and stop it.",
      "Pass anytime, but you must dribble to score.",
    ],
    say: "Be brave, take them on!",
    easier: "Make the field wider.",
    harder: "Score only through end-line gates.",
  },
  "three-pass-scrimmage": {
    sum: "A normal game, but goals need three passes first.",
    gear: ["Your field", "2 goals", "1 ball", "Pinnies"],
    steps: [
      "Three passes in a row before a goal counts.",
      "Count passes out loud. Five passes: 2 goals.",
      "Last 5 minutes: drop the rule. Do they still pass?",
    ],
    say: "Count them out!",
    easier: "Two passes.",
    harder: "Everyone touches it before scoring.",
  },
  "four-goal-game": {
    sum: "Attack two small goals, defend two. Switch play!",
    gear: ["30 × 25 yd", "4 small goals", "1 ball", "Pinnies"],
    steps: [
      "Two small goals at each end. No keepers.",
      "Score in either goal at the far end.",
      "A goal after switching sides counts double.",
    ],
    say: "Where's the open goal?",
    easier: "Bigger goals.",
    harder: "Goals only from a pass.",
  },
  "long-shot-bonus": {
    sum: "Shots from outside the cone line count double.",
    gear: ["Your field", "2 goals", "4 cones", "1 ball, pinnies"],
    steps: [
      "Mark a line 15 yards from each goal.",
      "Goals from outside the line count 2.",
      "Keeper saves count 1 for their team.",
    ],
    say: "See the goal? Shoot!",
    easier: "Move the line closer.",
    harder: "Only first-time shots get the bonus.",
  },
  "win-it-and-score": {
    sum: "Win it back and score within 10 seconds: double.",
    gear: ["Your field", "2 goals", "1 ball", "Pinnies"],
    steps: [
      "Play a normal game with keepers.",
      "A team wins the ball? Count out loud to 10.",
      "Score before 10 and it counts double.",
    ],
    say: "Lost it? Win it back NOW!",
    easier: "Count to 15.",
    harder: "Count to 6.",
  },
  "king-of-the-court": {
    sum: "Three small teams, quick games. Winner stays on.",
    gear: ["25 × 20 yd", "2 small goals", "1 ball", "3 pinnie colors"],
    steps: [
      "Two teams play. The third collects balls.",
      "First goal or 2 minutes ends the game.",
      "Winner stays. A draw? Longest-on team goes off.",
    ],
    say: "Score first and stay on!",
    easier: "Rotate every 2 minutes, no winners.",
    harder: "Winners defend a smaller goal.",
  },
  "gates-scrimmage": {
    sum: "Score by dribbling or passing through any gate.",
    gear: ["30 × 30 yd", "10–12 cones", "1 ball", "Pinnies"],
    steps: [
      "Scatter 5–6 gates. Two teams, no goals.",
      "Dribble or pass through any gate to score.",
      "The same gate twice in a row doesn't count.",
    ],
    say: "Look for the open gate!",
    easier: "Wider gates.",
    harder: "Score by passing only.",
  },
};

/** Words a reader has to take in. Symbols like × and – don't count. */
export const words = (s: string) =>
  s.split(/\s+/).filter((t) => /[A-Za-z0-9]/.test(t)).length;

export const sidelineWords = (s: Sideline) =>
  words(s.sum) +
  s.gear.reduce((a, g) => a + words(g), 0) +
  s.steps.reduce((a, t) => a + words(t), 0) +
  words(s.say) +
  words(s.easier) +
  words(s.harder);

/** Throws if a drill has no sideline version or any line breaks the limits. */
export function buildCheck() {
  const problems: string[] = [];
  for (const d of DRILLS) {
    const s = SIDELINE[d.slug];
    if (!s) {
      problems.push(`${d.slug}: no sideline version`);
      continue;
    }
    const over = (what: string, text: string, max: number) => {
      if (words(text) > max)
        problems.push(`${d.slug} ${what}: ${words(text)} words (max ${max}): ${text}`);
    };
    over("sum", s.sum, LIMITS.sum);
    if (s.gear.length > LIMITS.gearItems) problems.push(`${d.slug}: ${s.gear.length} gear items`);
    s.gear.forEach((g) => over("gear", g, LIMITS.gear));
    if (s.steps.length > LIMITS.steps) problems.push(`${d.slug}: ${s.steps.length} steps`);
    s.steps.forEach((t, i) => over(`step ${i + 1}`, t, LIMITS.step));
    over("say", s.say, LIMITS.say);
    over("easier", s.easier, LIMITS.adjust);
    over("harder", s.harder, LIMITS.adjust);
  }
  for (const slug of Object.keys(SIDELINE))
    if (!DRILLS.some((d) => d.slug === slug)) problems.push(`${slug}: not a drill`);
  if (problems.length) throw new Error(`Sideline text problems:\n${problems.join("\n")}`);
}
