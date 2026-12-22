# Engagement audit: New York is the set

**Date:** 2026-12-22 · **Method:** Played on the live site at phone size (390x844) with nothing saved, plus code reading
**Modules evaluated:** Live ops (the daily round). No social or payments.

## Summary
| Stage | Sketch | Now | Verdict |
|---|---|---|---|
| 1 The Itch | 1/3 | 2/3 | Answers "where was that filmed?" for 24 movies. You can't look up the one in your head. |
| 2 First Session | 2/3 | 2/3 | A Wow in the first second. No win unless you happen to choose Guess. |
| 3 Core Loop | 1/3 | 2/3 | Always a next set. But it's all "next", and finishing a set isn't noticed. |
| 4 Coming Back | 0/3 | 1/3 | Visits and today's score are kept, but the front page ignores both. |
| 5 Months Later | 1/3 | 1/3 | 24 sets, and the daily round repeats its pictures every four days. |

**Top 3 fixes:** 1. Open with a question people can win. 2. Make finishing a set count. 3. A front page that knows you.

## First-session Wow Test
*Estimated user time, not tool time. Screenshots in `docs/engagement-audit/`.*
- First moving picture: 0.6 s
- First meaningful action: about 0:05, 1 tap, 0 fields
- First win: none on the main path
- First Wow: about 0:01, the set itself. A second at about 1:10, rising from the set to the city
- Goods or Wows : Not Goods = 6 : 5, plus one Yuck (target 3 : 1)

| Time | What happened | Feeling | Label |
|---|---|---|---|
| 0:01 | A tiny, moving film set fills the screen | Ooh | Wow |
| 0:05 | "Step onto a set", the camera moves in | Easy | Good |
| 0:12 | First close-up and its fact | I didn't know that | Good |
| 0:20-0:45 | Next, next, next | Just tapping | Not Good |
| 0:50 | Why this place, and what's there today | Interesting | Good |
| 0:55 | [Every part seen, nothing marks it](engagement-audit/06-no-finish.jpg) | Did I finish? | Not Good |
| 1:10 | Rises out of the set onto the map | Lovely | Wow |
| 1:15 | "Next: Joker, 0.9 miles from here" | Sure | Good |
| 1:40 | [Back to the front page: Joker's quote is stuck over another movie](engagement-audit/04-stuck-quote.jpg) | Broken | Yuck |
| 1:42 | The front page is the same as before, and its button leads to a set already seen | It forgot me | Not Good |
| 1:50 | [Seen sets look like unseen ones](engagement-audit/05-no-progress.jpg); the wall is 6 screens long | Where was I? | Not Good |
| 2:00 | Thinks of another movie. No way to look it up | Oh well | Not Good |

## Stage findings
**1. The Itch.** "Every time I recognise a New York corner in a movie, I want to know where it is." [H p.24-41] The map holds 217 more city locations, but only as unnamed red posts.

**2. First Session.** No sign-up, no waiting. Missing: an early win. [EW p.53-55]

**3. Core Loop.** Look, learn, rise to the map, go to the nearest unseen set: the restart step works. [EW p.181-186] The pinch point is the middle, where the visitor only taps Next, and there's no completion beat. [H p.78-79]

**4. Coming Back.** `nyc-sets` and `nyc-guess` are saved, yet only one small line shows it. Progress that can't be seen doesn't pull anyone back. [EW p.168-171]

**5. Months Later.** Hand-built sets run out. The close-ups (72) and city list (217) are unused material. [H p.86-88]

## Ethics flags
None found. The daily round has no streak, and says when the next one comes. Would we use it, and does it leave people better off? Yes to both. Guardrails for what's next: progress never expires or resets, no reminders unless asked for, and location stays on the device.

## Ranked fixes
| # | Fix | Stage | Why | Impact | Effort | Risk | |
|---|---|---|---|---|---|---|---|
| 1 | Clear the last quote when going home | 2 | Fix Yucks first [EW p.37] | High | S | Safe | **Built** |
| 2 | First visit opens with "Where in New York is this?" and three answers, on the set in view | 2 | Win First, Win Fast [EW p.53-55] | High | M | Safe | **Built** |
| 3 | Finishing a set is a moment: "That's a wrap", a stamp, how many of 24, and what finishes the borough | 3, 4 | Completion beat [H p.78-79], trophy case [EW p.168-171], nested goals [EW p.165-168] | High | M | Safe | **Built** |
| 4 | The front page knows you: carry on where you left off, or today's set; today's score on the button | 4 | Stored value [H p.98-103], pre-seeded session [EW p.103-106] | High | M | Safe | **Built** |
| 5 | Search any movie, street or director, across the sets and the city's list | 1 | Shortest path from itch to answer [H p.44-56] | High | M | Safe | **Built** |
| 6 | A proper picture when the link is shared | 2 | Shareable Wow [EW p.14-17] | Medium | S | Safe | **Built** |
| 7 | My walk: save places, get walking directions through them | 4 | Investment that pays back in real life [H p.98-108] | High | M | Safe | **Built** |
| 8 | Harder daily round: name the movie from one close-up | 5 | Renewable challenge [EW p.177-181] | High | M | Safe | **Built** |
| 9 | Near me | 1 | Cue at the itch [H p.41] | Medium | M | Watch: ask only on tap, never store | Later |
| 10 | Add to home screen, works offline | 4 | Owned trigger without notifications | Medium | M | Safe | **Built** |

## How we'll know
No tracking is installed. Watch five people use it cold: at least 4 answer the first question, 3 finish a set, and 2 open it again within a week without being asked.

## Not verified
- Real phone, Safari, screen reader.
- Whether people actually come back.
