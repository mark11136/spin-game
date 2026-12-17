# Pop Atlas — Codex Handoff

You build version 1.0 from this repository. Everything you need is here. Binding order: Charter > GDD > `content/*.json` > other docs > code.

## 1. Before you start

1. Read in the order given in `AGENTS.md`.
2. Run `node tools/validate-content.mjs`. It must print `OK`.
3. Run `node tools/simulate-reference.mjs --check`. All pacing checks must pass.
4. Run `node tools/procedural-reference.mjs` and open `docs/reference/procedural_sheet.html`. This is how pages must look without AI art.
5. Look into `art/source/`. If masters exist, the pipeline uses them; if not, everything falls back to drawings. Never wait for art.

## 2. Build order

| # | Milestone | Done when |
|---|---|---|
| 1 | Project skeleton: Vite, TypeScript strict, Pixi v8, Preact, typed content loader generated from `docs/DATA_CONTRACT.md` | The content loads with full types in the browser |
| 2 | Core rules without UI: seeded random numbers, clock, save with versions, metrics bus, `GameServer` and `LocalGameServer` | Unit tests cover the outcome table, costs, Ink, rewards and claims |
| 3 | Simulation on the real rules | Results are inside the bands and within 5% of the reference tool |
| 4 | Procedural art renderer in Pixi: landmark, background, stages, flopped | All 300 pages render; contact sheets look like the reference |
| 5 | Main screen, press, Pressure, Foil flow, build sheet with pull-tabs, page completion and travel | Pages 1 to 3 are playable and feel good |
| 6 | Pranks, Capers, Paperweights, Margin News, rivals | A full core loop |
| 7 | Tutorial and scripted presses, chapter scenes | Section 6 below plays exactly as written |
| 8 | Foldlings, Topsy Page, Bookmarks, Atlas Index | |
| 9 | Stamps, parcels, swaps, Scrap Bench, companions | |
| 10 | Daily systems, Pen Pals, Book Club, Ribbons, inbox, notifications | |
| 11 | Event engine, calendar, skins, all archetypes, tournaments, Library Card | Every event type can be opened with a debug clock |
| 12 | Nine minigames | Average scores within 10% of `averageScore` with a scripted player |
| 13 | Shop in TEST MODE, `SHOP_MODE`, store and ad adapter stubs | |
| 14 | Audio engine, haptics, settings, accessibility | |
| 15 | Art pipeline, font build, icons, Capacitor projects, performance, screenshot tour, store assets | Charter §9 |

Play the game at the end of every milestone. Feel comes before features: milestone 5 is not finished while pulling a tab is not fun.

## 3. What drives what

| File | Drives |
|---|---|
| `01_GDD.md` | All rules |
| `02_ECONOMY.md` | Meaning of the numbers, simulation rules, shop principles |
| `03_UI_UX_SPEC.md` | Every screen, component, motion, sound and string |
| `04_BRAND_BOOK.md` | Colors, fonts, icon, store texts, characters |
| `05_ART_DIRECTION.md` | Art pipeline, procedural drawing |
| `06_AUDIO_DIRECTION.md` | Sound engine and recipes |
| `07_LIVEOPS_PLAN.md` | Events in readable form, calendar |
| `08_COMPLIANCE.md` | Odds screens, `SHOP_MODE`, texts that must not change |
| `09_ART_PROMPTS_CHATGPT.md` | Names and contents of the masters, how sheets are laid out |
| `themes.json` | Pages, story, map, music and art per page |
| `slot.json` | Press, Pressure, Topsy Page, scripted start |
| `economy.json` | Costs, Ink, Pranks, Capers, Foldlings, Bookmarks, absence, rewards for pages |
| `progression.json`, `tutorial.json` | Unlocks and teaching |
| `cards.json`, `chests.json` | Albums, parcels, Scrap Bench |
| `companions.json`, `rivals.json`, `social.json` | Characters and simulated people |
| `events.json`, `liveops_calendar.json` | Event engine, minigames, schedule |
| `daily.json`, `shop.json`, `notifications.json`, `cosmetics.json` | The systems they are named after |
| `procedural_art.json`, `art_manifest.json`, `audio_manifest.json` | Asset engines |
| `vocab.json` | Allowed terms and the list of metrics |
| `strings/en.json` | All UI text |

