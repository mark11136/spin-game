# Pop Atlas — Game Design Document

Master design document. It ranks directly below `docs/00_PROJECT_CHARTER.md`. Every number here matches `content/*.json`; `tools/validate-content.mjs` cross-checks the key ones.

**Contents:** 1 Vision & Pillars · 2 Loops and meta-story · 3 The Rumblepress · 4 Pages and pop-ups · 5 Pranks · 6 Flap Capers · 7 Paperweights and defense · 8 Simulated rivals, Pen Pals and Book Clubs · 9 Stamps and parcels · 10 Companions · 11 Social · 12 Daily systems and retention · 13 Progression gating · 14 First 15 minutes · 15 Signature mechanics in detail · 16 Controlled vocabularies · 17 Glossary

---

## 1. Vision & Pillars

**Title:** Pop Atlas

**Logline:** A giant pop-up book of every place ever imagined has been slammed flat. Roll the press, pop the world back up, and find out why the crumpled little page who closed it is so upset.

**Premise.** The Great Atlas holds every place anyone ever dreamed of, folded in paper. One day Crumple, a balled-up first draft that never got a page of its own, slammed the book shut. Everything went flat. You are the newest apprentice of **Tuck**, a pangolin paper engineer whose scales are layered colored paper. With the **Rumblepress**, an old three-drum printing press, you print golden Foil, build pop-ups and turn 300 pages from grey to glorious. Other apprentices are doing the same, and they are terrible pranksters.

**Why hundreds of places?** It is a book of everywhere. Turning a page is the most natural reason in the world to go from a lantern harbor to a dinosaur drive-in to a moon bistro.

### Design pillars
1. **Everything pops.** The reward, the building, the damage and the brand are one idea: flat things stand up. If a moment does not pop, fold or flip, it is not finished.
2. **You touch the paper.** Pull a tab, lift a flap, fold a corner, flip the page. The genre asks for taps; we ask for small, satisfying gestures, and none of them can fail badly.
3. **Mischief with manners.** Pranks are funny to receive. The victim keeps the doodle, nothing is ever destroyed, and Crumple is a friend we have not made yet.
4. **Honest generosity.** Odds are shown, rivals are labeled as simulated, every press pays something, and patience always works.

**Target audience.** Adults 18–55, all genders, who play casual games in short breaks. Sessions of 2–6 minutes, one thumb, portrait. Content is family friendly; design and monetization are aimed at adults.

**Tone.** Warm, handmade, gently absurd. The narrator sounds like a museum label written by someone who loves jokes. Never sarcastic at the player's expense.

### What makes us different

| Genre standard | Our version | Exactly how it differs |
|---|---|---|
| Slot machine with spins | The Rumblepress prints three stamps from three ink drums | It is a tool, not a casino object. It never prints a blank: every press pays at least 3 CU. The result is drawn first and the drums show it |
| Spin energy | **Ink** in a glass bottle that fills drop by drop | Visible as liquid, shaken once a day for a bonus, used at any amount above zero |
| Bet multiplier | **Pressure** dial, ×1 to ×100 | Expected Foil and Ink per Ink spent are identical at every setting, and the game says so |
| Buy and upgrade buildings | **Pull-tabs**: every level is a pull gesture | A gold zone rewards a clean release with a Foil rebate; a bad release still builds |
| Attack with a weapon | **Prank**: a paper plane flops a pop-up and leaves a doodle | No level is ever lost; the victim can keep the doodle as a sticker |
| Raid by digging three holes or matching vault tiles | **Flap Caper**: lift flaps in a 4 × 3 grid, follow arrows, leave before the cat wakes | Deduction plus push-your-luck; you choose the risk by choosing the cover, and you decide when to leave |
| Shields | **Paperweights** | Extra ones turn into Ink instead of being wasted |
| Pets for attack, raid and defense | **Companions** for the Press, for Mischief and for Building | Split along our own systems, and none of them guards you from others |
| Card or sticker albums | **Stamps** in a postal album with two seasons | Duplicates become Scraps, which buy the exact Stamp you miss |
| Chests | **Parcels** | Odds per Stamp on every parcel, plus a fairness rule for duplicates |
| Daily wheel | **Fortune Folder**, a paper fortune teller you operate | Three small choices and a written fortune |
| Villages are left behind | **Bookmarks** | Finished pages keep paying royalties, and combining similar pages pays more |
| Nothing | **Foldlings** | Every Origami Square fills a fold meter; you choose which animal it becomes |
| Nothing | **Topsy Page** | The entire game turns upside down for six free, doubled presses |
| Silent villain or none | **Crumple** | A 300-page story with a real ending |

---

## 2. Loops and meta-story

**Core loop (10–20 seconds).** Press the Rumblepress → print Foil, a Prank, a Caper, a Paperweight, Ink or Folds → pull tabs to build → see the page stand up.
*Delight: every press changes something you can see.*

**Session loop (2–6 minutes).** Read the Margin News (what rivals did) → collect royalties and gifts → spend Ink → build → claim event steps → leave with the page a little taller.
*Delight: you always leave with visible progress.*

**Daily loop.** Fortune Folder → Desk Calendar leaf → 5 Errands → Postcards from Pen Pals → Shake the Bottle.
*Delight: five tiny rituals, each under 15 seconds.*

**Weekly loop.** Monday token track → Wednesday token track → weekend minigame with a side event → Book Club goal.
*Delight: every weekend has a different toy.*

**Long-term loop.** 300 pages, 25 chapters, Stamp albums every 8 weeks, Library Card seasons every 4 weeks, Ribbons, companion levels.
*Delight: there is always a next chapter, and the story pays off.*

### Meta-story
A **world** is a **chapter** of 12 pages. Each chapter has a story beat, an intro scene and an outro scene of 3 to 4 storyboard frames. The finale of the last chapter has 4 frames. All beats and frames are in `content/themes.json` (`worlds[].storyBeat`, `introScene`, `outroScene`). A scene is a full-screen sequence of paper dioramas, 2.5 seconds per frame, advanced by tapping, skippable, and replayable from the Atlas Index.

The arc: **1–3** Crumple looks like a thief. **4–9** we learn he was page zero, the first drawing, set aside because the ink was not good enough. **10–14** he plays, flies and is applauded. **15–19** every page turns out to have begun as a doodle on him, and he saves the book from the rain. **20–24** he refuses to be made perfect and admits why he closed the book. **25** every apprentice adds one fold and page 300 becomes his.

**Chapter finale reward** (every 12th page): 100 Ink, a Steamer Trunk, a Midnight Feast and the chapter's portrait frame. Finale pages cost 20% more than the curve.

