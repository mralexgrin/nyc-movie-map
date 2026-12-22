# Engagement Audit: New York movie map

**Date:** 2026-12-21 · **Method:** Played in the browser at phone size (375x812), plus code reading
**Modules evaluated:** none (no social, payments or live content yet)

## Summary
| Stage | Score | Verdict |
|---|---|---|
| 1 The Itch | 1/3 | "Where was that filmed?" is a real itch, but the app opens on a map, not on that question. |
| 2 First Session | 2/3 | The ride is a real Wow, but it sits below the map and competes with four other choices. |
| 3 Core Loop | 1/3 | The ride ends on "Ride again" or "Explore the map". Nothing leads to a next thing. |
| 4 Coming Back | 0/3 | Nothing is saved. Reloading erases the ride. |
| 5 Months Later | 1/3 | 24 drawn films and one ride. The other city-list locations are grey dots. |

**Top 3 fixes:** 1. Open on a moving scene and a question. 2. Make the phone map tappable. 3. Save what you've found.

## First-session Wow Test
*Estimated user time. Screenshots in `docs/engagement-audit/`.*
- First meaningful action: about 0:06, 1 tap, 0 fields
- First win: none (nothing to guess, earn or keep)
- First Wow: about 0:13, about 7 seconds after tapping Start the ride
- Goods or Wows : Not Goods = 4 : 4 (target 3 : 1)

| Time | What happened | Feeling | Label |
|---|---|---|---|
| 0:00 | [Map, search, Hail a cab, ride ticket and film strip all at once](engagement-audit/01-first-screen.jpg) | Which one? | Not Good |
| 0:03 | At this zoom only 10 of 24 pins can be tapped at their centre; the rest are covered | Can't hit Midtown | Not Good |
| 0:06 | Start the ride, cab moves at once | Here we go | Good |
| 0:13 | Tiffany's sketches itself, quote writes in | Lovely | Wow |
| 0:20-1:10 | Three more stops; drives of about 6 to 10 seconds, skippable | Pleasant | Good |
| 1:10 | [Receipt with total and route](engagement-audit/02-ride-end.jpg) | Nice ending | Good |
| 1:15 | Only "Ride again" or "Explore the map" | Now what? | Not Good |
| later | Reload: 0 items saved, 0 films stamped | It forgot me | Not Good |

## Stage findings
### 1. The Itch (1/3)
"Every time I recognise a New York corner in a movie, I want to know where it is." The app answers this only after you search or browse. A second itch, standing on a street and wondering what was shot there, has no feature yet (no location code in `sketch/`). [H p.24-41]

### 2. First Session (2/3)
No sign-up, one tap to the ride, a strong arrival. Gaps: too many choices at the first moment [H p.32], and no early win [EW p.53-55].

### 3. Core Loop (1/3)
Watch, quote, drive on. The viewer never does anything but tap Next, and the [film card](engagement-audit/03-film-card.jpg) has no "next scene" step. The restart step is missing. [EW p.181-186]

### 4. Coming Back (0/3)
No saved progress, no sharing button, no reminder, no visible collection. Films opened are remembered only until reload. [H p.98-108]

### 5. Months Later (1/3)
Content is the limit: every scene is drawn by hand in code. The city list stops at 2006.

## Ethics flags
None found in the app today. For what comes next:

| Mechanic | Label | Guardrail |
|---|---|---|
| Scene of the day | Safe | One a day, then "That's today's scene". Past days stay open. |
| Collection | Safe | Nothing expires. |
| Streak | Watch | Leave out for now. If added: count total days, never reset to zero. |
| Near me | Watch | Ask for location only on tap; use it on the phone, never store or send it. |

## Ranked fixes
| # | Fix | Stage | Why | Impact | Effort | Risk |
|---|---|---|---|---|---|---|
| 1 | Cold open: one full-screen moving scene, its quote, "Where in New York is this?" and three answers. The answer pulls back to reveal the map. | 1, 2 | Win First, Win Fast [EW p.53-55] | High | M | Safe |
| 2 | Phone map: group overlapping pins into one numbered stack; tap to spread. Swipe the card for the next nearest scene. | 2, 3 | Remove effort first [H p.44-56] | High | M | Safe |
| 3 | My New York: scenes found, stamped and kept on the device, empty slots visible. | 4 | Trophy case [EW p.168-171] | High | S | Safe |
| 4 | Next step on every ending: next ride, or nearest unseen scene. | 3 | Restart step [EW p.181-186] | High | S | Safe |
| 5 | Scene of the day, with a shareable result. | 4, 5 | Optional daily [EW p.153-156] | High | M | Safe |
| 6 | Then and now: the drawing beside a present-day photo of the place, plus filmed-here or set-here story. | 3 | Useful variety [H p.81-89] | High | L | Safe |
| 7 | Near me: scenes within walking distance. | 1 | Cue at the itch moment [H p.41] | Medium | M | Watch |

## Not verified
- Real phone, sound, screen reader and reduced-motion use.
- Whether people come back: needs about 5 people trying it, then again a week later.
- Photo sources and rights for then-and-now.
- Most quotes and facts outside the four ride films.
