# Autonomy log

## 22 December 2026
**Decisions**
- Direction: "New York is the set". Alternatives set aside: retouched stills (rights), flat illustration (too close to the sketch).
- 3D is drawn live with three.js, not pre-rendered video: you can look around, and the whole site stays small.
- Live since 22 December 2026, approved by the owner. GitHub Pages serves `main`, so a change goes live when its pull request is merged.
- Nine films have no reliable account of why the place was chosen. Those show what happened there instead.
- Pins moved or added where research showed the old one was wrong: see `tools/films.mjs`.
- The daily game has no streaks or reminders on purpose: come back because it is fun, not to protect a number.
- Engagement audit run on the live app; six fixes built. A set counts as wrapped only when its three close-ups and its place have been seen, not when it is opened. Sets visited before this change stay marked as visited.
- What the device remembers: `nyc-sets`, `nyc-looks`, `nyc-guess`, `nyc-hello`. Nothing is sent anywhere.

- Four sets added. New films live in `docs/films-more.json`. Rear Window and Uncut Gems were shot on stages, so both say "Set here", and their pages say so.
- West Side Story joins two real places in one set: West 68th Street and the East 110th Street playground. The page says so.

**Four branches combined, 22 December, afternoon**
- Sets now load only when needed, so Name the movie builds its puzzle from the film list and fetches each set as it comes up.
- My walk waits for the map data. Red posts already saved are kept if someone adds a place before it arrives; a test covers this.
- Two Spider-Man close-ups are left out of the puzzle because the suit gives the answer away.

**After an independent code review**
- Nine bugs fixed, most of them on slow connections: the map, walk, game answers or cab ride could stay hidden behind a set's photograph. A new `slow` test part holds files back or drops them.
- Left as it is: a page opened offline could, after reconnecting, load a newer set file with older code. Its set may then ask for a reload. Worth fixing if set files change often.

**For a person to check**
- Facts rated "medium" in `docs/facts.json` rest on one source or on search excerpts. Read those sources before promoting the site widely.
- "If you go" notes change. The Plaza is due to close in January 2027.
- Short movie quotes and store names appear as references. Get a view on this before any commercial use.
- Offline use, speed and accessibility were tested in Chrome and in Safari on a simulated iPhone, not on a real phone or with someone who uses a screen reader. Fonts still come from Google.
- Not tested on a real phone, or by ear: sound levels were measured, not listened to.

**Next:** see [ROADMAP.md](ROADMAP.md).