## 4. GameServer interface (minimum)

All methods return promises and the changed parts of the state, so that a network version fits later.

```ts
interface GameServer {
  load(): Promise<GameState>;
  press(pressure: number): Promise<PressResult>;                    // outcome, rewards, next action token
  resolvePrank(token: string, target: PrankTarget, doodleId: string): Promise<PrankResult>;
  getPrankTargets(): Promise<PrankTargets>;                         // random, revenge, pals
  getCaperCovers(token: string): Promise<CaperCover[]>;
  caperChoose(token: string, coverId: string): Promise<void>;
  caperLift(token: string, flap: number): Promise<LiftResult>;
  caperLeave(token: string): Promise<CaperResult>;
  build(slot: number, pull: { released: number } | "tap"): Promise<BuildResult>;  // server decides if it was crisp
  smooth(slot: number, keepDoodle: boolean): Promise<SmoothResult>;
  travel(): Promise<TravelResult>;
  setFoldlingPattern(id: string): Promise<void>;
  placeBookmark(slot: number, themeIndex: number): Promise<void>;
  collectRoyalties(): Promise<Reward[]>;
  getWhileAwayReport(): Promise<NewsStory[]>;
  openParcel(chestId: string, count: number): Promise<ParcelResult>;
  buyParcel(chestId: string): Promise<void>;
  scrapBench(id: string, cardId?: string): Promise<void>;
  getSwaps(): Promise<SwapOffer[]>; acceptSwap(id: string): Promise<void>; requestStamp(cardId: string): Promise<void>; giveStamp(cardId: string): Promise<void>;
  feed(companionId: string, foodId: string): Promise<void>;
  getPenPals(): Promise<PenPal[]>; sendGifts(ids: string[]): Promise<void>; claimGifts(ids: string[]): Promise<Reward[]>;
  getClub(): Promise<Club | null>; joinClub(id: string): Promise<void>; claimClubTier(n: number): Promise<Reward[]>;
  getEvents(now: number): Promise<EventInstance[]>; claimMilestone(instanceId: string, step: number): Promise<Reward[]>; getLeaderboard(instanceId: string): Promise<Row[]>;
  startMinigame(instanceId: string): Promise<MinigameSession>; finishMinigame(session: string, log: unknown): Promise<MinigameResult>;
  openFortune(color: string, number: number, flap: number): Promise<FortuneResult>; tearCalendar(): Promise<Reward[]>; claimErrand(id: string): Promise<Reward[]>; rerollErrand(id: string): Promise<void>; claimRibbon(id: string): Promise<Reward[]>; shakeBottle(): Promise<Reward[]>;
  sandboxPurchase(productId: string): Promise<Reward[]>;
  claimInbox(id: string): Promise<Reward[]>;
}
```

## 5. Tricky areas and exact answers

**Press and rewards**
1. Draw the outcome, apply it to the state and save **before** the drums move. If the app is killed, the rewards are there at the next start. An unfinished Prank or Caper is offered again with the same token.
2. Mark as claimed, save, then grant. Otherwise a parcel inside a milestone can raise the same milestone again.
3. Multipliers for Pranks and Capers multiply each other in this order: base → revenge or Page of the Day → (1 + Snip bonus) → event → Topsy → Pressure. Round once at the end.
4. An already running chain (Topsy Page, Boat Foldling) keeps its own Pressure even if Ink is empty.
5. Free presses do not count as `ink_spent` but do count as `press`, for tokens and for Folds.
6. Blot's free press counts all presses, also free ones; the counter is saved.
7. If Topsy Evening changes a weight, the odds panel must show the changed table.
8. The mercy counter ignores scripted presses. Until the scripted Crumple triple has fired, `out_crumple3` has weight 0 in random draws.

