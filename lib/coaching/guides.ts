import type { StaticImageData } from "next/image";
import type { Age, Focus } from "./types";
import type { Faq } from "./faq";
import u6Photo from "@/public/photos/guides/guide-u6.webp";
import u8Photo from "@/public/photos/guides/guide-u8.webp";
import u10Photo from "@/public/photos/guides/guide-u10.webp";
import u12Photo from "@/public/photos/guides/guide-u12.webp";

/**
 * Age-group coaching guides (/guides/how-to-coach-u8-soccer etc.).
 * Written for a parent who has just volunteered. Facts about formats, ball sizes
 * and heading follow US Soccer guidance; anything leagues decide is marked as such.
 */
export interface Guide {
  age: Age;
  slug: string;
  /** Page title (Google shows ~60 characters) */
  title: string;
  description: string;
  /** Shown on its card, at the top of its page and when the link is shared. Free Unsplash photos, graded by scripts/grade-photos.mjs. */
  photo: {
    src: StaticImageData;
    /** The 1200 × 630 link-preview crop */
    share: string;
    alt: string;
    credit: string;
    creditUrl: string;
    /** Focus point (x y) that keeps the kids in frame at every crop. Keep in step with scripts/grade-photos.mjs. */
    focus: string;
  };
  /** Opening paragraph: the direct answer to "how do I coach U8 soccer?" */
  quickAnswer: string;
  /** Recommended practice length for the builder link */
  practiceLength: 45 | 60 | 75;
  focus: Focus;
  facts: { label: string; value: string }[];
  whatTheyreLike: string[];
  workOn: { title: string; body: string }[];
  skip: string[];
  gameDay: string[];
  mistakes: { title: string; body: string }[];
  faqs: Faq[];
}

const LEAGUE_NOTE = "Leagues set the exact rules, so check yours.";

