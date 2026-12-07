# Floodlight

> Free practice plans for the parents who said yes to coaching youth soccer (U6 to U12).

## Who it's for
First-time volunteer coaches in the US, usually a parent, with no coaching background and 20 minutes before practice. The site gives them a ready-to-run practice: timed, with field pictures, what to say out loud, and how to make each drill easier or harder.

Why this direction (decided November 2026): the old live-scores site got 14 clicks from Google in 5 months and couldn't compete with Google's own score boxes. Practice planning is a tool, not a news article, so Google's AI answers can't replace it. US youth soccer sign-ups rose after the 2026 World Cup.

## Brand Identity
- **Personality:** Friendly, practical, calm. Like an experienced coach handing you their clipboard.
- **Look:** Light "paper and pitch" style. Off-white paper background, deep pitch-green panels, training-cone orange for buttons and highlights. A clipboard illustration and cone logo.
- **Colors:**
  - Paper background `#f6f3ea`, ink text `#16241b`, muted text `#56645a`
  - Pitch green `#1d5a34` (buttons, headings), deep green `#123a22` (dark panels)
  - Cone orange `#f26a21` (main call-to-action buttons, "say this" boxes). Never used for small text.
- **Fonts:** Bricolage Grotesque (headlines) + Atkinson Hyperlegible (body text, chosen because it stays readable on a phone in bright sun)
- **Why light, not dark:** coaches read plans on phones outside in daylight and print them on paper.

## Pages
- **Homepage** (`/`): Big headline ("You said yes to coaching. We've got Tuesday's practice."), a short line, one big "Build my practice" button, a clipboard showing a real example plan, How it works (3 short steps), three one-line promises, an age card for each group (each opens its coaching guide), the First Season and Playing time cards, coach questions, and a weekly-email signup.
- **Practice Plan Builder** (`/practice-plan`): The main tool. Coaches pick:
  1. Age group (U6, U8, U10, U12)
  2. Number of kids (2 to 24)
  3. Practice length (45, 60 or 75 minutes)
  4. Focus (dribbling, passing, shooting, defending, or just have fun)

  They get a full plan: warm-up, two activities, water breaks, a game and a closing huddle, adding up to exactly their session length. Each drill shows a field diagram, numbered steps, three things to say out loud, easier/harder options, space and equipment. Buttons: **Swap drill**, **New mix**, **Print**, **Share**, and **Email this plan to yourself** (with an optional "send me a plan every week" tick box).
  - **Run it at the field** (orange button at the top of every plan): opens the plan full screen, one part per screen (drills, water breaks, huddle). Big text, the field picture, steps and what to say, a countdown timer for each part (tap to start or pause; the phone buzzes at zero where it can), and Next/Back buttons at the bottom within thumb reach. Swipe left or right also works. The screen is kept on while it's open, on phones that allow it. Code: `components/coach/FieldMode.tsx`.
  - The whole plan is saved in the page link, so coaches can bookmark or share it. Example: `/practice-plan?age=u8&players=10&length=60&focus=dribbling&drills=...`
  - Linking to `/practice-plan?age=u10` opens the builder with that age already picked.
- **Playing time planner** (`/playing-time`): The game-day tool. Pick an age (U6/U8 4v4 in quarters, U10 7v7 and U12 9v9 in halves) or set your own players on the field, halves/quarters, minutes and how often you sub. Type player names (one per line), tap anyone who's missing, and get: a summary ("everyone plays about 32 of 50 minutes"), a **sub card** (who starts, who comes on and off at each sub) and a **who-plays-when grid** with minutes per child. Keepers rotate automatically, or pick one per half. Buttons: Shuffle (changes who starts), Copy (as text for a team chat) and Print.
  - **Privacy:** names are saved only in the coach's own browser and never sent anywhere. The tool is hidden from Microsoft Clarity's session recordings (`data-clarity-mask`).
  - **Fairness:** every child ends up within 5 minutes of each other (10 minutes for U12, which subs every 10). Keepers may rest longer in the half they're not in goal, so their total stays fair.