**Ink and time**
9. Keep Ink as a whole number plus the timestamp of the last drop. On load: add `floor(elapsed / 480)` up to the cap, move the timestamp by whole drops. At or above the cap the timestamp follows the clock.
10. Leaky Inkwell: integrate regeneration over the event windows inside the elapsed time, also offline.
11. If the clock jumps back, keep the larger of saved and current time for regeneration, daily resets and events, and show the clock notice once. Forward jumps are accepted.
12. Day borders are 00:00 UTC, also for the weekly Errand meter (Monday 00:00). Events and the Book Club week change on Monday 08:00 UTC, together with the calendar. Both are intended. Show all times as countdowns, never as clock times.

**Pages**
13. Leftover Foil keeps its number at a page turn.
14. Rewards in CU use the coin unit of the moment of granting. Inbox items store CU.
15. If a Prank hits while the last level is missing, the page can be completed only after smoothing. The while-away plan never flops a page whose five pop-ups are complete, because such a page is turned at once; if the player closed the app before turning, skip Pranks for that absence.
16. Price and gold zone position are fixed when the tab appears.
17. Page 300 shows the ending; Second Printing is described in GDD section 2.

**Pranks and Capers**
18. Juno is a fixed rival outside the pool of 120 and returns in the pool after page 3 with normal rules.
19. In the tutorial Caper, place creaky flaps only where the player has not lifted after 3 lifts: draw the layout in advance and swap a creak with an unlifted foil flap when needed, the same trick as the first safe lift.
20. The arrow uses the angle from the lifted flap to the Mother Lode, rounded to 45°. After the Mother Lode is found, later foil flaps show no arrow.
21. Reaching 6 lifts without waking the cat is a clean getaway.

**Absence**
22. When the app goes to the background, draw the plan for the next 72 hours from the seed: times of Pranks, blocks and the Caper. Schedule notifications from it. On return, apply only the part that has happened.

**Stamps**
23. Parcels granted before page 4 wait in the inbox.
24. When an album season ends during a session, finish the current parcel with the old album, then switch.
25. The pity counter counts parcels with at least 1 Stamp. Extra Stamps from First-Class Day are drawn before the guarantee is checked.

**Events**
26. Instance ID = event ID + start time. Results of finished instances are calculated at the next start, also after weeks, in order of their end time.
27. Skins are chosen at the start time of the instance.
28. Tournament expectation: mean Ink use of the last 7 days × days of the event × token rate. With less than 3 days of history use `newPlayerInkPerDay`. The token rate comes from `sources` and the outcome table.
29. Build Relay: read `rivalFinishHours`. If the player travels to a new page, the ribbon stays where it was.
30. Great Paper Quilt: the 26 member patches appear evenly over 72 hours on seeded cells that are still empty. A lone player cannot always finish the quilt; lines still pay.
31. Crumple's Tantrum skin and story: before chapter 25 is finished, he is sulking; afterwards the same event shows him as a willing actor. Only the banner line changes, string `event.boss_encore`.
32. Minigame results are calculated by the rules module, not by the scene. Save the random layout when a play starts. An interrupted play is closed with its current score.

**Shop and text**
33. `SHOP_MODE` is explained in `08_COMPLIANCE.md` section 8. In `hidden` mode the triggers never run, the Gold row of the Library Card shows the string `pass.gold_hidden`, and the Drip Tray is off.
34. The name filter for the player's card: 12 characters, letters, digits, spaces, no web addresses. It never leaves the device.
35. Never write "spin", "bet", "slot" or "jackpot" in the UI. Code may use the terms of the data files.

**Performance**
36. Render each page background once into 3 textures and each landmark level into 1 texture; redraw only on change. Keep at most 2 pages in memory. The particle limits are in the UI spec.
37. `themes.json` and `art_manifest.json` are over 1 MB each. Split themes by chapter at build time and load the manifest only in tools; the app needs a small list of existing files.

## 6. The first 10 minutes, exactly

Fresh install, no masters in `art/source/`, English, sound on.