**After page 300** the player keeps all systems, gets the title Master Folder, and can start the **Second Printing**: page 1 opens again with gold-edged paper, the coin unit stays at the page 300 value, page costs stay at the page 300 level, and every completed page gives its normal reward. Progress stars continue to count.

---

## 3. The Rumblepress

**Identity.** A waist-high cast-iron printing press in teal and brass with three rubber drums behind a glass window, a coral lever and a paper tray. It hums, rattles and occasionally hiccups. It was built by the First Folder.
*Delight: it is a big, friendly machine that always gives you something.*

**Symbols**

| Symbol | Role | What three of them do | Single or pair |
|---|---|---|---|
| Foil Dot | coin_s | 14 CU | 2 CU each |
| Foil Leaf | coin_m | 30 CU | 4 CU each |
| Foil Sun | coin_l | 90 CU | 9 CU each |
| Prank Plane | attack | Launch a Prank | nothing extra |
| Secret Flap | raid | Start a Flap Caper | nothing extra |
| Paperweight | shield | +1 Paperweight | nothing extra |
| Ink Drop | energy | +10 Ink × Pressure | nothing extra |
| Origami Square | fold (original) | +5 Folds | **+1 Fold each, always** |
| Crumple | topsy (original) | Topsy Page | nothing extra |

**Outcome philosophy.**
- The game server draws one of 42 outcomes by weight, saves it, then the drums roll to show it. Reel strips are decoration.
- Non-triples are shown in a random order; the payout is the same.
- No blank presses: the smallest result is 3 CU.
- About 35% of presses are triples, so something special happens roughly every third press.
- **Mercy rule:** after 14 presses without a triple, the 15th is drawn from triples only.
- If the first two drums match, the third rolls 0.9 s longer (1.4 s for Crumple) with a rising ratchet.

**Pressure (bet multiplier)**

| Pressure | ×1 | ×2 | ×3 | ×5 | ×10 | ×20 | ×50 | ×100 |
|---|---|---|---|---|---|---|---|---|
| Ink needed in the bottle | 0 | 20 | 40 | 80 | 200 | 500 | 1,500 | 4,000 |
| Unlocks at page | 1 | 3 | 4 | 6 | 10 | 20 | 40 | 75 |

A press costs 1 Ink × Pressure and multiplies Foil, Ink, Prank payouts, Caper loot and event tokens marked `scalesWithPressure`. It does not multiply Paperweights or Folds. Folds remember the Pressure they were made at (section 15.2). Expected Foil and Ink per Ink spent are the same at all settings; high Pressure means fewer, bigger and less predictable results, and fewer Paperweights and Folds (each Fold is then worth more). **Settings from ×5 up are for banked Ink:** the bottle's own cap is 50 to 100, so they open after gifts, events, page rewards or purchases have filled it beyond the cap. This is intended. The dial shows the needed amount and the sources. If Ink falls below the needed amount, the dial steps down by itself and shows a small toast.

**Ink**
- 1 drop every 8 minutes (180 per day).
- Cap by page: 50, then 60 from page 10, 70 from page 25, 80 from page 50, 90 from page 100, 100 from page 200.
- Rewards can fill the bottle past the cap without limit. Regeneration pauses above the cap.
- New players start with 60 Ink, 30 CU of Foil and 1 Paperweight.

**Auto Press** unlocks on page 2 after 40 presses. Hold the button for 0.6 s and choose 10, 25, 50 or "until Ink runs out". It pauses for Pranks, Capers, the Topsy Page, Foldling choices, and the first moment a pop-up level becomes affordable on the page.

**When the bottle is empty** the press button becomes a bottle with a timer, and a sheet slides up with, in this order: time to the next drop; Shake the Bottle (10 free Ink, once a day); unclaimed gifts; unfinished Errands; Fortune Folder; royalties; minigame plays; and only last the shop. There is no soft-lock: Ink always returns, every press pays Foil, and no price can exceed what patience can reach.

---

## 4. Pages and pop-ups

A destination is a **page**. It has 5 landmarks, called **pop-ups**, in fixed slots: 1 back left, 2 back right, 3 center (always the large postcard piece), 4 front left, 5 front right.

**Levels.** Each pop-up has 4 levels.

| Level | Name | What you see | Stars | Share of the pop-up's price |
|---|---|---|---|---|
| 1 | Crease | Cream silhouette with dashed folds, standing at half height | 1 | 10% |
| 2 | Cut | Full height, roof in color, wooden strips in front | 1 | 18% |
| 3 | Pop | All colors, patterns and the emblem | 1 | 28% |
| 4 | Gild | Gold foil edge, lit windows, small moving details | 2 | 44% |

One art image per pop-up is enough: levels 1–3 are masks of the final image plus shared overlays (see `docs/05_ART_DIRECTION.md` section 6). A page gives 25 stars; the whole Atlas gives 7,500.

**Price.** `costCu(theme, slot, level) = totalCu(theme) × slotShare × levelShare`, with slot shares 15%, 17%, 26%, 20%, 22%. Page 1 costs 420 CU in total, page 10 costs 4,800, page 100 costs 30,000. Full table in `content/economy.json`.

**Building** is the Pull-Tab gesture (section 15.1). Players may build in any order.

**Completion.** When all five pop-ups are at Gild and none is flopped, the page performs the **Grand Pop**: it folds flat for a heartbeat and springs up at once, with confetti, in 2.4 s. Rewards by page: 25 Ink + 20 CU (pages 1–3); 25 Ink + Plain Envelope (4–9); 30 Ink + Brown Parcel (10–49); 40 Ink + Brown Parcel (50–99); 50 Ink + Hatbox (100+). Then the player turns the page: a full-screen page curl, dragged with the thumb or played by tapping Travel. Leftover Foil travels along. Its number stays the same while the coin unit of the next page is 3.5% higher.

**Damage and smoothing.** A successful Prank makes a pop-up **flop**: it folds flat to the ground, keeps its level and stars, and wears a doodle. A flopped pop-up must be smoothed before it can be upgraded and before the page can be completed. Smoothing costs 15% of the price of its last level and is free on pages 1–3. At most 2 pop-ups can be flopped at once.

**The Atlas Index (world map).** 300 nodes on 25 chapter spreads, 12 nodes per spread along a dotted path. Finished nodes show a tiny standing version of the page, the current one wiggles, future ones are flat grey outlines with the name hidden until the previous chapter is finished. Tapping a finished node opens the page in gallery mode, where it can be bookmarked and its lore read.

---

## 5. Pranks (attack)

*Delight: a three-second cartoon in which you are the cheeky one.*

**Trigger.** Three Prank Planes.