- **First season kit** (`/first-season`): For brand-new coaches. A tick-off checklist in three stages (saved on the coach's device), a copy-and-paste welcome email for parents, a coach's gear list, an 8-week season plan (each week links to the builder with that week's focus), a game-day routine and 5 questions.
- **My team** (`/my-team`): The coach saves their team once (name, age group, kids, practice length, optional player names) on their own device. Then the builder opens with those settings (unless a link chooses different ones), the playing-time planner starts with their names and age format, and the 8-week season plan builds each week for their team and lets them tick weeks off. Nothing is sent anywhere. Hidden from Google (it's a personal tool page). Linked from the footer, the builder ("Save these as my team") and the season plan.
- **For leagues and clubs** (`/leagues`): For league coach coordinators. What coaches get, a copy-and-paste blurb for their coach welcome email, privacy promises, and the contact email hello@playfloodlight.com. Linked in the footer.
- **Printable flyer** (`/leagues/flyer`): One-page flyer for coach meetings ("New to coaching? Your practices are sorted.") with a QR code to the First Season Kit (`?ref=flyer`, so flyer visits show up in analytics). Print button on the page.
- **Gear guide** (`/soccer-gear-guide`): What players need (shin guards, cleats, socks, ball size by age, water bottle), the coach's bag, practice-at-home gear, gift ideas, what to skip, and 5 parent questions. Every item has a "See options on Amazon" link. Linked from the footer (Learn), the First Season kit and each age guide.
- **Coaching guides** (`/guides`): The four age-group guides at the top, each a photo card (the age group set into the photo's corner, then the ages and game format on one line, the headline, a one-line answer and a link), then "Answers for new coaches": a card for every article that's live (cover photo, label, headline, summary, reading time), newest first.
- **Articles** (`/guides/[name]`): Answer-first articles for questions coaches type into Google, published on a schedule (see "Articles and the publishing schedule" below). The layout is based on the best how-to pages online (Nike's soccer guides, REI Expert Advice, Healthline, Figma and Ahrefs): one easy-to-read column with the title, a "By Floodlight" line (plus a "Checked against U.S. Soccer rules" badge when the article lists sources), a big cover photo, then "The short answer" box and an "At a glance" fact sheet (for rules articles). On phones there's a fold-out "On this page" list; on big screens the list sits in the left margin and highlights the section you're reading, with a small tool box under it. Then the article with tables, field pictures, step-by-step timelines, tips and "what to say" boxes, a sources list, a dark green box leading to one of our tools, 5 questions, and "Keep reading" links. Age guides show a "More for U10 coaches" row of matching articles.
- **Age-group guides** (`/guides/how-to-coach-u6-soccer`, `-u8-`, `-u10-`, `-u12-`): One guide per age for a parent who has just volunteered. Each has: the title, then a big photo of kids that age (same order as the articles), a direct answer, quick facts (format, goalkeepers, ball, field or heading rule, practice length), what kids that age are like, 4 things to work on and what to skip, a sample practice minute by minute (with links to each drill), game-day tips, common mistakes, 6 favourite drills for that age, 5 questions, and photo cards for the other ages. Facts follow US Soccer guidance; anything leagues decide says "check your league".
- **Drill library** (`/drills`): All 40 drills, grouped into warm-ups, skill activities and games, with filter buttons for age and skill.
- **Drill pages** (`/drills/sharks-and-minnows`, etc.): One page per drill, built for Google searches like "sharks and minnows soccer drill". Each has: a one-sentence answer saying what the drill is and who it's for, quick facts (ages, players, time, space), setup and equipment, numbered steps, what to say out loud, easier/harder versions, a field diagram, a "Build a practice with this drill" button, 5 common questions, and 3 similar drills.
- **Privacy Policy** (`/policy`): Rewritten Nov 2026 for the coaching site. Covers plan emails, the weekly list, and the fact that we never collect information about children.

- **Unsubscribe** (`/unsubscribe`): Where the "Unsubscribe" link in every email goes. Hidden from Google.

### Removed (Nov 2026)
Everything from the old football site is gone: live scores, standings, stats, teams, World Cup match pages, the World Cup articles and daily recaps, and the stadium guides.
- **Their old addresses answer "410 Gone"** (since 7 December 2026): league pages (`/premier-league`, `/la-liga`, etc.), `/standings`, `/stats`, `/teams/...`, `/worldcup/...`, `/articles/...`, `/stadiums/...`. "Gone" tells Google the page was removed on purpose and isn't coming back, so it drops them and stops re-checking them. People who follow an old link see a short "This page is from an old version of the site" page with buttons to the practice planner and the home page. This lives in `proxy.ts` (the list of old sections is at the bottom of that file).
- Before 7 December these addresses sent people to the homepage instead. Google treats hundreds of unrelated pages all pointing at a home page as broken links, so it kept re-checking them and still listed 19 old World Cup pages as part of the site.
- `www.playfloodlight.com` → `playfloodlight.com` (so Google sees one address, not two). This is in `next.config.ts`.

The site no longer calls the football-data.org scores service at all.

## The drill library
- 40 drills in `lib/coaching/drills.ts`: 11 warm-ups, 21 activities, 8 games.
- Each drill lists which ages it suits, what it works on, how fun it is (1–3), minimum players, setup, steps, things to say, easier/harder, equipment, and which field picture to draw.
- Game formats follow US Soccer's small-sided recommendations (U6 3v3/4v4, U8 4v4, U10 7v7, U12 9v9). Age group details are in `lib/coaching/ages.ts`.

## Components (in `components/coach/`)
- **Wordmark**: the cone logo + "Floodlight" name
- **PlanBuilder**: the four-question form and the finished plan with all its buttons
- **DrillBlock**: one drill inside a plan
- **DrillDiagram**: draws the top-down field pictures (players, cones, goals, pass and run arrows)
- **PlanTimeline**: the coloured bar showing how the minutes are split
- **EmailPlanForm**: "Email this plan to yourself" box
- **WeeklySignup**: weekly email signup on the homepage
- **Footer** (in `app/layout.tsx`): logo, description, and three link columns. To add or move a footer link, edit the `FOOTER_LINKS` list near the top of `app/layout.tsx`.
- **Nav** (`components/Nav.tsx`): stays pinned to the top while you scroll. Logo, "Drills", "Guides" and "Playing time" (big screens), a green "Build a practice" button ("Build a plan" on phones), and on phones a ☰ menu with every tool. To change the phone menu, edit the `LINKS` list at the top of the file.
- **DrillCard**: a drill preview (diagram, name, ages, skill) that links to the drill's page
- **DrillLibrary**: the age and skill filters plus the drill cards on `/drills`
- **RotationTool**: the playing-time planner (logic in `lib/coaching/rotation.ts`)
- **TeamForm** / **SeasonPlan**: the My team form, and the 8-week plan cards that use the saved team (`lib/team.ts` stores the team on the device)
- **SeasonChecklist**: the first-season checklist with ticks saved on the device
- **CopyBox**: a text box with a Copy button (the parent welcome email)

## Email
- **Email a plan** (`/api/email-plan`): rebuilds the plan on the server and sends it through Resend. Protected against spam with a hidden bot trap and limits (8 emails per hour per visitor, 4 per hour per address).
- **Weekly list** (`/api/subscribe`): adds the email to the `subscribers` table in Supabase and sends a welcome email. It's the same list the old World Cup newsletter used, so older subscribers are on it too (but they don't get the weekly coaching email).
- **Weekly plan email** (`/api/cron/weekly-plan`): goes out automatically **every Monday at 12:00 UTC** (8am US Eastern, 5am Pacific), set up in `vercel.json`.
  - **Content:** that week's theme from the 8-week season plan (counted from the start of each season), a ready-made plan for each age group (U6, U8, U10, U12) with links, a drill of the week, and a coach's tip.
  - **When:** only during the seasons, 1 March to 15 June and 15 August to 30 November. Change these in `SEND_WINDOWS` in `lib/coaching/weekly.ts`.
  - **Who:** only people who joined on or after 12 November 2026 (the coaching list), and never anyone who unsubscribed. Older World Cup newsletter subscribers are left out on purpose.
  - **Safety:** it only runs if Vercel has a `CRON_SECRET` setting. It sends at most once per week. Every email has its own unsubscribe link.
  - **Preview this week's email:** open `https://playfloodlight.com/api/cron/weekly-plan?mode=preview&key=YOUR_CRON_SECRET`. Use `mode=dry` instead to see how many people would get it. Neither sends anything.

## Recent Changes
- December 7, 2026: **Cleaner drill cards and easier-to-read pages in the Etsy Season Packs.** You said the drill cards had too much text and clutter, so I studied how the best printed guides are made: USA Hockey's 8U Practice Planner (one colour per activity, the picture first), U.S. Soccer's session plans, job-aid and quick-reference-card guidance (cut "nice to know", short sentences, consistent headings, white space), how-to-write-steps guides from Google and Microsoft (one action per step, numbered), and recipe-card design (same order on every card, what-you-need beside the method, key numbers big). Each drill card now opens with a big start time ("0:24") in its timeline colour and the drill name. The left side is for getting ready: the field drawing, "Set up", and a "you need" list with small icons. The right side is for running it: numbered "Play" steps, just the two best "Say" lines, then "Too hard?" and "Too easy?". There is one label style everywhere instead of six, and the text is bigger. The week header is one line ("Week 3 · Dribbling · 60 minutes") with a date line instead of three outlined chips. The checklist, game-day routine, "What if…", parent email and game-day sheet use larger text and more space. When an age group runs out of new drills, the pack now brings back the one played longest ago and marks it "Back from week 1", instead of repeating last week's.
- December 7, 2026: **Made the first products to sell on Etsy: Floodlight Season Packs.** One printable PDF per age group (U6 32 pages, U8 33, U10 35, U12 33) plus an all-ages bundle. Each pack has 8 timed practices (two pages each, with a field diagram, setup, steps, "say this" lines and easier/harder versions for every drill), a page on what players that age are like, the season at a glance, a first-week checklist, playing-time charts for the age's game format, a game-day routine and sheet, a roster, the parent welcome email, "What if…" fixes, a blank plan, award ideas and a certificate. The content comes from the same drills, practice timings, playing-time charts, age guides and 8-week plan the website uses, so the packs and the site always agree. There are also 5 Etsy photos per pack (1 for the bundle) and ready-to-paste Etsy listing text (title, 13 tags, description) with the prices: $7.99 per age, $19.99 for the bundle. The PDFs are **not** on the website and never get saved to GitHub, because they're paid products.
- December 7, 2026: **Told Google the old World Cup pages are gone for good.** Google's report showed it was still busy with the old live-score site: of the 21 pages it had added to search, 19 were old World Cup match and team pages, and about 150 more old addresses were taking its attention while 51 real Floodlight pages (practice planner, playing time, the four age guides and every drill page) sat in its "found but not visited yet" pile. Old addresses now answer "410 Gone" with a short friendly page instead of jumping to the homepage, so Google can drop them and move on to the real pages. The sitemap dates were also updated to 7 December for every page the breadcrumb change touched, and the sitemap was re-sent to Google with a request to visit the most important pages. Expect Google to catch up over a few weeks, not overnight.
- December 7, 2026: **Removed the breadcrumbs and the small orange tags above titles, on every page.** The "Soccer drills / End Zone Game" trail at the top of drill pages, guides and articles is gone, and so are the little orange capital-letter tags above headings (like "YOUTH SOCCER SKILL ACTIVITY", "U8 GUIDE · AGES 6–7", "HOW IT WORKS" and the "For U6 to U12 volunteer coaches" pill on the homepage). Pages now open straight on the headline. "U6 to U12" moved into the line under the homepage and flyer headlines so it isn't lost. The hidden breadcrumb data for Google was removed too, because Google wants that to match what's on the page. Kept on purpose, because they label something rather than decorate it: the footer column titles, "The short answer", "At a glance", "Coach's tip" and "Check your league" boxes, "Week 1–8" on the season plan, and the titles printed on practice plans and rotations. On the age guide cards, the ages and game format now sit under the headline instead of above it.
- November 19, 2026: **Photos on the age guide cards, and a tidier card layout.** The "Ages 4–5 · plays 3v3 or 4v4" line used to float on its own off to the right of the big "U6". Now each card has a photo of kids that age on top, the age group set into the photo's bottom-left corner, and the ages and game format on one line under it, then the headline, a one-sentence answer and the link. It's the same family as the article cards, and it leads with the age the way shop-by-age pages do. The same photo now sits at the top of each age guide (under the title, like the articles) and is the picture people see when the guide link is shared. The smaller guide cards ("Other age groups" on each guide, "Keep reading" on articles) use the same design, and "Keep reading" now stays one row of three. Photos: U6, a bunch of little kids chasing the ball; U8, a girl dribbling; U10, a young goalkeeper (goalkeepers start at U10); U12, a boy in a real match.
- November 16, 2026: **New article layout.** You didn't like the first version, so I studied how the best how-to pages are built (Nike's soccer guides, REI Expert Advice, Healthline, Figma, Ahrefs) and rebuilt ours the same way: one centered reading column, a big cover photo under the title, the short answer right after it, a clean "At a glance" fact sheet, a fold-out contents list on phones and a contents list in the left margin on big screens that follows you as you read. Step lists are now a simple numbered timeline instead of boxes. Two cover photos (4v4 rules and 7v7 positions) were moved so no heads get cut off in the wider photo.
- November 16, 2026: **12 articles written and scheduled, two a week until the end of December.** Built the articles section under `/guides/` and wrote the first 12 articles from the content plan, each checked against U.S. Soccer's 2026–27 small-sided standards: 7v7 rules (Tue Nov 17), 9v9 rules (Fri Nov 20), 4v4 rules (Tue Nov 24), 7v7 positions (Fri Nov 27), 9v9 positions (Tue Dec 1), stopping kids bunching up (Fri Dec 4), fair playing time (Tue Dec 8), first practice minute by minute (Fri Dec 11), the build-out line (Tue Dec 15), positions for kids (Fri Dec 18), helping shy kids (Tue Dec 22) and a parent welcome letter (Tue Dec 29). Each one appears by itself at 8:00 am US Eastern on its day: on the site, in the guides list, on the matching age guides, in the sitemap and in `llms.txt`. Until then it's hidden on playfloodlight.com but visible in the Ship Studio preview with a "Preview only" bar, so you can read it first. Every article has a cover photo from Unsplash with the same colour grade as the rest of the site, and its own picture for link previews. New field pictures show formations, build-out lines and where offside can be called. Also: the top bar says "Guides" instead of "Age guides", `llms.txt` now lists live articles by itself, and the U12 guide's heading rule now matches U.S. Soccer (no heading at U11, heading allowed at U12).
- November 16, 2026: **Added the content plan** (`docs/content-plan.md`) for bringing coaches from Google and AI search. It's based on 2,275 real Google search suggestions. The biggest gaps are game rules and positions for 7v7 and 9v9 and fixes for common problems ("kids bunch up"). It lists the first 12 articles in order, aimed to go live by early January before spring sign-ups, the next batch, quick wins for existing pages, and how to measure results. Nothing changed on the live site.
- November 15, 2026: **Grew the coach outreach list to 59 leagues** (`docs/coach-outreach-targets.md`), plus 8 YMCAs and 5 national groups. Added 10 more rec clubs and 34 AYSO regions, each with the public address of the person who trains new coaches, taken from their own websites. Outreach now starts this month with a "try it before spring and tell us what's missing" email (in the same file), a pause over the holidays, and a second round in January. The ★ leagues go first. Nothing changed on the live site.
- November 15, 2026: **Added the coach outreach list** (`docs/coach-outreach-targets.md`). 15 large recreational clubs that use parent volunteer coaches (with their public contact addresses), 8 YMCA associations, 5 national groups that could share Floodlight with many leagues, and the coach communities to help in. Also covers when to write (late January to February for spring) and the email rules: one at a time, personal, from hello@playfloodlight.com, only after you approve each one. Nothing changed on the live site.
- November 15, 2026: **Three actions now count as goals in Google Analytics.** Weekly list sign-ups (`weekly_signup`), Amazon link clicks (`affiliate_click`) and practices built (`plan_built`) are now marked as "key events", so Google Analytics reports them as conversions. No change to the website itself.
- November 15, 2026: **Water break and Huddle notes line up with the rest of the plan.** The coloured dot now sits on the same line as "HUDDLE · 56–60 MIN", so the note text starts at the left edge instead of being pushed in. When printed, these notes look like the drill headings (a thin line above, no box).
- November 15, 2026: **Tighter printed / PDF practice plans.** A drill can now continue onto the next page instead of jumping to a new page and leaving half a page blank (the sample U8 plan went from 5 pages to 4). The drill's heading always stays with its first lines, and each step, the "Say this out loud" box and the diagram are never split. The small coloured dots beside Warm-up, Water break, Game time and Huddle now print (before, browsers dropped them and left an empty gap). The cookie notice no longer prints on every page. The plan looks the same on screen.
- November 15, 2026: **First Season photo no longer cuts off the kids' shoes.** The homepage "Just volunteered? Start here" card now shows the photo in its own shape (3:2) at every screen size, so nothing is trimmed off the top or bottom.
- November 15, 2026: **Sub card: one card per half (or quarter).** Before, every substitution had its own big card, so a game made a long scroll. Now each half has one card: the kick-off line-up first, then one short row per whistle ("5:00 · ON Diego · OFF Chloe"). A full U10 game fits in two cards. The time, ON and OFF line up in straight columns, like a table.
- November 15, 2026: **Playing time game settings in one tidy list.** When a coach taps **Change**, the settings now show one per line (Players on the field, Halves or quarters, Minutes each, Subs every, Play with a goalkeeper), each with its name on the left and the control on the right, instead of a crowded two-column grid.
- November 15, 2026: **The age stays selected on the Playing time page.** Before, changing any number (players on the field, minutes, subs) un-highlighted the age button, which was confusing. Now the age stays highlighted, a small note says "Adjusted for your league", and a **Reset to U10 defaults** link (or whichever age) puts the standard numbers back.
- November 15, 2026: **Simpler "Your game" box on the Playing time page.** Picking an age already sets the match format, so the four number controls and the goalkeeper tick-box are now folded away. Coaches see the age buttons and one line (for example "4v4 · 4 quarters of 10 min · subs every 5 min · no keeper"), with a **Change** link to open the controls if their league is different. The box is less than half as tall on phones.
- November 15, 2026: **Less empty space between homepage sections on phones.** The age-group cards and the First Season card had a big blank band between them (128px). It is now 80px, and the other homepage sections are a little tighter on phones too. Desktop spacing is unchanged.
- November 15, 2026: **Removed the sticky "Build my practice" button on phones.** It hid the questions below it, so coaches couldn't tell there were more. The button now sits after the fourth question on every screen, and the age tip shows on phones again.
- November 15, 2026: **Mobile polish.** The example-plan card at the top of the homepage now sits just under the coach photo instead of over it, so the kids' feet are always visible (checked on phone, tablet and desktop). The printable league flyer has tighter padding, a smaller heading and a centred QR box on phones, so the text has more room; the printed version is unchanged.
- November 15, 2026: **SEO and AI-search (AEO) check of every page.** Crawled all 56 pages. Every page now has its own share title, description, address and image when the link is posted on WhatsApp, Facebook, X, Slack or read by AI tools (before, most pages showed the homepage's). Search descriptions are trimmed to what Google shows (about 155 characters) and titles to about 60, including all 40 drill pages. The printable league flyer is hidden from search so it doesn't compete with the leagues page. Article pages (age guides, First Season kit, gear guide) now say when they were last updated and have an image. The business details include the contact email. The sitemap shows the real dates pages changed. `llms.txt` (the summary AI assistants read) now covers "Run it at the field" and My team. Result: no duplicate titles or descriptions, one main heading per page, every image has a description.
- November 15, 2026: **Photos keep their main subject in view on every screen, and practice colours show on dark green.** Photos are now stored uncropped, and each spot on the page sets a focus point so the kids, coach and ball stay in the frame on phones, tablets and desktops (checked at 375, 640, 768, 1024, 1280 and 1440 px wide). The weekly-email box now shows its photo as a panel instead of a background, so the kids are never cut off. The practice timeline colours changed so none of them disappears on the dark green sections: Warm-up orange, Activity 1 green, Activity 2 violet, Game time pink, Water break sky blue, Huddle yellow. The example-plan cards on the age guides are a little brighter, and the link-preview image uses the new colours.
- November 15, 2026: **Gave all five photos one shared look** (same brightness, one grass green, muted colour, green-and-cream tint, matte finish, fine grain) using `scripts/grade-photos.mjs`.
- November 15, 2026: **Added photos to make the site less text-heavy.** Five free photos from Unsplash, cropped and given a warm colour grade to match the site: a coach in a team huddle in the homepage hero (with a small card of an example plan over it), a young player kicking next to "Written for the parent holding the bag of balls", a young team on the First Season card, a sunny park game behind the weekly-email box, and an overhead circle drill as a banner on the drill library. The full example-plan clipboard moved into "How it works". See "Photos" below.
- November 15, 2026: **Tag Manager now forwards `field_view_opened` to Google Analytics** (published as Tag Manager version 4, "Track Run it at the field"). Checked on the live site: the event reaches Analytics with the age group.
- November 15, 2026: **Added "Run it at the field".** Every practice plan has a new orange button that opens the plan full screen for use during practice: one drill, water break or huddle per screen, big text, a timer for each part, Next/Back at the bottom, swipe to move, and the screen stays on.
- November 15, 2026: **Simpler, less cluttered site (UX audit).** Compared Floodlight with the leading coaching apps and UX research; findings and sources are in `docs/ux-audit-2026-11.md`. Changes: the top bar stays pinned again (a style rule had broken it) and has a ☰ menu on phones with every tool; the builder's "Build my practice" button sticks to the bottom of phone screens; in every plan the field picture now comes right after the drill name on phones, and "Too hard? / Too easy?" and "You need" are shorter; the homepage lost 28% of its words (promises cut to three lines, age cards are one link each, shorter hero and How it works); removed the duplicate footer button.
- November 15, 2026: **Amazon is the only affiliate program.** Took TeamSnap, CJ, ProSoccer, Awin and the other programs out of the plan (the "What's next" list and `docs/growth-plan-affiliates-and-outreach.md`). Nothing changed on the live site, which only ever had Amazon links.
- November 14, 2026: **Usage events now reach Google Analytics.** In Tag Manager (version 3, "Send Floodlight usage events to GA4") a new tag sends every Floodlight action below to Google Analytics, with its details attached. In Analytics, 11 report fields were added (Age group, Practice focus, Plan source, Item, Floodlight page, Label, Store, Practice length, Players, Season week, Drill slot). Checked live: plan_built, weekly_signup and affiliate_click all showed up in Analytics Realtime (three test events on Nov 14).
- November 14, 2026: **Added My team.** Coaches save their team once on their device and the builder, playing-time planner and 8-week season plan open ready to go, with season weeks they can tick off. Privacy policy updated to say team details stay on the device.
- November 14, 2026: **Added the league share kit.** A "For leagues and clubs" page with an email blurb for coach coordinators, a printable one-page flyer with a QR code, and a "Send them this plan" link under every plan so coaches can email it to their assistant. **Set up the hello@playfloodlight.com mailbox (or forwarding to your inbox), because these pages show it.**
- November 14, 2026: **Added usage tracking.** Key actions (plans built, drills swapped, prints, shares, emails, sign-ups, Amazon clicks, playing-time prints) are now sent to Google Tag Manager and Microsoft Clarity. See "Usage tracking" below.
- November 14, 2026: **Added the gear guide** (`/soccer-gear-guide`), timed for Black Friday (Nov 19–30) and useful every August and March when parents shop for the new season. Honest advice ("check what your league provides first", "skip expensive cleats for growing feet"), with Amazon links. Added 10 new items to the gear list in `lib/affiliate.ts`.
- November 14, 2026: **New footer layout.** The logo, a one-line description and a "Build a practice" button on the left, then three labelled columns of links: **Tools** (Practice plan builder, Playing time planner), **Learn** (Drill library, Coaching guides, First season kit) and **Floodlight** (How it works, Privacy). The copyright and Amazon's required sentence sit in a thin strip at the bottom. Also centred the text inside six rounded buttons that sat slightly high on phones.
- November 14, 2026: **Cleaned up the 8-week season plan on the First Season kit.** Solid white cards instead of see-through ones, each week's own theme as the title ("Keep it close", "Turn and go"…) with the skill as a small tag, a clearer description for each week, and a "Build week 3 →" button that's easy to read. The new descriptions also appear in the weekly email. Every button and link on the site now shows the pointing-hand cursor on hover.
- November 14, 2026: **Added Amazon affiliate links (Associate ID `floodlight0d-20`).** "Shop on Amazon" links on the First Season gear list, a "Missing something?" row under every plan's packing list, a "Gear for a U8 team" box in each age guide, and a "Need gear?" line on each drill page. Links go to Amazon search results (so they never break when a product sells out), open in a new tab and are marked as sponsored for Google. A disclosure note sits next to every set of links, the footer carries Amazon's required sentence, and the privacy policy has a new "Affiliate links" section. Affiliate links are never put in emails (Amazon doesn't allow it).
- November 13, 2026: Added `docs/growth-plan-affiliates-and-outreach.md`: affiliate program research, product placement ideas, and a plan for reaching coaches through league coordinators.
- November 13, 2026: **Turned on the automatic weekly plan email (step 5).** Every Monday in season, coaching subscribers get that week's theme, a plan for each age group, a drill of the week and a tip. The 8-week season plan now lives in `lib/coaching/season.ts` and is shared by the email and the First Season kit page. Needs `CRON_SECRET` set in Vercel before it sends anything.
- November 13, 2026: **Added the First Season kit and Playing time planner (step 4).** New pages `/first-season` and `/playing-time`. Homepage has two new cards for them; the nav swaps "How it works" for "Playing time"; the footer links both; each age guide's game-day section links to the planner. Privacy policy now explains that player names and checklist ticks stay on the coach's device.
- November 13, 2026: **Added age-group coaching guides (step 3).** Four guides at `/guides/how-to-coach-u6-soccer` (and u8, u10, u12) plus a `/guides` page. Linked from the homepage age cards ("Read the U8 coaching guide"), every drill page ("New to coaching? U8 guide"), the top bar on bigger screens and the footer. Also corrected the field sizes shown in plans to match US Soccer's small-sided figures (U8 about 30 × 20, U10 about 55 × 35, U12 about 75 × 47 yards).
- November 13, 2026: **Added a page for every drill (step 2).** New drill library at `/drills` with age and skill filters, and 40 drill pages at `/drills/[name]`. Every drill in a practice plan now has a "Full drill guide" link. Added "Drills" to the top bar and "Drill library" to the footer, and listed all drill pages in the sitemap and `llms.txt`.
- November 13, 2026: **Removed everything from the old football site,** including the World Cup articles, daily recaps, stadium guides and their photos, old setup scripts and notes, the old dark styling, and add-on packages only the old site used. Old addresses redirect to the homepage. The footer no longer links to an archive. The unsubscribe page now matches the new look.
- November 13, 2026: **Search engine and AI assistant (SEO/AEO) improvements.** Added "Coach questions" answer sections to the homepage (8 questions) and builder page (4 questions), with matching question-and-answer data for Google. Added business and website details for search engines on every page, app details on the builder page, a branded share image for links sent on WhatsApp, Facebook, X and so on, a square logo icon, and a rewritten `llms.txt` (the summary AI assistants read). robots.txt now keeps search engines out of `/api/`, and the sitemap stops claiming archive pages change every day.
- November 13, 2026: **Fixed buttons and links that did nothing when clicked.** The Osano cookie banner blocks the code Next.js loads when moving between pages, so links now do a normal full page load. Also gave the World Cup archive page its own Google title.
- November 13, 2026: Corrected the hosting notes: the live site runs on Vercel, not Cloudflare.
- November 12, 2026: **Rebuilt Floodlight as a youth soccer coaching tool.** New light theme, new homepage, Practice Plan Builder with 40 drills and field diagrams, print/share/email, weekly email signup, new privacy policy. Retired all live score pages with redirects. Old World Cup articles and stadium guides kept as an archive.
- November 12, 2026: Moved the Google Search Console report into a new `private-reports/` folder (outside `public/`, so it never gets published) and told git to ignore that folder. Put any future analytics exports there.
- July 2026: Multi-league live scores (now retired).

## Articles and the publishing schedule

Articles are written ahead and published two a week (Tuesdays and Fridays) at 8:00 am US Eastern. The site checks every hour, so each one appears within an hour of that time, with no one needing to press anything. Before its day, an article is hidden on playfloodlight.com (its address shows "page not found") but shows in the Ship Studio preview and on Vercel preview links with a "Preview only" bar. Links between articles only appear once the article they point to is live.

| Date | Article | Address |
|---|---|---|
| Tue Nov 17 | 7v7 soccer rules for U9 and U10 | `/guides/7v7-soccer-rules` |
| Fri Nov 20 | 9v9 soccer rules for U11 and U12 | `/guides/9v9-soccer-rules` |
| Tue Nov 24 | 4v4 soccer rules for U6 to U8 | `/guides/4v4-soccer-rules` |
| Fri Nov 27 | 7v7 positions and formations | `/guides/7v7-soccer-positions-formations` |
| Tue Dec 1 | 9v9 positions and formations | `/guides/9v9-soccer-positions-formations` |
| Fri Dec 4 | How to stop kids bunching up | `/guides/how-to-stop-kids-bunching-up-soccer` |
| Tue Dec 8 | How to give every kid fair playing time | `/guides/fair-playing-time-youth-soccer` |
| Fri Dec 11 | Your first soccer practice, minute by minute | `/guides/first-soccer-practice-plan` |
| Tue Dec 15 | The build-out line, explained | `/guides/build-out-line-explained` |
| Fri Dec 18 | Soccer positions for kids | `/guides/soccer-positions-for-kids` |
| Tue Dec 22 | How to help shy kids be braver on the ball | `/guides/help-shy-kids-soccer` |
| Tue Dec 29 | Coach welcome letter to parents | `/guides/soccer-coach-welcome-letter-to-parents` |

Rules facts come from U.S. Soccer's small-sided standards (4v4, 7v7, 9v9), its Player Development Initiatives FAQ and the 2026–27 standards chart. Each article lists its sources. Check them every August and January.

## Photos
All photos are free under the [Unsplash License](https://unsplash.com/license) (free for commercial use, no permission needed; credit is appreciated but not required). They live in `public/photos/` as compressed `.webp` files at their original shape (not cropped), colour-graded to one shared look. Each page crops them with a **focus point** (the `object-[x%_y%]` part of the photo's class) so the main subject stays in view at every screen size.

| File | Used on | Photographer |
|---|---|---|
| `coach-huddle.webp` | Homepage hero | Adrià Crehuet Cano ([photo](https://unsplash.com/photos/children-playing-soccer-LIhB1_mAGhY)) |
| `first-kick.webp` | Homepage, "Written for the parent…" | Quilia ([photo](https://unsplash.com/photos/children-playing-soccer-on-grass-field-otYC4eoGJGg)) |
| `young-team.webp` | Homepage, First Season card | Matthew Osborn ([photo](https://unsplash.com/photos/a-group-of-young-children-playing-a-game-of-soccer-kD5u9TkMCUs)) |
| `sunny-park.webp` | Homepage, weekly email box | Simone Franchina ([photo](https://unsplash.com/photos/children-playing-soccer-in-a-sunny-park-y_sf8j3K2ZY)) |
| `drill-circle.webp` | Drill library banner | Kyle Hinkson ([photo](https://unsplash.com/photos/soccer-training-on-green-field-qKOwIJc7LgU)) |

**One shared look:** every photo goes through `scripts/grade-photos.mjs`, which gives them the same brightness, pulls all grass to one muted green, mutes the colour, tints shadows toward the site's dark green and highlights toward its cream, adds a soft matte finish and the same fine grain. Run new photos through it so they match.

**Article cover photos** live in `public/photos/articles/` (12 photos, same Unsplash License and colour grade). Each has a `.webp` for the page and a `-share.jpg` (1200 × 630) for link previews. The photographer is credited on each cover. They're made with `node scripts/grade-photos.mjs <originals> public/photos/articles <preview.jpg> articles`, and each photo's focus point is set both in that script and in the article's `cover.focus`.

**Age guide photos** live in `public/photos/guides/` (4 photos, same Unsplash License and colour grade, each with a `-share.jpg` for link previews). They're set in `lib/coaching/guides.ts` (`photo`) and made with `node scripts/grade-photos.mjs <originals> public/photos/guides <preview.jpg> guides`:

| File | Used on | Photographer |
|---|---|---|
| `guide-u6.webp` | U6 card and guide | Debra Brewster ([photo](https://unsplash.com/photos/AvGIpReokFM)) |
| `guide-u8.webp` | U8 card and guide | Quilia ([photo](https://unsplash.com/photos/O6YH7VuZT_A)) |
| `guide-u10.webp` | U10 card and guide | Baylee Gramling ([photo](https://unsplash.com/photos/R5eoT-c-jkY)) |
| `guide-u12.webp` | U12 card and guide | Alliance Football Club ([photo](https://unsplash.com/photos/2g7I-elXbl4)) |

**To swap a photo:** run the new original through `scripts/grade-photos.mjs`, replace the file in `public/photos/`, then check the focus point on phone, tablet and desktop so the main subject isn't cut off. Pick photos that show kids having fun rather than posed pros. The footer says "Photos from Unsplash."

## SEO and AI search
- **Every page's search and share details** come from `pageMeta()` in `lib/seo.ts`: give it a title (under ~50 characters; " | Floodlight" is added), a description (it's trimmed to ~155 characters at a word) and the page address. It sets the Google title and description, the canonical address, and the share tags. Use it for every new page. Add `noindex: true` for pages that shouldn't be in Google (personal tools, print versions).
- **Old addresses from the live-score site** answer "410 Gone" (see `proxy.ts`). Don't point them at the homepage again: Google treats that as a broken link.
- **When you change a page,** bump its date in `app/sitemap.ts` (and `dateModified` in the page's Article data for guides, the First Season kit and the gear guide).
- **New page or feature?** Add a line to `lib/llms.ts` so AI assistants can describe it. (Articles add themselves to `llms.txt` on their publish day.)

## How to Customize
- **To change colors:** Edit the `:root` section at the top of `app/globals.css`.
- **To add or edit a drill:** Add an entry in `lib/coaching/drills.ts`. Copy an existing drill and change the words. Pick a `diagram` from the list in `lib/coaching/types.ts`. The drill automatically gets its own page, a place in the library, the sitemap entry and its questions. Also add it to the "All drills" list in `lib/llms.ts`.
- **To change the playing-time presets** (players on the field, quarters or halves, sub timing per age): edit `FORMAT_PRESETS` in `lib/coaching/rotation.ts`.
- **To change the Amazon links:** everything is in `lib/affiliate.ts`. `AMAZON_TAG` is your Associate ID, and `GEAR` is the list of products with what each link searches for on Amazon. Change a search phrase to change what coaches see. Never add these links to emails.
- **To change the weekly email** (wording, layout, tips): edit `lib/coaching/weekly.ts`. The weekly themes and tips are in `lib/coaching/season.ts`. To change the day or time it sends, edit the `schedule` in `vercel.json` ("0 12 * * 1" means 12:00 UTC on Mondays).
- **To edit the First Season kit** (checklist, parent email, gear list, 8-week plan): everything is at the top of `app/first-season/page.tsx`.
- **To edit an age-group guide:** everything on the guide pages comes from `lib/coaching/guides.ts`. Change the text there. If you change a fact (like ball size or game format), also check `lib/coaching/ages.ts` and the homepage questions in `lib/coaching/faq.ts` so they still agree.
- **To change the wording on drill pages** (the opening sentence, the 5 questions, the similar-drills picks): edit `lib/coaching/drill-pages.ts`.
- **To change session timings:** Edit `TIMINGS` in `lib/coaching/plan.ts`.
- **To add a new page:** Create a folder in `app/` with a `page.tsx` file.
- **To edit the coach questions and answers:** Edit `lib/coaching/faq.ts`. `HOME_FAQ` is on the homepage, `BUILDER_FAQ` is on the builder page. Start each answer with the direct answer in one sentence, because Google and AI assistants often quote just that sentence.
- **To change the share image** (the picture shown when someone shares a link): edit `app/opengraph-image.tsx`.
- **To update what AI assistants read about the site:** edit `lib/llms.ts` (served at `/llms.txt`).
- **To edit an article:** each article is one file in `lib/articles/content/`. Change the words there. Text can use `**bold**` and `[link text](/address)`. Add `updated: "2026-12-20"` when you change a live article, so Google sees the new date.
- **To add an article:** copy an existing file in `lib/articles/content/`, change the slug, words, cover photo and `publishOn` date, then add it to the list in `lib/articles/index.ts`. It goes live by itself at 8:00 am Eastern on that date.
- **To move an article's date:** change its `publishOn` in its file (and the comment next to it in `lib/articles/index.ts`).
- **When you change the coaching pages,** update the `coachingUpdated` date in `app/sitemap.ts` so search engines re-read them.
- **To rebuild the Etsy Season Packs** (after changing drills, the 8-week plan, an age guide or the playing-time presets): run `node scripts/season-pack/build.mjs` in the project folder. It needs Google Chrome and an internet connection, takes a few minutes, and writes everything to `products/season-pack/`: the four PDFs, the listing photos, and an `etsy-upload-kit` folder (plus a zip of it) with one folder per Etsy listing holding its PDF(s), `photo-1`, `photo-2`… in upload order and a `listing.txt` with the title, tags and description. That folder is kept off GitHub on purpose. The page layouts and the listing text are in `scripts/season-pack/render.tsx`; prices are in `PRICE` near the top. If you change a PDF, re-upload it to its Etsy listing (Edit listing → Digital files).
- **Links between pages:** use a plain `<a href="...">`, not Next.js `<Link>`. The Osano cookie banner blocks the code `<Link>` needs, so `<Link>` clicks silently do nothing on the live site.

## What's next (the plan)
1. ~~Practice Plan Builder~~ ✅
2. ~~A page for every drill~~ ✅
3. ~~Age-group guides~~ ✅
4. ~~First Season kit and playing-time planner~~ ✅
5. ~~Automatic weekly plan emails~~ ✅
6. Earning money: ~~Amazon affiliate links~~ ✅. Amazon is the only affiliate program for now (other programs dropped from the plan on November 15, 2026). An optional paid plan can be considered later, once Analytics shows how coaches use the tools. Products, placements and how to reach coaches through their leagues are in `docs/growth-plan-affiliates-and-outreach.md`.

## Usage tracking (what coaches do)
The site records these actions in Google Tag Manager, which forwards them to Google Analytics 4 (tag "GA4 Event - Floodlight usage events"), and in Microsoft Clarity. Nothing personal is sent: no names, no emails.

| Event | When it fires | Extra details |
|---|---|---|
| `plan_built` | Build my practice or New mix | source (form or new_mix), age, players, length, focus |
| `drill_swapped` | Swap drill | slot, age |
| `plan_printed` / `plan_shared` | Print / Share buttons on a plan | age |
| `plan_emailed` | Plan emailed to self | weekly_opt_in |
| `weekly_signup` | Weekly list signup | page |
| `affiliate_click` | Any Amazon shop link | item, page |
| `rotation_printed` / `rotation_copied` | Playing time planner Print / Copy | players, on_field |
| `template_copied` | Parent welcome email copied | label |
| `checklist_ticked` | First Season checklist item ticked | item |
| `season_week_clicked` | "Build week N" on the 8-week plan | label |
| `plan_sent_to_assistant` | "Send them this plan" email link under a plan | – |
| `flyer_printed` | Print button on the flyer | – |
| `team_saved` | My team saved (page or builder) | age, players, length, has_names, source |
| `season_week_done` | Week ticked off on the season plan | week |
| `field_view_opened` | "Run it at the field" opened on a plan | age |
| `drill_plan_clicked` | "Build a practice with this drill" | label (drill) |

**Where to see them:** Google Analytics → Reports → Engagement → Events (click an event to see its details, such as age group). Realtime shows them within seconds. To count an action as a "key event" (a goal), go to Admin → Events → Recent events and click the star next to it. New events take up to a day to appear in that list.

**Key events (goals) in Google Analytics:** `weekly_signup`, `affiliate_click` and `plan_built` (starred on November 15, 2026). They show up in Admin → Events → Key events and in Reports as key events from that day on.

**Adding a new event:** add its name to the trigger "CE - Floodlight usage events" in Tag Manager (the list of names), and if it has a new detail, add a Data Layer Variable and a row in the tag's Event Parameters. Then Submit → Publish.

The code is in `lib/track.ts` (sending) and `components/TrackClicks.tsx` (Amazon links and anything with a `data-track` label).

## Deployment
- **Domain:** playfloodlight.com
- **Hosting:** Vercel (team "interfacelabpro-4696s-projects", project "floodlight"). Connected to GitHub: every change merged into `main` goes live automatically, and every pull request gets a private preview link (you need to be signed in to Vercel to open it).
- **Domains:** `playfloodlight.com` and `www.playfloodlight.com` are both on Vercel. The site itself sends `www` visitors to `playfloodlight.com`.
- **Settings (API keys):** in Vercel → floodlight → Environment Variables. Email needs `RESEND_API_KEY` and `RESEND_FROM_EMAIL`; the email list needs the three `SUPABASE` keys; the weekly email needs `CRON_SECRET` (any long random password).
- **Scheduled jobs:** `vercel.json` tells Vercel to run the weekly email every Monday. You can see past runs in Vercel → floodlight → Settings → Cron Jobs.
- The project also contains Cloudflare files (`wrangler.jsonc`, `npm run deploy`) from an earlier experiment. They're not used for the live site.
- **Analytics:** Google Tag Manager (Google Analytics + Microsoft Clarity), Vercel Analytics component