1. **0:00** Splash, loading (under 5 s), title with Tuck. Tap: chapter 1 intro, 4 frames, Skip visible.
2. **0:25** Page 1, Paperwick Village, all five pop-ups flat. HUD shows Foil 3,000 (30 CU × 100), Ink 60/50 in gold, 1 Paperweight. Only the Press button is bright. Two bubbles from Tuck.
3. **Press 1:** Leaf, Leaf, Leaf: +3,000 Foil. The tutorial waits for presses 2 (Dots, +1,400) and 3 (Suns, +9,000, "Great!").
4. **Build:** Foil 16,400. The build sheet opens on the cheapest level, slot 1 Crease: 420 × 0.15 × 0.10 = 6 CU = 600 Foil. The first pull is always crisp: 5% back, 30 Foil. Two more pulls; the second bubble points to slot 3.
5. **Press 5:** Paperweights: 2 of 3. Marble explains.
6. **Press 7:** Prank on Juno. The doodle choice shows moustache, googly eyes, party hat. Success: +4,000 Foil.
7. **Press 11:** +10 Ink. **Press 13:** the Caper, Plump Page, no cover choice. Average loot about 80 CU = 8,000 Foil. **Press 15:** Suns again.
8. Around **press 14 to 17** page 1 (420 CU in total) is finished: Grand Pop, +25 Ink, +2,000 Foil, page curl.
9. Page 2, Lantern Quay (720 CU). The Foldling tray opens, already counting the Folds printed on page 1, plus 4 as a gift. The player picks Crane or Frog. **Press 21** (three Origami Squares, +5) finishes the first Foldling. The Atlas Index opens once.
10. **Press 30** is scripted as three Crumples and is held back until page 3. Random presses continue. After press 40 Auto Press is offered.
11. About **8:00** page 2 is finished. The first press on page 3, Windmill Meadows, is the held Crumple triple: the Topsy Page with 6 free, doubled presses.
12. After 2 levels have been built on page 3, the Margin News appears as a scripted scene that ignores the absence rules: Juno flopped the pop-up built last. Smoothing is free, the doodle can be kept. Then come the Fortune Folder, Errands, the Desk Calendar and Pressure ×2.

At no point does a purchase, an offer or a permission dialog appear.

**Test:** an automated run that always plays sensibly reaches page 3 with between 30 and 60 presses and never has less than 10 Ink before that.

## 7. Acceptance checklist for 1.0

The human gives you a separate build prompt with the full Definition of Done; save it as `docs/CODEX_BUILD_PROMPT.md`. If it is missing, this list is the minimum, taken from Charter §7 and §9.

- [ ] Fresh install plays from first launch to page 5 without developer tools, exactly as in section 6
- [ ] All 300 pages load and render; contact sheets are checked
- [ ] Press, pull-tabs, Pranks, Capers, Paperweights, Margin News, Foldlings, Topsy Page and Bookmarks work end to end
- [ ] Both albums, all 8 parcels, swaps, Scrap Bench, 3 companions, Pen Pals and Book Club work
- [ ] All 41 event types and 9 minigames run on schedule with a debug clock over 12 months
- [ ] Daily systems, Ribbons, inbox and notifications work
- [ ] The shop works in `sandbox` and in `hidden` mode; no network calls in either
- [ ] Odds screens match the content files
- [ ] 60 fps on a mid-range 2021 Android phone, never under 30 on low-end; interactive in under 5 s; download up to 150 MB
- [ ] Fully playable offline; killing the app at any moment loses nothing; old saves migrate
- [ ] Touch targets of at least 44 pt, reduced motion, separate sound switches, tap build, left-handed layout
- [ ] No placeholders, dead buttons or missing textures
- [ ] Validator, unit tests, simulation bands and the screenshot tour pass
- [ ] Android and iOS projects build, or are ready with documented steps; licenses are recorded

## 8. Reference tools

| Tool | Use |
|---|---|
| `tools/validate-content.mjs` | Run in CI and before each commit that touches `content/` |
| `tools/simulate-reference.mjs` | `--seeds n`, `--json`, `--check`. Exports `simulate`, `playCaper`, `activeEvents` |
| `tools/procedural-reference.mjs` | `--themes 1,2,3`, `--out file`. Exports `landmark`, `page` |

They are plain JavaScript without dependencies, written for clarity, not as production code.

## 9. Open questions

None. If you find a gap, choose the simplest solution that fits the four pillars, put the number into `content/`, and log it in `docs/DECISIONS.md`.