**Target.** A random rival's page slides in. A row at the top lets the player switch to the **revenge list** (last 20 pranksters, 72 hours each) or to a **Pen Pal**. Standing pop-ups show a dotted ring. The revenge tab is visible from page 3 and the Pen Pal tab from page 5. If the player does nothing for 6 seconds, the center pop-up is chosen.

**Presentation, 4.2 s in total, skippable by tapping after 0.8 s.**
1. Choose a doodle (last one is preselected) and tap a pop-up.
2. The plane loops once over the page with a whistle (1.2 s).
3. It bonks the target: the pop-up folds down with an accordion wheeze, the doodle lands on it with a *plip* (1.2 s).
4. Foil flies to the counter and the rival's portrait reacts with a bubble line (1.8 s).

**Result and payout** (× Pressure)

| Case | Payout |
|---|---|
| Flop | 40 CU |
| Rival has a Paperweight: the plane bounces off with a glassy *ding* | 15 CU |
| Target already flopped (only possible from the revenge list or Pen Pals) | 25 CU |
| Revenge target | × 1.5 |

A rival's flopped pop-up stands up again after 2 to 24 hours, depending on personality. At most 3 can be flopped at once, and such rivals are not drawn at random.

A rival blocks with the chance of their personality, 8% to 55%, about 26% on average. The player knows the chance is a property of the rival: a small glass icon appears on rivals who blocked recently.

**Notifications.** The target's reply appears later in the Margin News. The player is notified only about Pranks they receive.

---

## 6. Flap Capers (raid)

*Delight: every flap you lift tells you where the treasure is, and how loudly the cat is snoring.*

**Trigger.** Three Secret Flaps, or the Boat Foldling.

**Choose a cover.** Three covers of real rivals are shown; Plump is preselected and is picked automatically after 6 seconds. The first Caper of each day offers the **Page of the Day**, the richest rival, as the Bulging cover with 20% more loot.

| Cover | Mother Lode | Big × count | Small × count | Creaky flaps | Average loot | Cat wakes |
|---|---|---|---|---|---|---|
| Thin Page | 30 | 10 × 2 | 5 × 8 | 1 | about 67 CU | never |
| Plump Page | 50 | 18 × 2 | 8 × 5 | 4 | about 80 CU | 5–10% |
| Bulging Page | 68 | 25 × 3 | 10 × 2 | 6 | about 95 CU | 12–20% |

**Rules**
1. The rival's page shows 12 flaps in a 4 × 3 grid. A cat naps on a cushion beside it.
2. The player may lift up to 6 flaps.
3. A foil flap pays its amount and shows an **arrow** toward the Mother Lode, rounded to one of eight directions.
4. A creaky flap pays nothing and makes noise. The first creak opens one of the cat's eyes; the second wakes it.
5. The first lift is always safe: if it would be a creaky flap, that flap silently swaps with a foil flap.
6. A **Tiptoe Out** button is visible from the first lift. Leaving before the cat wakes keeps everything and adds 10 CU for a clean getaway.
7. If the cat wakes, it yawns, sits on the page and the player drops half of the loot on the way out.
8. All loot is multiplied by Pressure.

**Presentation.** 8 to 15 s, about 0.9 s per lift. The room is dark with a round lamp light that follows the finger. After leaving, all remaining flaps open for a moment so the player sees what was there.

**What rivals lose.** Simulated rivals lose the amount from their stash. When a rival's Caper hits the player, see section 7.

---

## 7. Paperweights and defense

- **Cap:** 3, then 4 from page 20 and 5 from page 60. A Paperweight above the cap becomes 1 Ink × Pressure. Only Paperweights bought in the shop may exceed the cap.
- **Block.** A Paperweight is used up when a Prank hits. The plane hits glass, the Paperweight wobbles, glows and rolls off the page. The rival gets a bump on the nose.
- **Revenge.** Every Prank and Caper against the player adds its author to the revenge list for 72 hours.

**Margin News (while you were away).** On return after at least 1 hour, a small newspaper unfolds with up to 4 headlines: Pranks, blocks, Capers, and one nice thing (a Pen Pal gift from page 5, a Bookmark total from page 9, otherwise a fortune line). Each Prank headline has a Return button and a **Keep the Doodle** button, which pays 10 CU and adds the sticker to the player's doodle book.

Tuning, all in `economy.json` `whileAway`:

| Rule | Value |
|---|---|
| Starts at | page 3 |
| Calm period | first hour away |
| Chance of a Prank | 12% per hour away |
| Most Pranks per absence | 1 (pages 3–9), 2 (10–24), 3 (25+) |
| Chance of a Caper | 5% per hour away, at most one |
| Caper loss | 4% of unspent Foil, at most 60 CU; never below 150 CU of savings |
| Flopped at once | at most 2 |

The plan for an absence is seeded when the app closes, so notifications and the later report always agree. Pages 1–2 are completely peaceful.

---

## 8. Simulated rivals, Pen Pals and Book Clubs

*Delight: the world feels inhabited, and it never lies about who lives there.*

**Transparency.** The rivals, Pen Pals and Book Club screens carry an info button with the text "Rivals, Pen Pals and Book Clubs are simulated in this version." The same line is in Settings > About.

**Generation** (`content/rivals.json`). A pool of 120 rivals is seeded from the save. Each has a name from a list of 302, a paper-animal avatar built from parts (24 species, 12 colors, 8 patterns, 12 hats, 12 accessories), one of 6 personalities, a page index from 3 below to 5 above the player's (most often 1 above), five seeded pop-up levels, and a stash of 60–240 CU × the personality's factor. One third of the pool is replaced every 7 days; Pen Pals, club members and names on the revenge list stay.

**Personalities:** Tidy Turner, Joker, Foil Hoarder, Sprinter, Daydreamer, Guardian. They set the stash size, the chance of owning a Paperweight, how often they prank the player, how fast they advance and which doodle they leave.

**Behavior over time.** Everything is computed from timestamps and seeds when needed; nothing runs in the background. Stashes grow by 12 CU per hour up to 600 CU. Rivals advance at 0.85 to 1.15 times the player's average pace, so they stay neighbors.