export const GUIDES: Guide[] = [
  // ───────────────────────────────── U6 ─────────────────────────────────
  {
    age: "u6",
    slug: "how-to-coach-u6-soccer",
    photo: {
      src: u6Photo,
      share: "/photos/guides/guide-u6-share.jpg",
      alt: "A bunch of four- and five-year-olds chasing the ball together in a game on grass",
      credit: "Debra Brewster",
      creditUrl: "https://unsplash.com/photos/AvGIpReokFM",
      focus: "45% 55%",
    },
    title: "How to Coach U6 Soccer: A First-Time Coach's Guide",
    description:
      "Coaching 4 and 5 year olds? How long U6 practice should be, what to work on, how games work (3v3 or 4v4, no goalkeepers), and the mistakes new coaches make.",
    quickAnswer:
      "To coach U6 soccer, keep practice to about 45 minutes, give every child their own ball, and play games instead of drills. Four- and five-year-olds play 3v3 or 4v4 with no goalkeepers, on a small field with a size 3 ball. You're not teaching positions or passing yet. Your whole job is to make them love having a ball at their feet.",
    practiceLength: 45,
    focus: "fun",
    facts: [
      { label: "Ages", value: "4 and 5" },
      { label: "Game format", value: "3v3 or 4v4" },
      { label: "Goalkeepers", value: "None" },
      { label: "Ball", value: "Size 3" },
      { label: "Field", value: "About 25 × 15 yards" },
      { label: "Practice", value: "About 45 minutes" },
    ],
    whatTheyreLike: [
      "They focus for a few minutes at a time. A game holds them; an explanation doesn't.",
      "Everyone chases the ball in one big bunch (coaches call it \"beehive\" soccer). That's normal at this age, not a problem to fix.",
      "Most of them think of it as \"my ball\". Sharing and passing make little sense yet.",
      "They love stories and pretending: sharks, pirates, monsters, ice cream.",
      "Tears, untied laces, bathroom trips and a sudden interest in a dandelion are all part of practice.",
    ],
    workOn: [
      { title: "Dribbling with the ball close", body: "Lots of small touches while moving around. If every child has a ball, they'll get hundreds of touches in one practice." },
      { title: "Stopping the ball", body: "Sole of the foot on top. It's the first piece of control, and it's in half the games they'll love." },
      { title: "Kicking toward a goal", body: "Any goal, any kick. Scoring is the reward that keeps them coming back." },
      { title: "Start, stop and change direction", body: "Freeze games and tag games build balance and coordination without anyone noticing they're \"training\"." },
    ],
    skip: ["Positions", "Passing drills", "Laps or fitness running", "Lines where kids wait their turn", "Long talks in a circle"],
    gameDay: [
      "Give everyone equal playing time. At this age, minutes matter more than results.",
      "Don't assign positions. The beehive is fine. Cheer anyone who comes out of it with the ball.",
      "Pick one or two simple things to shout, like \"Go, go, go!\" and \"Big kick to the goal!\" Leave it at that.",
      "Many U6 leagues don't keep official scores or standings. Kids will still count goals, and that's fine.",
      "Bring snacks and water, a spare ball and a small first-aid kit.",
    ],
    mistakes: [
      { title: "Talking too long", body: "If you've explained for more than 30 seconds, they've stopped listening. Show them and say \"Go!\"" },
      { title: "Lines", body: "One ball and a line of seven kids means each child touches the ball for a few seconds per minute. Give everyone a ball." },
      { title: "Too many rules", body: "One rule per game. Add a second only when the first is easy." },
      { title: "Expecting passing", body: "Kids pass when they can see a teammate in a better spot. That comes later. Celebrate brave dribbling now." },
    ],
    faqs: [
      { q: "How long should U6 soccer practice be?", a: "About 45 minutes. Four- and five-year-olds tire and lose focus quickly, so a short, busy practice works better than a long one. Most U6 teams practice once a week." },
      { q: "Should 5-year-olds play positions in soccer?", a: "No. At U6, every player should attack and defend, and the whole team chasing the ball is normal. Positions start to make sense around U9 and U10." },
      { q: "Do U6 soccer games have goalkeepers?", a: `No. US Soccer's small-sided standards have no goalkeepers in 4v4, and U6 games are 3v3 or 4v4. ${LEAGUE_NOTE}` },
      { q: "What size soccer ball do U6 players use?", a: "Size 3. It's smaller and lighter than an adult ball, so young players can control and kick it." },
      { q: "What do I do if a child won't join in or starts crying?", a: "Let them watch from close by and invite them into the next game, often as your helper (\"Can you be my shark?\"). Don't force it. Most kids join in once they see everyone else laughing." },
    ],
  },

  // ───────────────────────────────── U8 ─────────────────────────────────
  {
    age: "u8",
    slug: "how-to-coach-u8-soccer",
    photo: {
      src: u8Photo,
      share: "/photos/guides/guide-u8-share.jpg",
      alt: "A young girl dribbling a blue soccer ball across a grass field during a game",
      credit: "Quilia",
      creditUrl: "https://unsplash.com/photos/O6YH7VuZT_A",
      focus: "50% 55%",
    },
    title: "How to Coach U8 Soccer: A First-Time Coach's Guide",
    description:
      "Coaching 6 and 7 year olds? How long U8 practice should be, what to teach (dribbling first), how 4v4 games work with no goalkeepers, and game-day tips.",
    quickAnswer:
      "To coach U8 soccer, run a 60-minute practice built around games where every child has a ball, and focus on brave dribbling, turning and shooting. Six- and seven-year-olds play 4v4 with no goalkeepers and a size 3 ball. Passing starts to appear, but don't force it. Kids who can keep the ball will pass when they look up and see a teammate.",
    practiceLength: 60,
    focus: "dribbling",
    facts: [
      { label: "Ages", value: "6 and 7" },
      { label: "Game format", value: "4v4" },
      { label: "Goalkeepers", value: "None" },
      { label: "Ball", value: "Size 3" },
      { label: "Field", value: "About 30 × 20 yards" },
      { label: "Practice", value: "About 60 minutes" },
    ],
    whatTheyreLike: [
      "They can follow one simple rule at a time, and they want to know who won.",
      "They're starting to notice teammates, but most still chase the ball.",
      "Confidence can swing fast. A lost ball can feel like a disaster to a seven-year-old.",
      "They copy what they see. Showing them a move works far better than describing it.",
      "Energy comes in bursts. Short games with quick water breaks keep things moving.",
    ],
    workOn: [
      { title: "1v1 dribbling", body: "Taking players on is the most important skill at this age. Praise kids who try to beat someone, even when they lose the ball." },
      { title: "Turns and changes of direction", body: "A simple turn (pull-back, inside hook) gets them out of trouble. Teach one, then play a game where they need it." },
      { title: "Shooting", body: "Lots of shots in small games. Tell them to look at the goal before they shoot." },
      { title: "Looking up", body: "Freeze games and \"call the color\" games teach them to see the field, which is where passing starts." },
    ],
    skip: ["Fixed positions", "Passing patterns without defenders", "Laps", "Lines", "Lectures about tactics"],
    gameDay: [
      "Play everyone equal minutes and let them try every part of the field.",
      "Don't yell \"Pass!\" at a child who's dribbling. You'll teach them to get rid of the ball instead of keeping it.",
      "Before the game, give one simple goal, like \"Try a move to beat someone.\" Praise that afterwards, whatever the score.",
      "There are no goalkeepers in 4v4, so nobody gets stuck in goal.",
      "At halftime: water, a snack, one encouraging sentence. That's plenty.",
    ],
    mistakes: [
      { title: "Teaching passing too early", body: "Kids who are told to pass learn to kick the ball away. Kids who are allowed to dribble learn to keep it, then pass with purpose." },
      { title: "Scrimmage for the whole practice", body: "Some free play is great, but a 4v4 game with 12 kids means most of them barely touch the ball. Split into two small games." },
      { title: "Same kids, same roles", body: "Let the quiet kids attack and the fast kids defend sometimes. U8 is too early to label anyone." },
      { title: "Coaching from the sideline", body: "A running commentary overwhelms them. Pick one thing, say it once, and let them play." },
    ],
    faqs: [
      { q: "How long should U8 soccer practice be?", a: "About 60 minutes. That's long enough for a warm-up, two short activities, water breaks and a game, but short enough that six- and seven-year-olds stay focused." },
      { q: "How many players are on a U8 soccer team?", a: `U8 games are 4v4 under US Soccer's small-sided standards, so rosters are usually around 6 to 8 players. ${LEAGUE_NOTE}` },
      { q: "Do U8 soccer games have goalkeepers?", a: "No. The 4v4 format has no goalkeepers, which keeps everyone involved and gets more shots on goal." },
      { q: "Should U8 players pass or dribble?", a: "Mostly dribble. Dribbling builds the control and confidence that good passing needs later. Celebrate a pass when it happens, but don't tell them to pass every time they get the ball." },
      { q: "What size ball do U8 soccer players use?", a: "Size 3, the same as U6. Players move up to a size 4 ball at U9 or U10." },
    ],
  },

  // ───────────────────────────────── U10 ─────────────────────────────────
  {
    age: "u10",
    slug: "how-to-coach-u10-soccer",
    photo: {
      src: u10Photo,
      share: "/photos/guides/guide-u10-share.jpg",
      alt: "A young goalkeeper in gloves moving across his goal on a sunny evening",
      credit: "Baylee Gramling",
      creditUrl: "https://unsplash.com/photos/R5eoT-c-jkY",
      focus: "55% 25%",
    },
    title: "How to Coach U10 Soccer: A First-Time Coach's Guide",
    description:
      "Coaching 8 and 9 year olds? How U10 7v7 works (goalkeepers, build-out line, no heading), how long practice should be, what to teach, and game-day tips.",
    quickAnswer:
      "To coach U10 soccer, run 60 to 75 minute practices that mix skill games with real 7v7 play, and focus on passing, receiving and 1v1s. Eight- and nine-year-olds play 7v7 with goalkeepers and a size 4 ball, and many leagues use a build-out line. US Soccer recommends no heading at this age. It's a great age to coach: kids learn skills fast and start to understand simple team ideas.",
    practiceLength: 60,
    focus: "passing",
    facts: [
      { label: "Ages", value: "8 and 9" },
      { label: "Game format", value: "7v7" },
      { label: "Goalkeepers", value: "Yes, 1 per team" },
      { label: "Ball", value: "Size 4" },
      { label: "Heading", value: "Not recommended (10 and under)" },
      { label: "Practice", value: "60 to 75 minutes" },
    ],
    whatTheyreLike: [
      "They pick up skills quickly. Many coaches call this the best age for learning technique.",
      "They can handle a quick coaching moment: freeze the game, ask a question, let them answer.",
      "They start comparing themselves to teammates, so praise effort and decisions, not just goals.",
      "Friendships matter. Mixing up groups keeps cliques from forming.",
      "They want rules to be fair and will tell you when they aren't.",
    ],
    workOn: [
      { title: "Passing and receiving", body: "Short passes on the ground and a good first touch. Keep-away games teach both at once." },
      { title: "Still 1v1s", body: "Dribbling doesn't stop at U10. Players who can beat a defender create space for everyone." },
      { title: "Spreading out", body: "With 7 players a side, kids can learn to stay wide and give the ball carrier options. \"Make the field big!\"" },
      { title: "Goalkeeping basics, for everyone", body: "Rotate who plays in goal. Every child learns to catch, dive and restart play, and nobody gets stuck there." },
    ],
    skip: ["One permanent goalkeeper", "Heading practice", "Long-ball kicking", "Fitness laps", "Complicated formations"],
    gameDay: [
      "Rotate goalkeepers, ideally a different one each half.",
      "Give kids positions, but rotate them through attack, midfield and defense over the season.",
      "If your league uses a build-out line, the other team has to drop behind it when your keeper has the ball. Practice passing out from the back so it isn't scary.",
      "Teams usually line up in shapes like 2-3-1 or 3-2-1. Don't overthink it.",
      "At halftime, ask two questions (\"Where was the space?\") instead of giving a speech.",
    ],
    mistakes: [
      { title: "Locking kids into positions", body: "A nine-year-old who only plays defense never learns to attack. Rotate across the season." },
      { title: "Booting it long", body: "Long kicks win a few games at U10 and lose the skills kids need later. Encourage passing out from the keeper." },
      { title: "Talking during play", body: "Constant instructions stop kids from thinking for themselves. Save it for breaks." },
      { title: "Forgetting the fun", body: "Skills improve fastest in games kids want to play. Keep score in activities and finish every practice with a match." },
    ],
    faqs: [
      { q: "How long should U10 soccer practice be?", a: "Between 60 and 75 minutes. Eight- and nine-year-olds can handle a bit more, especially if most of it is games rather than standing and listening." },
      { q: "How many players are on the field in U10 soccer?", a: `Seven per team, including a goalkeeper. That's US Soccer's 7v7 standard for U9 and U10. ${LEAGUE_NOTE}` },
      { q: "Can U10 soccer players head the ball?", a: `US Soccer recommends no heading for players 10 and under, in games or practice. Many youth leagues have made this a rule, with a free kick to the other team if a player heads the ball. ${LEAGUE_NOTE}` },
      { q: "What is the build-out line in youth soccer?", a: "A line between midfield and the penalty area, used in 7v7. When the goalkeeper has the ball, the other team must move behind it so the keeper can pass or roll the ball out instead of kicking it long. Offside can't be called between the build-out line and midfield." },
      { q: "What size ball do U10 soccer players use?", a: "Size 4. Players move up from a size 3 ball when they start 7v7." },
    ],
  },

  // ───────────────────────────────── U12 ─────────────────────────────────
  {
    age: "u12",
    slug: "how-to-coach-u12-soccer",
    photo: {
      src: u12Photo,
      share: "/photos/guides/guide-u12-share.jpg",
      alt: "A boy in a number 10 shirt running onto the ball during a youth match",
      credit: "Alliance Football Club",
      creditUrl: "https://unsplash.com/photos/2g7I-elXbl4",
      focus: "42% 42%",
    },
    title: "How to Coach U12 Soccer: A First-Time Coach's Guide",
    description:
      "Coaching 10 and 11 year olds? How U12 9v9 works, practice length, what to teach (passing, defending together, winning the ball back) and game-day tips.",
    quickAnswer:
      "To coach U12 soccer, run 75-minute practices with a clear theme, like passing or defending, and finish with a real game. Ten- and eleven-year-olds play 9v9 with goalkeepers and a size 4 ball. They're ready for simple team tactics: spreading out, supporting the ball and winning it back quickly. Explain why a drill matters, keep score, and rotate positions so every player keeps developing.",
    practiceLength: 75,
    focus: "passing",
    facts: [
      { label: "Ages", value: "10 and 11" },
      { label: "Game format", value: "9v9" },
      { label: "Goalkeepers", value: "Yes, 1 per team" },
      { label: "Ball", value: "Size 4" },
      { label: "Field", value: "About 75 × 47 yards" },
      { label: "Practice", value: "About 75 minutes" },
    ],
    whatTheyreLike: [
      "They can think about the game: where space is, when to pass, who's free.",
      "They like a challenge and want to know why. \"This is how we break a press\" lands better than \"do this drill\".",
      "Some are starting to grow fast and others haven't. Size and speed can vary a lot on one team.",
      "They're more self-conscious. Correct in private, praise in public.",
      "They're competitive and like keeping score in everything.",
    ],
    workOn: [
      { title: "Passing combinations", body: "Pass and move, one-twos and switching the play. Rondos and keep-away games build this naturally." },
      { title: "Receiving to turn", body: "Checking the shoulder before the ball arrives and taking a first touch that faces forward." },
      { title: "Defending together", body: "One player pressures the ball, the nearest teammate covers. Simple, and it wins games." },
      { title: "Winning the ball back fast", body: "The moment the ball is lost, the nearest players hunt it for five seconds. Kids love this as a challenge." },
    ],
    skip: ["Running laps for fitness", "Lots of heading practice", "Benching weaker players", "Fixed positions all season"],
    gameDay: [
      "Common 9v9 shapes are 3-3-2 and 3-2-3. Pick one and keep it simple.",
      "Keep playing time fair. Players who sit don't get better.",
      "Give each player one job to focus on, and check in with them at halftime.",
      "Heading isn't allowed in U11 games. U12 games allow it, and US Soccer limits heading practice to 30 minutes a week. Follow your league's heading rule.",
      "After the game, name one thing the team did well before talking about anything else.",
    ],
    mistakes: [
      { title: "Fitness without a ball", body: "Kids get fit playing small, fast games. Laps take time away from the ball and make practice feel like a punishment." },
      { title: "Shouting instructions", body: "U12 players can solve problems. Ask questions at breaks instead of steering them through every play." },
      { title: "Playing the early developers", body: "The biggest kids win now; the skilled late developers often win later. Give everyone real minutes." },
      { title: "No theme", body: "A practice that covers everything teaches nothing. Pick one theme, like passing or defending, and let every activity build on it." },
    ],
    faqs: [
      { q: "How long should U12 soccer practice be?", a: "About 75 minutes, often twice a week on more competitive teams. Keep the time busy: a warm-up with the ball, two themed activities and a game." },
      { q: "How many players are on the field in U12 soccer?", a: `Nine per team, including a goalkeeper. That's US Soccer's 9v9 standard for U11 and U12. ${LEAGUE_NOTE}` },
      { q: "Can U12 soccer players head the ball?", a: `Not at U11: US Soccer doesn't allow heading in U11 games, and a header gives the other team an indirect free kick. U12 games allow heading, with heading practice limited to 30 minutes and 15 to 20 headers per player a week. ${LEAGUE_NOTE}` },
      { q: "What formation should a U12 9v9 team play?", a: "3-3-2 and 3-2-3 are the most common. Both give you three defenders and enough players to support the ball. Rotate players through the positions over the season." },
      { q: "What size ball do U12 soccer players use?", a: "Size 4. Players usually move up to a size 5 ball, the adult size, at U13." },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guideForAge(age: Age): Guide {
  return GUIDES.find((g) => g.age === age)!;
}
