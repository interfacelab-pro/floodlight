# Floodlight UX audit, November 2026

*Reviewed 15 November 2026 on a phone-sized screen (375 px wide) and on desktop, against the leading youth coaching apps and published UX research.*

## What the best apps do

| App | What it gets right | What we take from it |
|---|---|---|
| **MOJO** (most-used free app for US volunteer coaches) | Builds a practice "at the tap of a screen", lists the equipment needed, flags water breaks, adjusts when fewer kids show up | One obvious action. Defaults already filled in. Floodlight already matches this. |
| **CoachFrank** (Player Development Project) | A plan from age, group size, length, difficulty and focus "in under a minute" | The same promise as ours. Speed is the product, so nothing should stand between the coach and the button. |
| **The Coaching Manual, Coachbetter** | Huge libraries (700 to 6,000+ items) | Size makes them slow to use. Floodlight should stay small and focused rather than try to match them. |

Sources: [Saideline's 2026 roundup](https://www.saideline.com/blog/best-soccer-practice-planning-apps/), [The Coaching Manual's comparison](https://www.thecoachingmanual.com/football-coaching-apps-compared), [Youth Sports Coaching](https://youthsportscoaching.com/best-youth-sports-coaching-apps/), [MOJO launch coverage](https://www.prnewswire.com/news-releases/mojo-brings-the-magic-back-to-youth-sports-innovative-new-app-makes-coaching-easier-and-youth-sports-fun-again-for-millions-of-kids-and-families-301224426.html). Most roundups are written by app makers, so read them as descriptions, not independent rankings.

## What UX research says about this kind of tool

1. **Cut the words.** Nielsen Norman Group found 79% of people scan a page and only 16% read word by word. Making text concise improved measured usability by 58%; concise, scannable and plain together improved it by 124%. ([NN/g](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/))
2. **Show the essentials first, the rest one step away.** This is called progressive disclosure. NN/g's advice: keep it to two levels at most, and label the control that reveals more so people can predict what's behind it. ([NN/g](https://www.nngroup.com/articles/progressive-disclosure/))
3. **One main action per screen.** More choices mean slower decisions (Hick's law). The evidence for strict "one button only" rules is mostly marketing case studies, so treat it as direction, not law. ([UX Magazine](https://uxmag.com/articles/hicks-law))
4. **Design for the field, not the desk.** Coaches use Floodlight outdoors, one hand holding a phone, the other a bag of balls, with kids running around. Advice from field-tool designers: build the smallest useful interaction for each task, keep controls within thumb reach, and use large tap targets. ([Smashing Magazine](https://www.smashingmagazine.com/2020/02/design-mobile-apps-one-hand-usage/), [Apario](https://blog.apario.net/on-writing-software-for-people-who-work-outside))
5. **Glanceable beats readable.** Information that must be taken in within a few seconds, while attention is split, should lead with a picture or a number, not a paragraph.

## What we found on Floodlight (before the changes)

| # | Finding | Where | Severity |
|---|---|---|---|
| 1 | **The top bar didn't stay pinned.** A stray style rule overrode it, so on a long plan the logo and menu scrolled away. | Every page | High |
| 2 | **On phones, most tools couldn't be reached from the top bar.** Only "Drills" and "Build a plan" showed. Playing time, My team, age guides and the First Season kit were only in the footer. | Every page, phone | High |
| 3 | **The "Build my practice" button was two screens down** on phones, below four sets of choices that already have sensible defaults. | Practice builder | High |
| 4 | **The drill picture came last** on phones, after the steps, cues and options. Coaches glance at the picture first. | Every plan | Medium |
| 5 | **The homepage was long:** 607 words over about 9.5 phone screens, with three calls to action in the hero and two links on every age card. | Homepage | Medium |
| 6 | **Repeated and wordy copy.** "How it works", the four promise cards and the hero all said the same thing at length. | Homepage, builder | Medium |
| 7 | **Duplicate footer button** ("Build a practice" next to "Practice plan builder"). | Footer | Low |
| 8 | A practice plan is about 10 phone screens long. That's mostly useful detail, but the "easier / harder" boxes and the equipment list took more room than needed. | Every plan | Low |

## What we changed

- **Top bar pinned again**, and given a phone menu (the ☰ button) with every tool: Practice builder, Drills, Age guides, Playing time, First season kit, My team.
- **Practice builder:** the Build button now sticks to the bottom of the screen on phones, so you can build straight away. Removed a sub-heading and shortened the intro. "What to work on" is now two columns on phones instead of five tall rows.
- **Practice plans:** on phones the field picture now comes right after the drill name. "Too hard? / Too easy?" are two short lines instead of two boxes. "You need" is one line.
- **Homepage:** 607 → 439 words (−28%) and about 1,300 px shorter on a phone. The hero now has one main button plus the example link. The four promise cards are now three one-line points. Each age card is a single link to its guide. "How it works" is shorter.
- **Footer:** removed the duplicate button.

## Next, if you want more

- **"At the field" view of a plan:** one drill per screen, big text, swipe to the next, screen kept awake. This is the biggest remaining win for coaches using a phone during practice.
- **First Season kit** (1,121 words) and the **gear guide** (865 words): split each into short sections that open on tap.
- **Drill library:** add filters for age and focus at the top, and show the picture on each card.
- **Test outdoors in sunlight:** check contrast of grey text (the muted colour) on a phone at the field.