**Leaderboards.** Tournaments use 50 rivals with fixed target scores drawn when the event starts (median 0.72 × the player's expected score, lognormal spread 0.55). Targets never react to what the player does during the event. A typical engaged player lands around rank 14.

**Replacing the simulation.** `rivals.json` `backendSwap` lists every `GameServer` call and the service that would replace it.

---

## 9. Stamps and parcels

*Delight: a tiny postcard from everywhere you have been, with a joke on the back.*

**Albums.** Two at launch: **First Edition** (chapters 1–12) and **Night Post** (chapters 13–24). Each has 12 sets of 9, so 108 Stamps per album and 216 in total. Albums alternate every 56 days. A finished season moves to the Shelf with its final count; when an album returns, it starts empty as a new printing.

**Rarity.** 1 to 5 stars, shown by stars and by a different perforation shape. Per album: 34 with 1 star, 26 with 2 stars, 22 with 3 stars, 17 with 4 stars, 9 with 5 stars. Nine Stamps per album are **Gilded** (foil edge).

**Parcels** (`content/chests.json`; these odds are shown in the game). A parcel's `unlockTheme` only decides when it appears on the Foil shelf; parcels from rewards can be opened from page 4 on

| Parcel | Stamps | 1★ | 2★ | 3★ | 4★ | 5★ | Guarantee | Foil price | Per day |
|---|---|---|---|---|---|---|---|---|---|
| Plain Envelope | 2 | 62% | 28% | 9% | 1% | 0% | – | 400 CU | 5 |
| Brown Parcel | 4 | 50% | 32% | 15% | 2.8% | 0.2% | – | 1,000 CU | 3 |
| Hatbox | 5 | 36% | 35% | 22.4% | 6% | 0.6% | 1 of 3★ or better | 2,400 CU | 2 |
| Steamer Trunk | 6 | 25% | 33% | 29.6% | 10.8% | 1.6% | 1 of 4★ or better | 5,500 CU | 1 |
| Curio Cabinet | 8 | 12% | 26% | 36% | 20.5% | 5.5% | 1 of 4★ or better, new | not sold for Foil | – |
| Gilded Case | 3 | 0% | 0% | 45% | 38% | 17% | 1 Gilded | not sold for Foil | – |
| Club Hamper | 4 | 38% | 33% | 21.5% | 6.7% | 0.8% | – | not sold for Foil | – |
| Picnic Basket | 0 | – | – | – | – | – | – | 600 CU | 3 |

Every parcel's info panel shows this table. **Fairness rule:** after 4 parcels in a row without a new Stamp, the next one replaces a duplicate with an unowned, non-gilded Stamp of the same rarity if one exists.

**Duplicates** become **Scraps**: 1, 2, 4, 8 and 20 for 1 to 5 stars, doubled for Gilded Stamps. Scraps do not expire. The **Scrap Bench** (page 15) sells parcels, 40 Ink, and the exact missing Stamp: 50 Scraps for up to 3 stars, 110 for 4 stars, 220 for 5 stars, 350 for a Gilded one, with weekly limits.

**Set rewards** rise from 30 Ink + 300 CU (set 1) to 320 Ink + 4,000 CU + Hatbox (set 12). **Album prize:** 1,500 Ink, 20,000 CU, a Curio Cabinet and a portrait frame. Both albums complete: the Gilded Press skin.

**Swaps (page 15, simulated).** Three offers per day, each one duplicate for one Stamp of the same rarity (1–4 stars); 30% of offers show a Stamp the player is missing. One request per day names a missing Stamp and may be filled 2–10 hours later (60%, 50%, 35%, 15%, 3% for 1 to 5 stars). The player may give away 3 duplicates a day for 20 CU thanks. Gilded Stamps move only during the Golden Post event.

---

## 10. Companions

*Delight: three small friends with large opinions.*

| | Blot | Snip | Marble |
|---|---|---|---|
| Species | Ink octopus | Scissor-billed heron | Glass tortoise |
| Role | Press | Mischief | Building |
| Unlocks | after page 4 | page 8 | page 14 |
| Ability, level 1 → 15 | Every 20th → every 10th press costs no Ink | Pranks and Capers pay +10% → +60% | Every level built returns 3% → 12% |
| Perk at level 5 | First creak in a Caper is silent | A flop also gives 1 Fold | Wider gold zone on pull-tabs |
| Perk at level 10 | Shake the Bottle gives 20 | A blocked Prank pays 30 CU | Once a day, one free smoothing |

**Food:** Ginger Crumb (1 hour awake, 5 XP), Jam Tart (4 hours, 15 XP), Midnight Feast (12 hours, 40 XP). Feeding extends the timer up to 24 hours. All three can be awake at once. Level 15 is the cap; the XP table is in `content/companions.json`. An asleep companion is curled up and content. It never looks hungry or sad.

---

## 11. Social

**Pen Pals** (page 5). The list grows from 5 to 30 simulated pals by page 30. Send one free Postcard to each per day; each pal sends one back on 65% of days (80% on the day after you wrote). A Postcard holds 1 Ink and 3 CU, can be claimed for 72 hours, up to 30 a day. "Send all" and "Claim all" buttons are always available.

**Book Clubs** (page 10). Choose one of 5 clubs with 20 simulated members. Switching is possible once a day.
- **Weekly goal** (Monday 08:00 UTC): points from Ink used (1), pages finished (100) and Errands (10). Tiers at 6,000, 13,000, 20,000 and 27,000 points; each pays everyone who gave at least 200 points. The top tier includes the Club Hamper and a Hatbox.
- **Club leaderboard:** 20 clubs, weekly, with Ink and parcels for every rank.
- **Club events:** Chapter Challenge and The Great Paper Quilt.
- **Cheers:** 8 preset lines. There is no free text and no chat.

---

## 12. Daily systems and retention

**Fortune Folder** (page 3), our daily bonus. A folded paper fortune teller. Pick a color, pick a number, lift a flap; it opens and closes in rhythm and reveals a prize and one of 24 fortunes. The prize is drawn from a disclosed table, and the info panel says plainly that there is no wrong choice. Opening it on consecutive days adds a ribbon (up to 7, worth up to 15 extra Ink and an envelope). A missed day removes one ribbon; it never resets to zero.

**Desk Calendar.** 28 leaves, one per day visited, in order. Missed days do not skip leaves. Big leaves on days 7, 14, 21 and 28.

**Errands.** 5 a day from a pool of 50: two easy, two medium, one hard, matched to the player's page. One free reroll. All five done: Plain Envelope + 15 Ink. 25 in a week: Hatbox + 40 Ink.

**Ribbons** (achievements, page 7). 87 ribbons in 30 families. They count from the first launch, so several finish at once when the feature opens.

**Shake the Bottle.** Once a day, shake the phone or drag the bottle: 10 Ink.

**Welcome back.** After 3 days away: 60 Ink, 400 CU and a Brown Parcel, before anything is offered for sale.

**Notifications.** At most 3 a day, 4 hours apart, never between 21:00 and 09:00 local time, all scheduled locally, six categories with separate switches. The permission is requested by our own sheet the first time Ink runs out on page 6 or later. After 3 unanswered return messages the app goes quiet.

---

## 13. Progression gating

Reaching the page listed unlocks the feature. The order follows one rule: a new idea appears only when the previous one is a habit.

| Page | Moment | Feature | Why then |
|---|---|---|---|
| 1 | start | The Rumblepress | The heart of the game comes first. |
| 1 | after press 3 | Pop-ups | The reason to earn Foil. |
| 1 | first weight3 | Paperweights | Introduced by the press itself. |
| 1 | first plane3 | Pranks | First taste of mischief, against a friendly rival. |
| 1 | first flap3 | Flap Capers | Second kind of mischief, after Pranks are understood. |
| 2 | page start | Foldlings | First original mechanic, once the basics are automatic. |
| 2 | after press 40 | Auto Press | Offered only after the hand has learned the rhythm. |
| 2 | page start | Atlas Index | Needed as soon as there are two pages. |
| 3 | after build 2 | Rivals prank you | Starts after the player owns something worth flopping and knows Paperweights. |
| 3 | after news | Fortune Folder | The first reason to come back tomorrow. |
| 3 | after first fortune | Errands | Gives session goals once the loop is known. |
| 3 | after first fortune | Desk Calendar | A second reason to return, right after the first. |
| 3 | ink at least 20 | Pressure dial | Choice appears when Ink is plentiful. |
| 3 | ftue press 30 | Topsy Page | Scripted first time, so that everyone sees the biggest joke on day one. |
| 4 | page start | Stamps and Parcels | Collection starts after three completed pages. |
| 4 | page complete | Blot | The first companion helps with the thing players feel first: Ink. |
| 4 | page start | Corner Stationery | Never before the player knows what things are worth. |
| 5 | page start | The Noticeboard | Live events begin when every event verb is known. |
| 5 | page start | Pen Pals | Gifts give a daily habit. |
| 6 | page start | Boat pattern | A new choice for an old system. |
| 6 | page start | Side minigames | A change of pace for the first weekend. |
| 6 | first ink empty | Reminders | Asked only when a reminder would have been useful. |
| 7 | page start | Ribbons | Looks back over what was already done, so several complete at once. |
| 8 | page start | Snip | Mischief is frequent by now, so the bonus is felt at once. |
| 9 | page start | Bookmarks | Eight finished pages give a real choice. |
| 10 | page start | Book Clubs | The second social layer arrives after Pen Pals are a habit. |
| 10 | page start | Leaderboard events | Competition only once players are confident. |
| 12 | page start | Butterfly pattern | Links folding to Stamps. |
| 12 | page start | Library Card | The season pass starts when daily play is established. |
| 14 | page start | Marble | Building costs are now high enough for a rebate to matter. |
| 15 | page start | Stamp Swaps | Duplicates have piled up by now. |
| 15 | page start | Scrap Bench | A second use for duplicates. |
| 16 | page start | Tortoise pattern | Defense by choice. |
| 30 | page start | Dragon pattern | A long fold with a spectacular end. |

---

## 14. The first 15 minutes

The first 30 presses are scripted in `content/slot.json` `ftueScript`. Payouts follow the normal rules, so the pace is the same even if the tutorial is skipped. Times are for an average new player including reading.

| Time | Beat | Presses | What is taught |
|---|---|---|---|
| 0:00 | The cover opens, everything is flat. Vellum: one line. Tuck pulls the sheet off the Rumblepress. 3 frames, skippable | 0 | Why we are here |
| 0:25 | "Give it a press." Three Foil Leaves. Foil fountain | 1 | Press |
| 0:35 | Foil Dots, then three Foil Suns: first big win | 2–3 | Symbols differ |
| 0:50 | The build button glows. First pull-tab, always crisp. The center pop-up creases up. Two more pulls | – | Pull-tabs |
| 1:30 | A small win, then three Paperweights; Marble's portrait explains in 2 bubbles | 4–5 | Paperweights |
| 1:50 | Leaves, then three Planes: first Prank against Juno the otter; always succeeds | 6–7 | Pranks, doodles |
| 2:30 | Free play: build, press. Three Ink Drops refill | 8–12 | Rhythm, Ink |
| 3:30 | Three Flaps: first Caper with the arrow explained; no creaks in the first 3 lifts | 13 | Capers |
| 4:30 | Second Sun triple; page 1 finishes. Grand Pop, first page turn | 14–17 | Completion, travel |
| 5:00 | Page 2. Foldlings introduced: 4 free Folds, choose Crane or Frog | 18–21 | Foldlings |
| 6:00 | Origami triple completes the first Foldling. Atlas Index opens once | 21–24 | Map |
| 8:00 | Page 2 finishes. Auto Press is offered after press 40 | 25–40 | Auto Press |
| 9:00 | Page 3. The first press is the held-back scripted press 30: three Crumples, the first Topsy Page | 30 | The big joke |
| 10:00 | After two levels are built, the Margin News appears as a scripted scene: Juno flopped the newest pop-up. Smoothing is free, the doodle can be kept, the Return button is there | – | Defense, revenge |
| 11:00 | Fortune Folder, then Errands and the Desk Calendar | – | Daily habit |
| 12:00 | Pressure ×2 unlocks | – | Pressure |
| 14:00 | Page 3 finishes; page 4 opens Stamps with a free Brown Parcel | – | Collection |

**Holding rule.** Scripted press 30 (three Crumples) fires on press 30 or on the first press on page 3, whichever comes later. Until then, ordinary random presses fill the gap, and three Crumples cannot appear in them.

**Skip-safe.** A Skip button appears from the second bubble. Skipping marks the steps of page 1 as done; balances and pop-ups stay as they are. Closing the app mid-step restarts that step. No tutorial state can block the press, building or travel.

**Guides.** Marble, Snip and Blot speak in some early steps as portraits. They are still locked as companions.

**Nothing is sold** before page 4, and no offer appears before page 5.

---

## 15. Signature mechanics in detail

### 15.1 Pull-Tab Building
*Why it is fun: you physically raise the building, and a clean pull feels like opening a really good book.*

1. Tap a pop-up (or the Build button, which picks the cheapest affordable one). A tab slides out with the price.
2. Drag the tab to the right. The pop-up rises in step with the finger and the paper creaks.
3. A **gold zone** covers 18% of the track, centered at a seeded position between 55% and 85%, so that even the widened zone ends before 97%.
4. Release inside the gold zone: **Crisp!** The pop-up snaps up and returns 5% of the price. Each further crisp pull in a row adds 1%, up to 10%.
5. Release anywhere else: the pop-up still builds fully. Only the rebate is missing and the streak ends.
6. Marble's perk adds 6 percentage points to the gold zone.
7. **Quick pull:** in Settings > Comfort, tabs can be replaced by taps. A tap build counts as crisp with a fixed 3% rebate and no streak. It raises the `crisp_pull` metric, so events, Errands and Ribbons work; in the Crisp Contest it earns the base 10 Creases. The guaranteed crisp pull of the tutorial starts a normal streak.

Holding the tab pulses the gold zone so it can also be found by its moving notch, not only by color.

### 15.2 Foldlings
*Why it is fun: even a dull press adds a fold, and you decide what it becomes.*

1. From page 2, a paper square lies in a tray beside the press. Folds printed on page 1 are kept and already counted. Every Origami Square symbol adds 1 Fold; three add 5.
2. The square visibly folds step by step toward the chosen pattern.
3. At the needed number of Folds, the Foldling comes alive, crosses the screen and delivers its gift. Extra Folds carry over. The player chooses the next pattern, or keeps the same one by default.
4. Each Fold stores the Pressure of its press. The gift of scaling patterns is multiplied by the **mean Pressure** of its Folds, so farming at ×1 and finishing at ×100 gives no advantage.

| Pattern | Folds | Unlocks | Gift | Scales |
|---|---|---|---|---|
| Crane | 8 | page 2 | 75 CU | yes |
| Frog | 8 | page 2 | 3 Ink | yes |
| Boat | 9 | page 6 | 15 CU and a Flap Caper at the mean Pressure | yes |
| Butterfly | 10 | page 12 | Plain Envelope | no |
| Tortoise | 8 | page 16 | 1 Paperweight and a Ginger Crumb | no |
| Dragon | 24 | page 30 | A Topsy Page at the mean Pressure | yes |

Changing the pattern keeps all Folds. A mean Pressure that is not on the dial (for example ×3.4) is applied as a plain number. Average pace: one Foldling about every 32 presses.

### 15.3 Topsy Page
*Why it is fun: the whole game does a handstand.*

1. Three Crumples: he bounces through the screen, grabs the corner and flips it. The entire playfield rotates 180° in 0.9 s; counters and buttons flip back so that they stay readable.
2. The next **6 presses are free**, at the Pressure of the triggering press. All Foil from the press, Pranks and Capers is **doubled**. Foil falls upward.
3. Three more Crumples add 3 presses, once per Topsy Page.
4. At the end Crumple loses his grip, the page swings back and a summary card shows the total.
5. With Reduce Motion on, the page does not rotate; a teal upside-down frame and a "Topsy ×2" ribbon appear instead.

Chance: 5 in 998 presses, about once every 200. The Topsy Evening event makes it four times as likely, and the Dragon guarantees it.

### 15.4 Bookmarks
*Why it is fun: your favorite finished pages keep living, and choosing them is a small puzzle.*

1. From page 9 the player places a ribbon on finished pages: 1 slot, a second at page 18, a third at page 40.
2. Each bookmarked page earns **6 CU per hour** for up to 12 hours.
3. Matching pages earn more: 2 of the same biome +10%, 2 of the same era +10%, 3 of the same biome +30%, 3 of the same era +30%, a mood tag shared by all 3 +20%. Bonuses add up to +80% at most.
4. The picker shows biome, era and mood tags, can filter by them, and previews the bonus.
5. Moving a ribbon is free once an hour per slot; unclaimed royalties are paid out first.
6. Collecting is a single tap on the map ribbon.

### 15.5 Doodles
*Why it is fun: being pranked leaves you with a moustache you may want to keep.*

Every Prank leaves one of 10 doodles on the target. The victim can peel it off while smoothing, or keep it for 10 CU and a place in the doodle book. Rivals use the six basic doodles. Kept doodles are owned from then on, can be used in the player's own Pranks and worn as a portrait badge.

### 15.6 The Flap Caper
Described in section 6. It counts as an original mechanic because it combines directional deduction, a noise limit and a free choice of when to leave.

---

## 16. Controlled vocabularies

Machine-readable in `content/vocab.json`. Motif drawings, silhouettes and material recipes are in `content/procedural_art.json`.

### Biome (26)

| Term | Definition |
|---|---|
| `coast` | Open shoreline with beach, cliffs or boardwalk facing the sea. |
| `island` | A single isle seen whole, with water on every side. |
| `harbor` | Sheltered working waterfront with quays, moorings and boats. |
| `reef` | Shallow sunlit underwater shelf full of coral. |
| `deep_sea` | Dark or open ocean depths lit by glowing things. |
| `river` | A flowing channel, waterfall or canal crossing the page. |
| `wetland` | Marsh, swamp, pond or tidepool with reeds and still water. |
| `jungle` | Dense, humid, layered tropical growth. |
| `forest` | Woodland of tall trunks and dappled light. |
| `grassland` | Wide open plain, meadow or heath under a big sky. |
| `farmland` | Tended fields, orchards and terraces. |
| `garden` | Designed planting with paths, beds and ornaments. |
| `desert` | Dry sand or salt with dunes and heat haze. |
| `canyon` | Layered rock walls, mesas and ledges. |
| `mountain` | High peaks, slopes and passes. |
| `tundra` | Snow, ice and frozen ground. |
| `volcano` | Warm slopes, vents and glowing channels. |
| `cavern` | A large natural cave chamber. |
| `underground` | Dug tunnels, burrows and built spaces below the surface. |
| `sky` | Floating ground, clouds and open air. |
| `space` | Moons, stations, rings and stars. |
| `city` | Dense streets and rooftops. |
| `village` | A small cluster of homes around a shared center. |
| `interior` | Inside a building or room, with floor and walls. |
| `microworld` | A tiny place where everyday objects are landscape. |
| `dreamscape` | Impossible space where scale and gravity are loose. |

### Era (10)

| Term | Definition |
|---|---|
| `prehistoric` | Before writing: dinosaurs, ice age, first tools. |
| `ancient` | Early civilizations, clay, stone and papyrus. |
| `medieval` | Castles, guilds, caravans and markets. |
| `age_of_sail` | Roughly 1400 to 1800: ships, maps, workshops. |
| `industrial` | Steam, brass, brick and telegraph. |
| `retro` | Roughly 1920 to 1989: neon, chrome, vinyl. |
| `modern` | The present day. |
| `near_future` | A hopeful tomorrow: solar, drones, clean cities. |
| `far_future` | Starships, domes and friendly machines. |
| `timeless` | Storybook places outside history. |

### Mood (20)

| Term | Definition |
|---|---|
| `cozy` | Small, warm and safe. |
| `grand` | Large scale and proud. |
| `mysterious` | Something is hidden here. |
| `playful` | Built for fun. |
| `serene` | Calm and slow. |
| `festive` | A celebration is under way. |
| `spooky` | Friendly shivers. |
| `adventurous` | Invites exploring. |
| `romantic` | Soft light and sweet details. |
| `whimsical` | Delightfully illogical. |
| `majestic` | Awe and stillness. |
| `quirky` | Odd in a lovable way. |
| `dreamy` | Soft-edged and floating. |
| `bustling` | Busy with activity. |
| `icy` | Crisp and cold. |
| `fiery` | Hot and glowing. |
| `tropical` | Lush, warm and bright. |
| `elegant` | Refined and ornamental. |
| `rustic` | Handmade and weathered. |
| `futuristic` | Sleek and forward-looking. |

### Silhouette (32)

| Term | Definition |
|---|---|
| `tower` | Tall straight-sided building, height about 2.4 times width. |
| `spire` | Slim tapering needle with a pointed top. |
| `dome` | Half-sphere on a low drum. |
| `arch` | Freestanding curved opening. |
| `bridge` | Long span on two supports. |
| `house` | Box with pitched roof, door and windows. |
| `hall` | Wide building with a long roof and repeated bays. |
| `colonnade` | Row of columns under a flat or triangular top. |
| `pyramid` | Stepped or smooth triangular mass. |
| `tiered_tower` | Stack of shrinking floors with overhanging eaves. |
| `castle` | Keep with two side towers and battlements. |
| `gate` | Two posts with a decorated lintel. |
| `lighthouse` | Tapered banded tower with lamp room. |
| `windmill` | Tapered body with four rotating sails. |
| `wheel` | Large upright spoked wheel on a stand. |
| `tent` | Draped peaked canopy with pennant. |
| `stall` | Counter with striped awning. |
| `stage` | Raised platform with a framed backdrop. |
| `statue` | Figure or object on a plinth. |
| `fountain` | Stacked basins with paper water arcs. |
| `tree` | Trunk with layered canopy, may hold doors or lights. |
| `mushroom` | Stem with wide domed cap. |
| `crystal` | Cluster of angular shards. |
| `cave` | Rounded rock mass with a dark opening. |
| `ship` | Hull with mast, funnel or sail. |
| `vehicle` | Wheeled or railed body in side-on three-quarter view. |
| `rocket` | Finned upright capsule. |
| `balloon` | Round envelope with hanging basket. |
| `machine` | Boxy contraption with pipes, dials and a chimney. |
| `greenhouse` | Glazed frame with a curved or pitched roof. |
| `vessel` | Cup, pot, jar, bottle or kettle shape. |
| `creature` | Building in the shape of a friendly animal. |

### Material (40)

| Term | Definition |
|---|---|
| `cardstock` | Plain matte card, the default paper. |
| `corrugated` | Corrugated board with visible flutes. |
| `kraft` | Brown wrapping paper. |
| `newsprint` | Grey paper with faint unreadable print lines. |
| `tissue` | Thin translucent layers. |
| `vellum` | Frosted semi-clear sheet, used for glass and water. |
| `foil` | Metallic gold or silver paper. |
| `felt` | Soft matte fiber edge. |
| `wood` | Paper printed with wood grain. |
| `brick` | Offset brick pattern. |
| `stone` | Speckled blocks with uneven joints. |
| `marble` | Pale sheet with soft veins. |
| `clay` | Smooth warm earth tone. |
| `tile` | Small repeated glazed squares. |
| `thatch` | Fringed strips. |
| `bamboo` | Segmented vertical rods. |
| `canvas` | Woven texture with stitched seams. |
| `rope` | Twisted cord lines. |
| `copper` | Warm metal paper with green edges. |
| `brass` | Yellow metal paper with rivets. |
| `iron` | Dark metal paper with rivets. |
| `chrome` | Cool bright metal bands. |
| `glass` | Vellum panes in a dark frame. |
| `ice` | Pale blue vellum facets. |
| `snow` | White scalloped edge. |
| `sand` | Fine grain speckle. |
| `moss` | Green scalloped fringe. |
| `leafy` | Overlapping leaf shapes. |
| `bark` | Rough vertical strips. |
| `coral_paper` | Branching pink cut-outs. |
| `shell` | Ridged fan pattern. |
| `bone` | Off-white rounded rods. |
| `crystal_paper` | Faceted angular planes. |
| `candy` | Glossy stripes. |
| `biscuit` | Golden crumb texture with piped edge. |
| `fabric` | Printed cloth pattern. |
| `plastic` | Bright glossy solid color. |
| `neon` | Glowing outline tube. |
| `circuitry` | Right-angle line traces. |
| `cloudpuff` | White stacked scallops. |

### Music mood (18)

| Term | Definition |
|---|---|
| `sunny_stroll` | Bright ukulele and whistling for friendly daytime pages. |
| `harbor_shanty` | Rolling concertina and hand percussion for sea pages. |
| `market_bustle` | Busy plucked strings and frame drum for trade and crowds. |
| `jungle_groove` | Marimba, log drum and shaker for lush pages. |
| `desert_caravan` | Walking oud-like pluck and soft drum for dry pages. |
| `mountain_echo` | Wood flute and distant horn for high places. |
| `frost_chimes` | Celesta, sleigh shimmer and soft strings for cold pages. |
| `deep_blue` | Slow pads, bubbles and vibraphone for underwater pages. |
| `sky_drift` | Airy strings and harp for floating pages. |
| `cosmic_pulse` | Warm arpeggio synth for space and far-future pages. |
| `clockwork_waltz` | Ticking waltz of pizzicato and glockenspiel for machines. |
| `spooky_tiptoe` | Bassoon and pizzicato sneaking about. |
| `royal_parade` | Light brass and snare for castles and grand pages. |
| `cozy_hearth` | Soft guitar and brushed drum for homes and food. |
| `dream_lullaby` | Music box and reversed pads for dreams. |
| `toybox_romp` | Toy piano, kazoo and claps for play. |
| `retro_arcade` | Chunky square-wave swing for neon and games. |
| `ember_drums` | Warm toms and low flute for volcano and prehistoric pages. |

### Ambience (21)

| Term | Definition |
|---|---|
| `waves` | Surf rolling on a shore. |
| `harbor_bells` | Buoy bells, creaking rope and gulls. |
| `rain_soft` | Gentle rain on paper roofs. |
| `wind_high` | Thin high-altitude wind. |
| `jungle_life` | Insects, frogs and far birds. |
| `forest_birds` | Songbirds and rustling leaves. |
| `night_crickets` | Crickets and an occasional owl. |
| `desert_wind` | Dry wind over sand. |
| `cave_drips` | Echoing drips. |
| `underwater_hum` | Muffled bubbles and low hum. |
| `city_murmur` | Distant traffic and voices without words. |
| `market_chatter` | Friendly crowd walla and clinking. |
| `machinery_hum` | Pistons, ticks and soft steam. |
| `fireplace` | Crackling embers. |
| `snow_hush` | Near silence with soft flakes and far bells. |
| `lava_rumble` | Low bubbling rumble. |
| `space_hum` | Gentle ship drone and blips. |
| `festival_crowd` | Happy crowd, far music. |
| `meadow_breeze` | Grass, bees and breeze. |
| `music_box_room` | Quiet room tone with tiny chimes. |
| `river_flow` | Running water. |

### Event archetype (12)

| Term | Definition |
|---|---|
| `boost` | A timed rule change that makes one outcome better. No ladder needed. |
| `token_track` | Collect a themed token and climb a milestone ladder. |
| `build` | Rewards or discounts for building. |
| `stamp` | Makes Stamps better. |
| `parcel_sale` | Cheaper or improved parcels. |
| `companion` | Centered on companions. |
| `tournament` | Leaderboard against simulated rivals. |
| `club` | Shared goal with the simulated Book Club. |
| `login` | Rewards for showing up. |
| `pass` | The Library Card season pass. |
| `boss` | A cooperative struggle with a big friendly problem. |
| `minigame` | A side game with its own scene. |

### Metric (events, errands, ribbons) (47)

| Term | Definition |
|---|---|
| `press` | One press completed (free presses count). |
| `ink_spent` | Ink consumed by presses. |
| `triple` | A press that shows three of a kind. |
| `land_dot` | Foil Dots shown on the drums, counted one by one. |
| `land_leaf` | Foil Leaves shown on the drums. |
| `land_sun` | Foil Suns shown on the drums. |
| `land_plane` | Prank Planes shown on the drums. |
| `land_flap` | Secret Flaps shown on the drums. |
| `land_weight` | Paperweights shown on the drums. |
| `land_ink` | Ink Drops shown on the drums. |
| `land_crease` | Origami Squares shown on the drums. |
| `land_crumple` | Crumples shown on the drums. |
| `prank_done` | Any Prank launched, blocked or not. |
| `prank_success` | A Prank that flopped a pop-up. |
| `revenge_done` | A Prank launched from the revenge list. |
| `caper_done` | A Flap Caper finished in any way. |
| `caper_clean` | A Flap Caper left before the cat woke. |
| `mother_lode` | The Mother Lode flap found. |
| `build_level` | One pop-up level built. |
| `build_spend_cu` | CU spent on pop-up levels, after rebates. |
| `crisp_pull` | A pull-tab released in the gold zone. |
| `page_complete` | A page completed. |
| `smooth_done` | A flopped pop-up smoothed. |
| `foldling_done` | A Foldling finished. |
| `topsy_done` | A Topsy Page finished. |
| `weight_block` | A rival Prank blocked by a Paperweight. |
| `parcel_open` | A parcel opened. |
| `stamp_new` | A new Stamp added to the album. |
| `stamp_dup` | A duplicate Stamp turned into Scraps. |
| `set_complete` | A Stamp set completed. |
| `scraps_spent` | Scraps spent at the Scrap Bench. |
| `swap_done` | A Stamp Swap completed. |
| `gift_sent` | A Postcard gift sent to a Pen Pal. |
| `gift_claimed` | A Postcard gift claimed. |
| `companion_fed` | A companion fed. |
| `companion_xp` | Companion XP gained. |
| `fortune_opened` | The daily Fortune Folder opened. |
| `bottle_shaken` | The daily bottle shaken. |
| `bookmark_collected` | Bookmark royalties collected. |
| `login_day` | A day on which the game was opened, counted once. |
| `errand_done` | A daily errand completed. |
| `minigame_play` | One minigame play finished. |
| `milestone_claimed` | An event milestone claimed. |
| `club_point` | A point given to the Book Club goal. |
| `foil_earned_cu` | CU of Foil gained from any source. |
| `doodle_kept` | A rival doodle kept as a sticker. |
| `minigame_score` | Points scored in the minigame of this event. |

### Motif (132)

Every motif has a vector drawing in `content/procedural_art.json`.

`star`, `moon`, `sun`, `cloud`, `snowflake`, `raindrop`, `lightning`, `flame`, `wave`, `leaf`, `flower`, `vine`, `mushroom`, `tree`, `pinecone`, `cactus`, `palm`, `coral`, `shell`, `fish`, `whale`, `octopus`, `starfish`, `jellyfish`, `anchor`, `sail`, `rope`, `lantern`, `lamp`, `candle`, `bell`, `gear`, `spring`, `pipe`, `clock`, `hourglass`, `key`, `lock`, `book`, `scroll`, `quill`, `letter`, `pencil`, `scissors`, `button`, `needle_thread`, `map`, `compass`, `crown`, `crest`, `flag`, `bunting`, `ribbon`, `mask`, `drum`, `horn`, `harp`, `note`, `ball`, `puzzle`, `block`, `kite`, `balloon`, `wheel`, `cart`, `rail`, `barrel`, `crate`, `basket`, `umbrella`, `fruit`, `berry`, `bread`, `cake`, `candy`, `cheese`, `noodle`, `teacup`, `spoon`, `kettle`, `egg`, `nest`, `feather`, `bird`, `owl`, `penguin`, `cat`, `dog`, `rabbit`, `fox`, `bear`, `elephant`, `turtle`, `frog`, `snail`, `butterfly`, `bee`, `beetle`, `spider`, `bat`, `dragon`, `dinosaur`, `bone`, `fossil`, `crystal`, `gem`, `stone_ring`, `spiral`, `arrow`, `antenna`, `satellite`, `rocket`, `planet`, `comet`, `robot`, `circuit`, `window`, `stained_glass`, `stripe`, `checker`, `dots`, `zigzag`, `column`, `ladder`, `door`, `mirror`, `footprint`, `pumpkin`, `ghost`, `potion`, `magnet`, `rainbow`

---

## 17. Glossary

| In-world word | Meaning | Code or data term |
|---|---|---|
| Page | Destination | theme |
| Chapter | World | world |
| Pop-up | Landmark | building |
| Press, to roll the Press | Spin | press |
| Pressure | Bet multiplier | pressure, betLevels |
| Foil | Coins | coins, CU |
| Ink | Energy | energy |
| Paperweight | Shield | shield |
| Prank | Attack | attack |
| Flap Caper | Raid | raid |
| Flopped / to smooth | Damaged / to repair | flopped / repair |
| Folds, Foldling | Origami meter and its result | fold, foldling |
| Stamp, Gilded Stamp | Card, golden card | card, golden |
| Parcel | Chest | chest |
| Scraps | Duplicate currency | scraps |
| Pen Pal, Postcard | Friend, gift | penPal, gift |
| Book Club | Crew | club |
| Noticeboard | Events hub | events |
| Library Card | Season pass | pass |
| Margin News | While-you-were-away report | whileAway |
| Errand, Ribbon | Daily quest, achievement | errand, achievement |
| Corner Stationery | Shop | shop |
