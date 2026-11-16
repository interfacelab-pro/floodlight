import type { Article } from "../types";
import cover from "@/public/photos/articles/welcome-letter.webp";

const LETTER = `Subject: Welcome to [Team name]! Season info inside

Hi [Team name] families,

I'm [Your name], [child's name]'s [mom/dad/grandparent], and I'll be coaching our [age group] team this season. I'm a volunteer, not a pro, so I'll be learning alongside the kids, and I'm really looking forward to it.

THE BASICS
Practice: [Day] at [Time], [Field and address]. Please arrive 5 to 10 minutes early.
First game: [Date and time], [Field]. Please arrive [20] minutes before kick-off.
Last game: [Date].
I'll send updates by [team app / group text / email]. If practice is canceled for weather, I'll let you know by [time].

WHAT TO BRING TO EVERY PRACTICE AND GAME
- A size [3 or 4] ball with your child's name on it
- Shin guards (required) under long socks
- Cleats if you have them, or sneakers
- A full water bottle
- [Team shirt] on game days

HOW WE'LL PLAY
My goals are simple: every child has fun, every child gets better, and every child wants to play again next season. Everyone gets fair playing time, everyone gets a turn starting, and everyone will try different positions.

ON GAME DAYS
Please cheer for everyone and leave the instructions to me. Kids can't listen to two sets of directions at once. The best thing you can say after a game is "I loved watching you play."

HOW YOU CAN HELP
I'd love volunteers for:
- Assistant coach (mostly setting out cones and being a second adult at practice)
- Team parent to organize [snacks / carpools / the end-of-season party]
Just reply to this email if you can help.

PRIVATE INFORMATION
If your child has allergies, asthma or any medical needs I should know about, please reply to me privately, not to the group.

Thanks for sharing your kids with me this season. See you at the field!

[Your name]
[Phone number]`;

const SHORT = `Hi everyone! I'm [name], coaching [team] this season.
Practice: [day, time, field].
First game: [date, time, field].
Bring: a size [3/4] ball, shin guards and water.
Everyone plays, everyone tries every position, and we're here to have fun.
Please message me privately about allergies or medical needs.
I'm looking for an assistant coach. Reply if you can help!`;

export const welcomeLetter: Article = {
  slug: "soccer-coach-welcome-letter-to-parents",
  title: "Coach welcome letter to parents (copy and paste)",
  seoTitle: "Soccer Coach Welcome Letter to Parents: Free Template",
  description:
    "A free youth soccer coach welcome letter to parents you can copy and paste: practice times, what to bring, playing time, sideline behavior and volunteer requests.",
  eyebrow: "Templates · All ages",
  publishOn: "2026-12-29",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/welcome-letter-share.jpg",
    alt: "A youth soccer team in navy kits huddled together with arms around each other",
    credit: "Felipe Oliveira",
    creditUrl: "https://unsplash.com/photos/Lwj0MkU40Hw",
    focus: "50% 50%",
  },
  answer:
    "A good coach welcome letter tells parents five things: who you are, when and where practice and the first game are, what to bring, how playing time works, and how they can help. Keep it to one page, send it within a few days of getting your roster, and ask for medical information privately. Copy the template below and fill in the brackets.",
  body: [
    { type: "h2", text: "What to include" },
    {
      type: "list",
      ordered: true,
      items: [
        "**Who you are.** Your name, your child on the team, and that you're a volunteer. Parents relax when they know you're one of them.",
        "**The basics.** Practice day, time and field. First game. How you'll send updates, and how you'll handle weather cancellations.",
        "**What to bring.** Ball size, shin guards, water. Parents of first-year players won't know.",
        "**How you'll play.** Fair playing time and rotating positions. Saying it now prevents most arguments later.",
        "**Sideline behavior.** Cheer, don't coach. Put it kindly and early.",
        "**How to help.** A specific job, like assistant coach or team parent, gets far more yeses than \"let me know if you can help\".",
        "**Private information.** Ask for allergies and medical needs by private reply, never in the group.",
      ],
    },

    { type: "h2", text: "The welcome letter template" },
    {
      type: "p",
      text: "Fill in the parts in [brackets] and delete anything that doesn't fit your team. It works for email or a long post in a team app.",
    },
    { type: "copy", title: "Full welcome letter", text: LETTER },

    { type: "h2", text: "A short version for team apps and texts" },
    {
      type: "p",
      text: "If your league uses a team app or a group chat, a short message works better for the first hello. Send the full letter by email too, so parents have it to look back on.",
    },
    { type: "copy", title: "Short welcome message", text: SHORT },

    { type: "h2", text: "Tips before you hit send" },
    {
      type: "list",
      items: [
        "**Send it early.** Within a few days of getting your roster, and at least a week before the first practice if you can.",
        "**Use BCC for email.** It keeps every family's email address private. Parents can opt into a group chat later if they want one.",
        "**Never share children's information in the group.** Medical needs, allergies and anything personal go to you privately.",
        "**Check your league's rules first.** Some leagues have their own policies on snacks, team apps, photos or communication. Follow them.",
        "**Follow up before game one.** A short reminder with kick-off time, field, arrival time and kit color the day before the first game saves a lot of confusion.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Mention playing time in writing. \"Everyone gets fair playing time and tries different positions\" in your first email means that when a parent asks in week five, you can point back to it. The [guide to fair playing time](/guides/fair-playing-time-youth-soccer) shows how to plan it.",
    },

    { type: "h2", text: "What to say to parents at the first practice" },
    {
      type: "p",
      text: "Your letter does most of the work. At the end of the first practice, take two minutes with the parents on the sideline to put a face to the email: thank them for coming, repeat the game-day plan, and ask once more for an assistant coach. Our [first practice plan](/guides/first-soccer-practice-plan) has the full minute-by-minute plan for that first session.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Thanks for coming, everyone. Our first game is Saturday at 9, please be there by 8:40. On game days, cheer as loud as you like, and leave the instructions to me. And I'm still looking for an assistant coach, so grab me if you're interested.\"",
    },
  ],
  faqs: [
    {
      q: "What should a soccer coach welcome letter to parents include?",
      a: "Who you are, practice and first game details, what to bring, how playing time works, sideline expectations, specific volunteer jobs, and a request to share medical information privately.",
    },
    {
      q: "When should a coach send the welcome email?",
      a: "Within a few days of getting your roster, ideally at least a week before the first practice, so families can plan and buy gear.",
    },
    {
      q: "How long should a coach introduction letter be?",
      a: "About one page: something parents can read in two minutes. Put the practice and game details near the top so they're easy to find later.",
    },
    {
      q: "Should I ask about allergies in the welcome email?",
      a: "Yes, but ask parents to reply to you privately. Never ask families to share medical information in a group email or chat.",
    },
    {
      q: "How do I get parents to volunteer?",
      a: "Ask for a specific job with a clear time commitment, such as \"assistant coach: setting out cones and being a second adult at practice\". Specific requests get far more yeses than general ones.",
    },
  ],
  cta: {
    title: "Get the whole first-season kit.",
    body: "A checklist for before the season, before practice one and before game one, the welcome email, a gear list, an 8-week season plan and a game-day routine. Free.",
    href: "/first-season",
    label: "Open the First Season kit",
  },
  related: ["first-soccer-practice-plan", "fair-playing-time-youth-soccer", "help-shy-kids-soccer", "how-to-coach-u6-soccer"],
};
