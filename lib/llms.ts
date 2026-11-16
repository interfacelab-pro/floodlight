/**
 * The summary AI assistants (ChatGPT, Claude, Perplexity and others) read at /llms.txt.
 * Served by app/llms.txt/route.ts, which adds a line for every article that's live,
 * so new articles are listed on their publish day without anyone editing this file.
 *
 * To change what AI assistants read about the site, edit the text below.
 */
export const LLMS_TEXT = `# Floodlight

> Free youth soccer practice plans for volunteer coaches of U6, U8, U10 and U12 teams. Pick your team's age, how many kids, how long practice is and one skill to work on, and get a timed, ready-to-run practice with field diagrams, the words to say, and easier or harder versions of every drill. No account needed.

Floodlight is built for first-time coaches, usually a parent, with no coaching background. Game formats follow US Soccer's small-sided standards.

## Main pages

- [Practice Plan Builder](https://playfloodlight.com/practice-plan): The main tool. Choose age group (U6, U8, U10, U12), number of players (2 to 24), session length (45, 60 or 75 minutes) and focus (dribbling, passing, shooting, defending, or just have fun). Returns a plan of warm-up, two activities, water breaks, a game and a closing huddle that adds up to exactly the session length, plus a packing list. Coaches can swap any drill, print, share a link or email the plan. "Run it at the field" opens the plan full screen for use during practice: one drill per screen with big text, a timer for each part, and the screen kept awake.
- [Playing time planner](https://playfloodlight.com/playing-time): Free youth soccer substitution planner. Enter player names, players on the field, periods and sub interval; get a fair rotation with a sub card (who comes on and off at each sub), goalkeeper rotation and minutes per player. Presets for U6/U8 4v4, U10 7v7 and U12 9v9. Names stay in the browser.
- [My team](https://playfloodlight.com/my-team): Coaches save their team once (age group, number of kids, practice length, optional player names) on their own device, with no account. The builder, playing-time planner and 8-week season plan then open with those settings. Nothing is sent to Floodlight.
- [First season kit](https://playfloodlight.com/first-season): For brand-new volunteer coaches: a checklist (before the season, before practice one, before game one), a parent welcome email template, a coach's gear list, an 8-week season plan and a game-day routine.
- [For leagues and clubs](https://playfloodlight.com/leagues): How youth soccer leagues can share Floodlight with their volunteer coaches: a copy-and-paste blurb for coach welcome emails and a printable one-page flyer with a QR code (https://playfloodlight.com/leagues/flyer). Contact: hello@playfloodlight.com.
- [Youth soccer gear guide](https://playfloodlight.com/soccer-gear-guide): What players need (shin guards, cleats, socks, the right ball size: size 3 for U6-U8, size 4 for U10-U12, size 5 from U13), what goes in a coach's bag, practice-at-home gear, gift ideas and what to skip. Contains affiliate links.
- [Coaching guides by age](https://playfloodlight.com/guides): Plain-English guides for first-time coaches: [U6](https://playfloodlight.com/guides/how-to-coach-u6-soccer), [U8](https://playfloodlight.com/guides/how-to-coach-u8-soccer), [U10](https://playfloodlight.com/guides/how-to-coach-u10-soccer) and [U12](https://playfloodlight.com/guides/how-to-coach-u12-soccer). Each covers what kids that age are like, what to teach and skip, game format and rules (goalkeepers, ball size, build-out line, heading), a sample practice, game-day tips and common mistakes.
- [Drill library](https://playfloodlight.com/drills): 40 youth soccer drills (warm-ups, skill activities and small-sided games) with filters by age and skill. Each drill has its own page at \`/drills/{slug}\` with ages, minimum players, time, space, equipment, setup, step-by-step rules, what to say, easier/harder versions and a field diagram.
- [Homepage](https://playfloodlight.com/): What Floodlight is, an example plan, what to expect at each age, and answers to common first-time coach questions.
- [Privacy policy](https://playfloodlight.com/policy): Floodlight never collects information about children.

{{ARTICLES}}
## All drills

### Warm-ups

- [Red Light, Green Light](https://playfloodlight.com/drills/red-light-green-light): The playground classic, but every kid has a ball at their feet. Ages U6, U8.
- [Body Part Dribble](https://playfloodlight.com/drills/body-part-dribble): Dribble around, then stop the ball with whatever body part you shout. Ages U6, U8.
- [Copy the Coach](https://playfloodlight.com/drills/copy-the-coach): You do a move with the ball, they copy it. Perfect for the first five minutes. Ages U6.
- [Toe Taps & Tick-Tocks](https://playfloodlight.com/drills/toe-taps-and-tick-tocks): Quick ball-mastery circuit that wakes up both feet. Ages U8, U10, U12.
- [Ball Tag](https://playfloodlight.com/drills/ball-tag): Tag, but everyone being chased is dribbling a ball. Ages U6, U8, U10.
- [Hungry Hippos](https://playfloodlight.com/drills/hungry-hippos): Teams race to steal balls from the middle and dribble them home. Ages U6, U8.
- [Partner Passing](https://playfloodlight.com/drills/pairs-passing-warmup): Partners pass back and forth to get the first good touches in. Ages U8, U10, U12.
- [Pass & Follow Square](https://playfloodlight.com/drills/pass-and-follow): Pass to the next cone, then run where you passed. Ages U10, U12.
- [Moving Warm-Up](https://playfloodlight.com/drills/dynamic-warmup): Skips, side shuffles and jogs with the ball. Gets bodies ready at any age. Ages U10, U12.
- [Juggling Challenge](https://playfloodlight.com/drills/juggling-challenge): Everyone tries to beat their own keepy-uppy record. Ages U10, U12.
- [Rondo 4v1](https://playfloodlight.com/drills/rondo-4v1): Four players keep the ball from one defender in the middle. Ages U10, U12.

### Skill activities

- [Sharks & Minnows](https://playfloodlight.com/drills/sharks-and-minnows): Minnows dribble across while the sharks try to kick their balls out. Ages U6, U8, U10.
- [Gates Dribbling](https://playfloodlight.com/drills/gates-dribbling): Dribble through as many little cone gates as you can in 60 seconds. Ages U6, U8, U10.
- [Pirate Ship](https://playfloodlight.com/drills/pirate-ship): Protect your treasure (the ball) from the pirate coach. Ages U6, U8.
- [Dribble Relay Race](https://playfloodlight.com/drills/dribble-relay): Short relay races with a ball. Small teams so nobody waits long. Ages U6, U8.
- [Clean Your Room](https://playfloodlight.com/drills/clean-your-room): Two teams kick balls into the other team's "room" until the whistle. Ages U6, U8.
- [Hit the Coach](https://playfloodlight.com/drills/hit-the-coach): Kids pass the ball to hit the coach's feet while you run around. Ages U6, U8.
- [Knock Down the Cones](https://playfloodlight.com/drills/knock-down-the-cones): Teams shoot at tall cones or balls on cones in the middle. Ages U6, U8, U10.
- [Defend the Castle](https://playfloodlight.com/drills/defend-the-castle): Attackers shoot at a cone "castle" while a defender protects it. Ages U6, U8.
- [Steal the Bacon](https://playfloodlight.com/drills/steal-the-bacon): Call a number, two players race out and battle to score. Ages U6, U8, U10.
- [1v1 to the End Line](https://playfloodlight.com/drills/one-v-one-to-line): Attacker tries to dribble across the defender's line. Ages U8, U10, U12.
- [Turn & Burn](https://playfloodlight.com/drills/turn-and-burn): Learn two turns, then race to use them under pressure. Ages U8, U10, U12.
- [Passing Through Gates](https://playfloodlight.com/drills/gates-passing): Partners score by passing to each other through cone gates. Ages U8, U10, U12.
- [Keep Away 4v2](https://playfloodlight.com/drills/keep-away-4v2): Four attackers keep the ball from two defenders in a box. Ages U8, U10, U12.
- [Rondo 5v2](https://playfloodlight.com/drills/rondo-5v2): Five players on the outside keep the ball from two hunters in the middle. Ages U10, U12.
- [Triangle Passing](https://playfloodlight.com/drills/triangle-passing): Groups of three pass and move around a triangle of cones. Ages U10, U12.
- [End Zone Game](https://playfloodlight.com/drills/end-zone-game): Score by passing to a teammate who is running into the end zone. Ages U8, U10, U12.
- [1v1 to Goal](https://playfloodlight.com/drills/one-v-one-to-goal): Attacker vs defender, race to get a shot off. Ages U8, U10, U12.
- [Two-Touch Finishing](https://playfloodlight.com/drills/two-touch-finishing): Take a touch out of your feet, then shoot. Fast reps, short lines. Ages U10, U12.
- [World Cup](https://playfloodlight.com/drills/world-cup-game): Pairs pick a country and battle around one goal. Score to stay in. Ages U8, U10, U12.
- [2v1 Attack](https://playfloodlight.com/drills/two-v-one-attack): Two attackers vs one defender. Pass or dribble? Ages U10, U12.
- [Defending Channel](https://playfloodlight.com/drills/one-v-one-defending-channel): Teach defenders to get low, sideways on, and patient. Ages U10, U12.

### Games

- [Classic Scrimmage](https://playfloodlight.com/drills/classic-scrimmage): A real game in your age group's format. Let them play. Ages U6, U8, U10, U12.
- [Dribble In to Score](https://playfloodlight.com/drills/dribble-in-to-score): No goals. Score by stopping the ball on the other team's end line. Ages U6, U8, U10.
- [Three-Pass Scrimmage](https://playfloodlight.com/drills/three-pass-scrimmage): A normal game, but a goal only counts after three passes. Ages U10, U12.
- [Four Goal Game](https://playfloodlight.com/drills/four-goal-game): Each team attacks two small goals and defends two. Switch the play! Ages U8, U10, U12.
- [Long-Shot Bonus Game](https://playfloodlight.com/drills/long-shot-bonus): A scrimmage where shots from outside a cone line are worth double. Ages U8, U10, U12.
- [Win It & Score](https://playfloodlight.com/drills/win-it-and-score): Win the ball back and score within 10 seconds for a double goal. Ages U10, U12.
- [King of the Court](https://playfloodlight.com/drills/king-of-the-court): Three small teams, quick games. Winner stays on. Ages U6, U8, U10, U12.
- [Gates Scrimmage](https://playfloodlight.com/drills/gates-scrimmage): Score by dribbling or passing through any of the cone gates on the field. Ages U8, U10.

## Link straight to a plan

The builder reads its settings from the address, so you can link to a starting point:

- \`https://playfloodlight.com/practice-plan?age=u6\` (also \`u8\`, \`u10\`, \`u12\`)
- \`https://playfloodlight.com/practice-plan?age=u10&players=12&length=75&focus=passing\`

## Quick facts for coaches

- Practice length: about 45 minutes for U6; 60 to 75 minutes for U8 to U12.
- Game format: U6 3v3 or 4v4, U8 4v4 (no goalkeepers); U10 7v7, U12 9v9 (with goalkeepers).
- Ball size: size 3 for U6 and U8, size 4 for U10 and U12.
- A good practice shape at every age: warm-up with a ball, two short activities on one skill, a real game, a huddle. Keep explanations under 30 seconds and avoid drills where kids wait in lines.
`;
