import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/rules-4v4.webp";

export const rules4v4: Article = {
  slug: "4v4-soccer-rules",
  title: "4v4 soccer rules for U6 to U8 (no goalies, no offside)",
  seoTitle: "4v4 Soccer Rules for U6–U8: No Goalies, No Offside",
  description:
    "4v4 soccer rules for U6, U7 and U8: field and goal size, four 10-minute quarters, no goalkeepers or offside, kick-ins and restarts, and how coaches run the game.",
  eyebrow: "Game rules · U6 to U8",
  publishOn: "2026-11-24",
  ages: ["u6", "u8"],
  cover: {
    src: cover,
    share: "/photos/articles/rules-4v4-share.jpg",
    alt: "Three young children racing after the ball in a small-sided soccer game",
    credit: "Quilia",
    creditUrl: "https://unsplash.com/photos/AvcBDbR-LWc",
    focus: "50% 44%",
  },
  answer:
    "Kids from U6 to U8 play 4v4: four players a side, no goalkeepers, four quarters of up to 10 minutes, with a size 3 ball on a field about 30 × 20 yards and goals no bigger than 4 × 6 feet. There's no offside, no penalty kicks and no heading. There's usually no referee either: the coaches run the game from the sideline.",
  facts: [
    { label: "Players", value: "4 a side" },
    { label: "Goalkeepers", value: "None" },
    { label: "Game", value: "4 × 10 minutes" },
    { label: "Ball", value: "Size 3" },
    { label: "Field", value: "25–35 × 15–25 yards" },
    { label: "Goals", value: "Up to 4 × 6 ft" },
  ],
  body: [
    { type: "h2", text: "4v4 rules at a glance" },
    {
      type: "p",
      text: "U.S. Soccer keeps the youngest games small on purpose: with only four players a side, every child is close to the ball and touches it dozens of times a game. Here are the standards and what each one means on a Saturday morning.",
    },
    {
      type: "table",
      caption: "U.S. Soccer's 4v4 standards for U6, U7 and U8",
      head: ["Rule", "The standard", "What it means for you"],
      rows: [
        ["Players", "4 a side, no goalkeepers", "Everyone attacks and defends. Nobody stands in goal."],
        ["Game length", "Four quarters of no more than 10 minutes, 5-minute breaks", "The breaks are for drinks, subs and one quick tip."],
        ["Ball", "Size 3", "Ask parents to buy size 3 for home practice too."],
        ["Field", "25–35 yards long, 15–25 yards wide", "About a third of a full field. No corner flags needed."],
        ["Goals", "No bigger than 4 feet high and 6 feet wide", "Pop-up goals are fine."],
        ["Offside", "None", "Kids can stand anywhere."],
        ["Heading", "Not allowed", "If it happens, the other team gets an indirect free kick."],
        ["Penalty kicks", "None", "Fouls are restarted with an indirect free kick."],
        ["Ball over the sideline", "Throw-in, kick-in or dribble-in", "Your league picks. Kick-ins and dribble-ins keep things moving."],
        ["Restarts", "Opponents 10 feet from the ball", "Give the player taking it some room."],
        ["Subs", "Unlimited, at any time", "No need to wait for the ball to go out."],
        ["Referee", "Not needed", "Coaches run the game together."],
        ["Shin guards", "Required", "Remind parents before the first game."],
      ],
    },

    { type: "h2", text: "Why there are no goalkeepers" },
    {
      type: "p",
      text: "With four players, a goalkeeper would be a quarter of the team standing still. Without one, every child attacks, defends and gets far more touches. Games have lots of goals. That's fine, and it's the point: scoring is what keeps a six-year-old coming back.",
    },
    {
      type: "p",
      text: "There's no rule against a player hanging back near their own goal, but don't make it a job. Kids who stand in front of the goal all game miss out on everything else. Some leagues ask coaches not to station anyone there at all. If a child is desperate to be a goalie, let them try it in a practice game.",
    },

    { type: "h2", text: "Restarts: kick-ins, dribble-ins and corners" },
    {
      type: "list",
      items: [
        "**Ball over the sideline:** a throw-in, kick-in or dribble-in. Throw-ins are hard at this age and often go wrong, so many leagues use kick-ins or dribble-ins. Check which one yours uses.",
        "**Ball over the end line:** a goal kick or a corner kick, taken roughly near the goal or the corner. Nobody needs to measure.",
        "**Corner kicks, goal kicks and free kicks must be kicked or passed.** Dribbling in is only for balls that went over the sideline.",
        "**All free kicks are indirect.** Someone else has to touch the ball before a goal counts.",
        "**Opponents stay 10 feet away** from the ball on every restart.",
        "**Kick-offs** start each quarter and restart play after a goal.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Practice one restart at your last practice before the first game, whichever your league uses. Five minutes of \"ball goes out, who takes it, where does everyone go\" saves a lot of confused faces on game day.",
    },

    { type: "h2", text: "No referee: how coaches run the game" },
    {
      type: "p",
      text: "U.S. Soccer says certified referees aren't needed at 4v4. Usually a coach from each team keeps the game moving and calls the obvious things: the ball going out, hands, a push. Have a quick chat with the other coach before kick-off. Agree on kick-ins or throw-ins, how you'll handle subs and that you'll both keep it light.",
    },
    {
      type: "list",
      items: [
        "Keep the ball moving. A quick restart matters more than the exact spot.",
        "Call only what kids can learn from: hands, pushing, the ball going out.",
        "Let small things go. A wobbly throw-in doesn't need a do-over.",
        "Stop play for any knock to the head. A child with a suspected head injury can't come back into the game unless a health professional clears them.",
        "Don't make a big deal of the score. U.S. Soccer recommends not recording results or standings at this age.",
      ],
    },

    { type: "h2", text: "Subs and playing time at 4v4" },
    {
      type: "p",
      text: "U.S. Soccer suggests about six players per team for 4v4, so only two rest at a time, and says everyone should play at least half the time. A simple pattern: sub at each quarter break and again halfway through each quarter. That gives every child roughly equal minutes without a spreadsheet.",
    },
    {
      type: "p",
      text: "If you'd like it worked out for you, the [playing time planner](/playing-time) has a 4v4 setting and prints a sub card you can hold on the sideline.",
    },

    { type: "h2", text: "What to teach for 4v4 games" },
    {
      type: "p",
      text: "At this age, games are won by kids who are brave with the ball. Spend practice on dribbling with lots of small touches, stopping the ball, turning away from trouble and shooting. Skip positions, passing patterns and laps. And don't worry when everyone chases the ball in one big group. That's normal at U6 and U8, and our guide to [kids bunching up](/guides/how-to-stop-kids-bunching-up-soccer) explains what to do about it, if anything.",
    },
    {
      type: "callout",
      tone: "league",
      text: "Some leagues play 3v3 at U6 (smaller games are allowed), use shorter quarters, or have a field marshal instead of a referee. Your league's rules come first.",
    },
    {
      type: "p",
      text: "More detail on each age: the [U6 coaching guide](/guides/how-to-coach-u6-soccer) and the [U8 coaching guide](/guides/how-to-coach-u8-soccer).",
    },
  ],
  faqs: [
    {
      q: "Does 4v4 soccer have goalies?",
      a: "No. U.S. Soccer's 4v4 game for U6 to U8 has no goalkeepers, so all four players attack and defend. Goals are no bigger than 4 × 6 feet.",
    },
    {
      q: "Is there offside in U8 soccer?",
      a: "No. There's no offside in 4v4. Offside starts at U9, when players move up to 7v7.",
    },
    {
      q: "How long are U6 and U8 soccer games?",
      a: "Four quarters of no more than 10 minutes, with 5-minute breaks between them. Coaches and leagues can make the quarters shorter.",
    },
    {
      q: "What size ball and goals do U6 and U8 teams use?",
      a: "A size 3 ball, and goals no bigger than 4 feet high and 6 feet wide, on a field 25 to 35 yards long and 15 to 25 yards wide.",
    },
    {
      q: "Are there throw-ins in 4v4 soccer?",
      a: "The standard allows throw-ins, kick-ins or dribble-ins when the ball goes over the sideline. Many leagues choose kick-ins or dribble-ins because throw-ins are hard for young kids.",
    },
  ],
  cta: {
    title: "Get a ready-to-run practice for little kids.",
    body: "Pick U6 or U8 and how many kids you have. You get a timed practice built from games, with a ball for every child, field pictures and the exact words to say.",
    href: "/practice-plan?age=u8&length=60&focus=fun",
    label: "Build a U8 practice",
  },
  related: ["7v7-soccer-rules", "how-to-stop-kids-bunching-up-soccer", "how-to-coach-u6-soccer", "how-to-coach-u8-soccer"],
  sources: [SOURCES.formats, SOURCES.s4v4, SOURCES.faq, SOURCES.matrix],
};
