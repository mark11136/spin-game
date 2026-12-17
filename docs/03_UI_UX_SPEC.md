# Pop Atlas — UI/UX Specification

Companion to `docs/01_GDD.md`. Strings: `content/strings/en.json`. Sounds: `content/audio_manifest.json`. Colors and type: `docs/04_BRAND_BOOK.md`.

**One-line promise:** one thumb, one glance, and everything feels like it was cut out for you.

---

## 1. Canvas and scaling

- **Reference viewport:** 390 × 844 pt, portrait. Safe areas: top 47, bottom 34 on the reference device; always read the real insets.
- **Grid:** 4 pt. Screen margin 16. Gap between cards 12.
- **Layers, back to front:** Pixi scene (page, press, effects) → DOM HUD → DOM sheets and popups → Pixi overlay (flying Foil, confetti) → DOM toasts → tutorial veil.
- **Width 360–430:** the layout keeps its vertical order; the page art area scales with width; HUD chips keep their size and the space between them changes. Font sizes do not scale.
- **Short screens (height under 740):** the page art area shrinks from 46% to 40% of the height, the event rail shows 3 icons instead of 4, the bottom bar loses its labels.
- **Tall screens (over 900):** extra height goes to the page art area.
- **Tablets and desktop browsers (width over 500):** the game stays in a centered column with aspect ratio 9:16 up to 560 pt wide. The rest shows the page's background, blurred to 24 and darkened by 20%, with a paper edge shadow on the column.
- **Landscape on a phone** is locked. In a browser with a landscape window the same column rule applies.
- **Left-handed layout** mirrors the event rail, Pressure dial and Build button.

---

## 2. Main screen: the Press (home)

The game has one home. The page stands on top, the press sits below, and everything else slides over it.

**Purpose:** press, watch, build, notice what is new.

```
+------------------------------------------+  0
| [portrait 12]        (Page 24 name)  [=] |  47   top bar, 44 high
| (Foil 1,284,500)   (Ink 46/60 +3:12)     |  95   currency chips, 36 high
|                                          |
| [ev]        clouds                 [fold]|  event rail left, Foldling tray right
| [ev]    1         2                 5/8  |
| [ev]        3                            |  PAGE ART AREA  y 135–523 (46%)
| [ev]                              [news] |
|         4         5               [gift] |
|  * 17/25 stars =======-----              |  505   star bar, 12 high
+---------- paper tear edge ---------------+  523
|        .--------------------------.      |
| (P)(P) |  DRUM   |  DRUM  |  DRUM  |      |  541–661 drums, 3 × 92 × 112
| (P)    |  sun    |  leaf  |  fold  | [B]  |  Paperweights left, companions right
|        '--------------------------'  [S] |
|   ( - x5 + )                        [M]  |  671   Pressure dial, 44 high
|  [BUILD]     (   P R E S S   )  [AUTO ^] |  723   Build 76×64 | Press 168×76
+------------------------------------------+
|  Atlas   Stamps  Noticebd.  Pals   Shop  |  790–844 bottom bar, 54 + safe area
+------------------------------------------+
```

**Components**
- *Portrait:* 44 × 44, frame cosmetic, star count below. Opens Profile.
- *Page plate:* name on a ribbon; tap opens the page info sheet.
- *Menu [=]:* Settings, Inbox, Errands, Ribbons, Desk Calendar, Book Club.
- *Foil chip:* counter with short format (M, B, T). Tap opens the Foil tab of the shop (from page 4).
- *Ink chip:* bottle with a liquid level, `46/60`, time to the next drop below it. Above the cap the number turns gold and the timer reads `press.bottle_full`. Tap opens the Ink sheet.
- *Event rail:* up to 4 round icons of 52 with a progress ring and time left; more are behind a stacked icon. Opens the event.
- *Foldling tray:* 56 × 64, the square folds step by step, `n/8` below.
- *Star bar:* 25 segments.
- *Drums:* 3 paper drums behind glass, symbol size 84.
- *Paperweights:* one glass dome per owned piece, empty outlines up to the cap.
- *Companions:* 44 each, with a ring for awake time; asleep ones are curled up.
- *Pressure dial:* 132 × 44 stepper; long press opens the full dial; info icon explains the odds.
- *Press button:* 168 × 76, the largest element. Label `press.button`; under it the Ink cost. Holding for 0.6 s opens Auto Press.
- *Build button:* 76 × 64, shows the cheapest level's price and a fill bar; glows when affordable.
- *Bottom bar:* 5 tabs of 72 × 54 with icon and label, badges for anything to claim.

**States**

| State | What changes |
|---|---|
| Empty bottle | The Press button turns into a glass bottle with `press.button_empty`; tap opens the Empty Bottle sheet |
| Auto running | The button reads `press.auto_on`; a tap stops it |
| Topsy | Playfield rotated 180°, button `press.button_free`, ribbon `topsy.free_left` |
| Feature locked | Tabs are folded flat and grey with a small page number; a tap shows `common.unlocks_at_page` |
| Offline | Nothing changes |
| Error in art | The procedural version is shown silently |

**Press sequence:** button down 60 ms → drums roll 520 ms → stop at 520, 720 and 920 ms → result text 120 ms later → rewards fly 500–900 ms. Total 1.4 s for a small result. The next press may start 250 ms after the last drum stops; the rewards finish on top. "Faster drums" shortens rolling to 260 ms.

**Transitions:** sheets slide from the bottom edge like a pulled sheet of paper (260 ms). Full screens turn in like a page (420 ms).
**Sounds:** sfx_press_down, sfx_press_drum_loop, sfx_press_stop_1, sfx_press_stop_2, sfx_press_stop_3, sfx_press_anticipation, sfx_press_anticipation_crumple, sfx_press_small, sfx_triple_dot, sfx_triple_leaf, sfx_triple_sun, sfx_weight_gain, sfx_fold_add, sfx_event_token, sfx_foil_fountain, sfx_foil_land, sfx_ui_counter_tick, sfx_ui_counter_end, sfx_ink_drop, sfx_ink_gain, sfx_ink_full, sfx_press_auto_on, sfx_press_auto_off, sfx_press_pressure_up, sfx_press_pressure_down, sfx_press_empty, sfx_crumple_grumble
**Haptics:** press light; drum stops light, light, medium; triples success; Crumple triple heavy × 2
**Strings:** `press.*`, `nav.*`, `currency.*`, `access.*`, `common.unlocks_at_page`

---

## 3. Screens

Format of every entry: purpose, wireframe, components and behavior, states, motion, sounds, haptics, strings.

### 3.1 Splash
**Purpose:** the studio moment, 1.2 s at most, and only on a cold start.
```
|                                          |
|              [ closed book ]             |
|        A book that opens itself          |
|                                          |
```
**Behavior:** native splash (plain cream with the emblem) hands over to the same picture in the web view with no flash. Reduced motion shows a still image.
**States:** normal only. **Motion:** the book cover lifts 6°. **Sounds:** none. **Haptics:** none. **Strings:** `splash.studio`

### 3.2 Loading
**Purpose:** hide loading and teach one small thing.
```
|               POP ATLAS                  |
|        [ a page pops up slowly ]         |
|        [=======>-----------]  62%        |
|   "Arrows in a Caper always point..."    |
```
**Components:** logo, a pop-up of the current page that rises with progress, progress bar, one tip from `tip.*` (rotates every 4 s, tap for the next).
**States:** loading; ready (continues by itself); error (3.46). Target: under 5 s on the reference phone.
**Motion:** the pop-up rises exactly with the progress. **Sounds:** sfx_build_pop at 100%. **Haptics:** light at 100%. **Strings:** `app.title`, `app.loading`, `tip.*`

### 3.3 Title (first launch and after a long break)
**Purpose:** a warm hello before the first touch unlocks audio.
```
|               POP ATLAS                  |
|      [ open Atlas, Tuck waving ]         |
|            Tap to open the Atlas         |
|  v1.0                            [gear]  |
```
**Behavior:** shown on the first launch and after 24 hours away; otherwise the game opens directly on the Press.
**States:** first launch goes to the chapter 1 intro; returning shows a greeting and the page number. **Motion:** Tuck blinks and waves every 5 s; the text breathes. **Sounds:** sfx_page_turn on tap. **Haptics:** medium. **Strings:** `app.*`, `home.*`

### 3.4 Chapter scene (intro and outro)
**Purpose:** tell the story in 3 to 4 paper dioramas.
```
|  Chapter 4                        Skip   |
|                                          |
|          [ full-width diorama ]          |
|                                          |
|   "Inside, reed sheets dry on lines..."  |
|                 o * o                    |
```
**Components:** diorama made of background layers, character cut-outs and one moving part; caption; dots; Skip.
**Behavior:** 2.5 s per frame, tap for the next. Text from `worlds[].introScene` and `outroScene`.
**States:** intro, outro, replay from the Atlas. **Motion:** layers slide in from different depths, 320 ms. **Sounds:** sfx_page_scene_next, sfx_page_chapter at the end of an outro. **Haptics:** light per frame. **Strings:** `chapter.*`

### 3.5 Build sheet and pull-tabs
**Purpose:** spend Foil and raise the page.
```
|        page art, camera moves closer     |
|        [pop-up 3 outlined, level 2]      |
+------------------------------------------+
| The Bookmark Belfry         ** ** ** (2) |
| A three-story belfry whose bell...       |
|  [=tab=]>>>>>>>>>[ gold zone ]>>>>>>     |
|  12,480 Foil                Crisp x3     |
|  ( 1 ) ( 2 ) (*3*) ( 4 ) ( 5 )           |
+------------------------------------------+
```
**Components:** landmark name and description, level pips with names `page.level_1` to `page.level_4`, pull track 300 × 56 with a tab of 64 × 56, price, streak, 5 selector chips with state icons.
**Behavior:** opens on the cheapest affordable pop-up. Rules in GDD 15.1. After a pull the sheet stays open and selects the next affordable one. Swiping down closes it.
**States:** affordable; too expensive (the tab is grey, shows `page.cannot_afford`); flopped (the track turns into a smoothing strip, rub left and right twice, `page.smooth`); maxed (`page.max_level` and a seal); tap mode from Settings.
**Motion:** the pop-up follows the finger; on release it overshoots to 108% and settles in 360 ms; stars fly to the star bar. **Sounds:** sfx_build_tab_out, sfx_build_pull_loop, sfx_build_gold_zone, sfx_build_pop, sfx_build_crisp, sfx_build_level_1, sfx_build_level_2, sfx_build_level_3, sfx_build_level_4, sfx_build_star, sfx_build_smooth, sfx_ui_denied. **Haptics:** selection ticks while pulling, medium on release, success when crisp. **Strings:** `page.*`, `common.not_enough_foil`

### 3.6 Page complete and travel
**Purpose:** the biggest regular celebration.
```
|            Page complete!                |
|     [ whole page folds and pops up ]     |
|   +25 Ink   +1 Plain Envelope            |
|   "Paperwick Village stands tall again." |
|                          Turn the page / |
```
**Behavior:** Grand Pop (2.4 s) → rewards → the bottom right corner curls; drag it or tap. The next page arrives flat, its name is stamped on, and its tagline appears.
**States:** normal; chapter finale (adds a chapter gift, then the outro scene and the next intro); page 300 (special ending, `page.atlas_complete`, then `page.second_printing`).
**Motion:** page curl 700 ms, follows the finger. **Sounds:** sfx_page_grand_pop, sfx_confetti_pop, sfx_page_turn, sfx_page_unlock. **Haptics:** heavy at the pop, then success. **Strings:** `page.complete_title`, `page.complete_body`, `page.grand_pop`, `page.travel`, `page.travel_hint`, `page.next_page`, `page.chapter_complete`, `page.chapter_reward`, `page.atlas_complete`, `page.atlas_complete_body`, `page.second_printing`

### 3.7 Page info sheet
**Purpose:** lore and progress of one page.
```
| Page 24: Admiral's Bathtub               |
| "tagline"                                |
| lore text, 2 to 3 sentences              |
| 1 name **  2 name ***  3 name *  ...     |
| biome / era / moods          17 of 25 *  |
```
**States:** current page; finished page (adds Bookmark and Visit). **Motion:** sheet 260 ms. **Sounds:** sfx_ui_open_panel, sfx_ui_close_panel. **Haptics:** light. **Strings:** `page.title`, `page.lore`, `page.stars_count`, `map.bookmark`, `map.visit`

### 3.8 Empty Bottle sheet
**Purpose:** always offer something to do, free things first.
```
|           The bottle is empty            |
|      (bottle)  Next drop in 6:12         |
| [ Shake the Bottle             +10 ]     |
| [ 4 Postcards to claim          +4 ]     |
| [ 2 Errands left today          Go ]     |
| [ Your Fortune Folder is ready  Go ]     |
| [ 3 free plays waiting          Go ]     |
|        Remind me when it is full [x]     |
|               More Ink in the shop >     |
```
**Behavior:** rows appear only when available, in the order of GDD section 3. Opens by itself the first time each day the bottle runs dry, later only on tap.
**States:** nothing available (only timer, reminder and shop link); reminders off. **Motion:** rows slide in 60 ms apart; the bottle tilts with the phone. **Sounds:** sfx_ink_shake, sfx_ink_gain. **Haptics:** soft ticks while shaking. **Strings:** `empty.*`

### 3.9 Auto Press popover
**Purpose:** choose how many presses run by themselves.
```
|  Auto Press                              |
|  (10) (25) (50) (Until the Ink runs out) |
```
**States:** unlocked; locked (page 2). **Motion:** pops out of the button 180 ms. **Sounds:** sfx_ui_open_panel, sfx_press_auto_on. **Haptics:** light. **Strings:** `press.auto_title`, `press.auto_10`, `press.auto_25`, `press.auto_50`, `press.auto_all`

### 3.10 Pressure dial
**Purpose:** pick the Pressure, understand that the odds stay the same.
```
|        x1  x2  x3  x5 [x10] x20 x50      |
|   Uses 10 Ink per press                  |
|   Higher Pressure uses more Ink...       |
```
**States:** available; needs more Ink (grey with `press.pressure_needs`; normal for ×5 and up until Ink is banked); locked by page. **Motion:** a brass needle swings. **Sounds:** sfx_press_pressure_up, sfx_press_pressure_down, sfx_ui_scroll_tick. **Haptics:** selection per step. **Strings:** `press.pressure`, `press.pressure_value`, `press.pressure_info`, `press.pressure_locked`, `press.pressure_needs`, `press.pressure_down`

### 3.11 Prank flow
**Purpose:** choose, launch, laugh.
```
| (Neighbor) (Revenge 2) (Pen Pals)        |
|  [face] Juno, page 25         Someone else|
|                                          |
|        rival's page, dotted rings        |
|            (1)      (2)                  |
|                (3)                       |
|            (4)      (5)                  |
|  Leave a doodle: (m) (o) (^) (s)         |
|               Fwomp!  +200 Foil          |
```
**Components:** target tabs, rival card, 5 targets of at least 64 × 64, doodle strip, result banner.
**States:** random; revenge list (from page 3; empty: `prank.no_revenge`); pals (from page 5); blocked; already flopped; auto-choice after 6 s (a ring counts down).
**Motion:** rival's page slides in from the right (320 ms); plane loop 1.2 s; fold 460 ms; skippable after 0.8 s. **Sounds:** sfx_prank_start, sfx_prank_doodle, sfx_prank_fly, sfx_prank_flop, sfx_prank_sticker, sfx_prank_block, sfx_prank_giggle. **Haptics:** medium at the bonk, rigid when blocked. **Strings:** `prank.*`, `rival.*`

### 3.12 Flap Caper: cover choice
**Purpose:** pick a risk.
```
|      Whose page shall we peek at?        |
| [Thin Page ] [*Plump Page*] [Bulging   ] |
| [ face     ] [ face       ] [ face     ] |
| small loot   good loot      big loot     |
| cat: Zzz     cat: zz        cat: o       |
```
**States:** normal; first Caper of the day (`caper.page_of_day` on Bulging); automatic choice after 6 s. **Motion:** covers fan out 300 ms. **Sounds:** sfx_caper_start, sfx_caper_cover. **Haptics:** light. **Strings:** `caper.choose_cover`, `caper.cover_thin`, `caper.cover_plump`, `caper.cover_bulging`, `caper.cover_thin_hint`, `caper.cover_plump_hint`, `caper.cover_bulging_hint`, `caper.page_of_day`

### 3.13 Flap Caper: flaps
**Purpose:** follow arrows, stay quiet, leave in time.
```
|  Noise [o-----o]       5 lifts left      |
|   [ ][ ][->][ ]                          |
|   [ ][18][ ][ ]          (cat on cushion)|
|   [ ][ ][v ][ ]           zzz            |
|   Loot: 78 x5                            |
|        [   Tiptoe Out   ]                |
```
**Components:** 12 flaps of 78 × 78, round lamp light on the finger, noise meter with 2 bells, running loot, Tiptoe Out 220 × 56.
**States:** start (the first lift is safe); one creak (the cat opens an eye, the edge of the screen turns amber); woken (`caper.woke`); Mother Lode found (gold burst, the arrow hints stop); no lifts left (ends as a clean getaway).
**Motion:** flap lift 260 ms; at the end all flaps open one after another 40 ms apart. **Sounds:** sfx_caper_lift, sfx_caper_foil, sfx_caper_lode, sfx_caper_creak, sfx_caper_snore, sfx_caper_wake, sfx_caper_tiptoe. **Haptics:** light per lift, warning on a creak, heavy when the cat wakes. **Strings:** `caper.*`, `access.flap_label`

### 3.14 Margin News
**Purpose:** a funny, quick report of what happened.
```
|        THE MARGIN NEWS                   |
|        While you were away               |
| [face] Juno flopped your Glue-Pot Granary|
|        (Return)   (Keep the doodle)      |
| [dome] Your Paperweight stopped Wes      |
| [post] Amara sent you a Postcard         |
|                [ Continue ]              |
```
**States:** 1 to 4 stories; quiet day (`news.quiet`) is shown only if the player was away for more than 6 hours. **Motion:** newspaper spins in and unfolds, 480 ms. **Sounds:** sfx_news_unfold, sfx_weight_lost. **Haptics:** light. **Strings:** `news.*`

### 3.15 Foldling chooser and result
**Purpose:** choose the next animal, enjoy the finished one.
```
|  What shall we fold?                     |
|  [Crane 8] [Frog 8] [Boat 9] [locked]    |
|  Brings a basket of Foil                 |
|  Worth x2.4  (i)          [ Fold again ] |
```
**States:** choosing (does not block the press; after 8 s the last pattern continues); locked patterns show their page; finished (the Foldling crosses the screen and drops its gift, 1.6 s). **Motion:** paper folds in 8 steps of 90 ms. **Sounds:** sfx_fold_complete, sfx_fold_crane, sfx_fold_frog, sfx_fold_boat, sfx_fold_dragon. **Haptics:** success. **Strings:** `fold.*`

### 3.16 Topsy Page
**Purpose:** six presses of happy nonsense.
```
|  (playfield upside down)   4 free presses|
|           Foil x2 ribbon                 |
|  summary card: You shook out 84,000 Foil |
```
**States:** entry 0.9 s; running; extra presses; summary; reduced motion (a frame instead of rotation). **Motion:** 180° turn, 900 ms, easeInOutBack. **Sounds:** sfx_topsy_flip, sfx_topsy_land, sfx_topsy_press, sfx_topsy_return. **Haptics:** heavy at landing. **Strings:** `topsy.*`

### 3.17 Atlas Index (map)
**Purpose:** pride, orientation, Bookmarks.
```
|  The Atlas        5,125 stars       [x]  |
|  Chapter 2: Salt & Sails                 |
|   (13)--(14)--(15)                       |
|                 \                        |
|   (18)--(17)--(16)                       |
|     \                                    |
|   (19)--(20)--[21 YOU]- - (22) - -       |
|  [ribbon][ribbon][+]   Royalties 140     |
|  < chapter                  chapter >    |
```
**Components:** one chapter per spread, 12 nodes of 64, dotted path, portrait at the current node, Bookmark strip.
**States:** completed (mini pop-up, tap to visit), current (wiggles), future (flat, name hidden until the chapter before is finished), all complete. **Motion:** spreads turn like pages, swipe sideways. **Sounds:** sfx_page_turn, sfx_ui_tap. **Haptics:** light. **Strings:** `map.*`, `access.close_button`

### 3.18 Bookmarks picker
**Purpose:** a small matching puzzle.
```
|  Bookmarks            Match bonus +40%   |
|  [Stormglass Cape][Seagull Steps][ + ]   |
|  Filter: (coast) (modern) (cozy)         |
|  list: page, biome, era, moods, preview  |
```
**States:** slot empty, filled, locked, waiting (`bookmark.swap_wait`); full royalties glow. **Motion:** the ribbon drops into the page, 240 ms. **Sounds:** sfx_royalties_collect, sfx_ui_confirm. **Haptics:** light. **Strings:** `bookmark.*`

### 3.19 Gallery mode (visit a finished page)
**Purpose:** admire what you built.
```
|  < back                    page 20       |
|        full page, no HUD, parallax       |
|   tap a pop-up: name and description     |
```
**States:** normal. Dragging moves the parallax layers. **Motion:** slow camera drift. **Sounds:** page ambience and music only. **Haptics:** none. **Strings:** `common.back`, `page.lore`

### 3.20 Stamp album
**Purpose:** see sets and progress.
```
|  First Edition   Closes in 12d   71/108  |
|  Album prize [cabinet] [frame]           |
|  [Set 1  9/9 *] [Set 2  8/9] [Set 3 ]    |
|  [Set 4  6/9 ]  [Set 5  5/9] [Set 6 ]    |
|  (Swaps)  (Scrap Bench)  (Shelf)         |
```
**States:** set complete (seal), claimable (badge), season ending within 3 days (amber timer), first visit. **Motion:** tiles 30 ms apart. **Sounds:** sfx_ui_tab, sfx_set_complete, sfx_album_complete. **Haptics:** success on a claim. **Strings:** `album.*`

### 3.21 Stamp set
**Purpose:** nine Stamps and their reward.
```
|  < Salt & Sails                    8/9   |
|  [st][st][st]                            |
|  [st][st][??]                            |
|  [st][st][st gilded]                     |
|  Reward: 40 Ink, 400 CU                  |
```
**States:** owned; missing (grey perforated outline with rarity stars); duplicates (`album.duplicates`); claimable. **Motion:** shimmer on Gilded ones. **Sounds:** sfx_stamp_place, sfx_ui_counter_end. **Haptics:** light. **Strings:** `album.set_progress`, `album.set_complete`, `album.not_found`, `album.gilded`

### 3.22 Stamp detail
**Purpose:** enjoy one Stamp.
```
|            [ large Stamp ]               |
|      Longship at Dawn   * * *            |
|      "flavor line"                       |
|   (Ask Pen Pals)      (Give away)        |
```
**States:** owned, missing, Gilded, swappable today. Tilting the phone moves the foil shine. **Motion:** grows from its place, 260 ms. **Sounds:** sfx_stamp_reveal, sfx_gift_send. **Haptics:** light. **Strings:** `album.rarity`, `album.found_in`, `album.request`, `album.requested`, `album.give`, `album.golden_day`

### 3.23 Parcel opening
**Purpose:** suspense without waiting.
```
|            [ Hatbox, wobbling ]          |
|            Tap to lift the lid           |
|     [St][St][NEW][St][St]                |
|     2 new, 9 Scraps     [ Open all ]     |
|                                   (i)    |
```
**Behavior:** tap 1 opens the lid; Stamps fly out and turn over one by one, the rarest last; a tap turns all. Extras follow. With more than one parcel, `parcel.open_all` shows one shared summary.
**States:** new Stamp; duplicate (shreds into Scraps); 4 or 5 stars (gold burst); pity used (a small note). **Motion:** 220 ms per Stamp. **Sounds:** sfx_parcel_shake, sfx_parcel_open, sfx_stamp_reveal, sfx_stamp_new, sfx_stamp_rare, sfx_stamp_duplicate. **Haptics:** light per Stamp, success for rare ones. **Strings:** `parcel.*`, `album.new_stamp`, `album.to_scraps`

### 3.24 Stamp Swaps
**Purpose:** trade duplicates with simulated pals.
```
|  Stamp Swaps          New offers in 5h   |
|  [Keiko] offers [Stamp NEW] for [x2]     |
|                 (No, thanks)  (Swap)     |
|  [Otto ] offers [Stamp]     for [x3]     |
|  Ask for a Stamp:  [ choose ]            |
```
**States:** offer useful (`swap.need`); none (`swap.none`); Golden Post running (gilded row on top). **Motion:** the two Stamps cross paths, 420 ms. **Sounds:** sfx_swap_done. **Haptics:** success. **Strings:** `swap.*`

### 3.25 Scrap Bench
**Purpose:** buy the missing piece.
```
|  Scrap Bench                 (152) Scraps|
|  [Plain Envelope 15]  [Hatbox 90]        |
|  [Trunk 220]          [40 Ink 60]        |
|  [Pick up to 3* 50]   [Pick 4* 110]      |
|  [Pick 5* 220]        [Pick Gilded 350]  |
```
**States:** affordable; limit reached (`bench.weekly_limit`); picker grid; nothing missing. **Motion:** paper shreds fly into the new Stamp. **Sounds:** sfx_scrap_spend. **Haptics:** medium. **Strings:** `bench.*`

### 3.26 Companions
**Purpose:** feed, level, cuddle.
```
|  [ Blot large, animated ]     Level 6    |
|  Awake for 3h 12m                        |
|  Every 16th press costs no Ink           |
|  XP [=====-----] 140/365                 |
|  Level 10: Bigger Shake                  |
|  [Crumb x4] [Tart x2] [Feast x0]         |
|  ( Blot )  ( Snip )  ( Marble )          |
```
**States:** awake, napping, locked (silhouette and page), no food (`companion.no_food`), timer full. **Motion:** eats and wiggles; a tap gives a small reaction. **Sounds:** sfx_companion_wake, sfx_companion_munch, sfx_companion_blot, sfx_companion_snip, sfx_companion_marble, sfx_companion_level, sfx_companion_yawn. **Haptics:** light when eating. **Strings:** `companion.*`

### 3.27 Pen Pals
**Purpose:** send and claim Postcards in two taps.
```
|  Pen Pals      12 of 30 claimed today (i)|
|  [ Claim all (6) ]      [ Send to all ]  |
|  [face] Amara   On page 25      (Send)   |
|  [face] Teodor  On page 23      Sent     |
```
**States:** nothing to claim; all sent; first visit; info shows `pals.simulated`. **Motion:** Postcards fly to the mailbox. **Sounds:** sfx_gift_send, sfx_gift_claim. **Haptics:** light. **Strings:** `pals.*`

### 3.28 Inbox
**Purpose:** nothing is ever lost.
```
|  Inbox                                   |
|  [From Lantern Trail]   rewards  (Claim) |
|  [From the album ...]   rewards  (Claim) |
```
**States:** empty (`inbox.empty`). Items keep for 30 days; on expiry they are claimed automatically. **Motion:** rows collapse. **Sounds:** sfx_gift_claim. **Haptics:** light. **Strings:** `inbox.*`

### 3.29 Book Club
**Purpose:** a shared goal at a glance.
```
|  The Dog-Eared Dozen     20 members  (i) |
|  This Week's Reading      13,420         |
|  [==o====o=====-----o------o]            |
|  You gave 640             (Claim gift 2) |
|  Members: Runa 2,110 / Elif 1,870 ...    |
|  (Club table)  (Cheer)   (Change club)   |
```
**States:** choosing a club (5 cards); under 200 points (`club.need_points`); gift ready; switch waiting. **Motion:** the bar fills in page-flip steps. **Sounds:** sfx_club_point, sfx_club_tier, sfx_cheer. **Haptics:** success on a gift. **Strings:** `club.*`, `pals.simulated`

### 3.30 The Noticeboard (events hub)
**Purpose:** everything that is on now and next.
```
|  The Noticeboard                         |
|  Pinned now                              |
|  [ big banner: Lantern Trail   1d 4h ]   |
|  [ banner: Album Sprint  ] [ Boost  ]    |
|  Coming up                               |
|  [ Snail Mail Route   starts in 2d ]     |
|  [ Library Card ]   [ Book Club ]        |
```
**States:** locked before page 5; seasonal skin. **Motion:** notes swing on their pins. **Sounds:** sfx_ui_open_panel, sfx_event_start. **Haptics:** light. **Strings:** `event.title`, `event.active`, `event.upcoming`, `event.none`, `common.ends_in`, `common.starts_in`

### 3.31 Event screens by archetype
All use one frame: banner (390 × 180), name, tagline, timer, rules button, body, main button. Accent color from `ui.accent`. Shared states: running, ladder finished (`event.ladder_done`), ended (`event.ended`), joined late. Shared sounds: sfx_event_start, sfx_event_step, sfx_event_final, sfx_event_token, and sfx_event_rank_up when a tournament rank improves. Shared haptics: success per step. Shared strings: `event.*`

| Archetype | Body |
|---|---|
| boost | Big icon, one sentence, a live "Active now" stamp, button Go to the press |
| token_track | Vertical ladder of gifts with the token counter; the next three steps are always visible; major steps are larger |
| build | Discount: the price ribbon is shown on the Build sheet. Contest: ladder plus streak. Relay: five scaffolds racing, places and the choice of prize |
| stamp | One sentence and a shortcut to parcels or swaps; Golden Post shows its two Stamps; Album Sprint uses the ladder |
| parcel_sale | Parcel shelf with old and new Foil prices and daily limits |
| companion | Three companions on a blanket or podium, timers, shortcut to feeding, ladder for Best in Show |
| tournament | Table of 50 with the player pinned at the bottom, rank gifts, small ladder on top |
| club | Shared bar and member list; the Quilt shows a 6 × 6 grid, tap a cell to place a patch |
| login | Row of 7 letters, or 4 candles with Errand progress |
| pass | See 3.43 |
| boss | Large Crumple or the Ink Tide wave reacting to progress, ladder grouped by mood or by neighbor buckets |
| minigame | See 3.32 to 3.41 |

```
|  [ banner with scene ]          1d 04h   |
|  Lantern Trail              Lanterns 412 |
|   (560) [gift]                           |
|   (420) [gift] <- next   [=====---]      |
|   (300) [gift]  claimed                  |
|            [ Go to the press ]           |
```

### 3.32 Minigame shell
**Purpose:** one frame for all nine games.
```
|  x    Moon Pond             4 plays      |
|  [ ladder strip: score and next gift ]   |
|  [            scene 390 x 560         ]  |
|  [ control area or instruction       ]   |
|  result card: You scored 50  (Again)     |
```
**States:** first play (3-step picture guide), playing, paused, no plays (`mini.next_play`), result, quit question. **Motion:** the scene folds out of the banner, 420 ms. **Sounds:** sfx_mini_start, sfx_mini_good, sfx_mini_miss, sfx_mini_result, sfx_mini_tick. **Haptics:** light on good, soft on a miss. **Strings:** `mini.*`

### 3.33 Snail Mail Route
```
|     path of 24 stones around a garden    |
|          (snail)                         |
|      [ card 3 ]     [ card 5 ]           |
```
**Behavior:** the landing stone of each card is highlighted before the choice. **States:** puddle (one card only), lap finished. **Motion:** 180 ms per stone. **Sounds:** sfx_mini_snail, sfx_mini_good. **Haptics:** light per stone. **Strings:** `mini.route_pick`, `mini.route_lap`

### 3.34 Shadow Match
```
|     [ object on a string ]               |
|  (sh)(sh)(sh)(sh)                        |
|  (sh)(sh)(sh)(sh)      time ring         |
```
**States:** three rounds, right, wrong (the correct one glows). **Motion:** shadows sway. **Sounds:** sfx_mini_good, sfx_mini_miss, sfx_mini_tick. **Haptics:** light. **Strings:** `mini.shadow_find`

### 3.35 Beanstalk Dare
```
|     cloud        holds 84%               |
|    (leaf L)    (leaf R)                  |
|         Tuck                             |
|   Score 41          [ Climb down ]       |
```
**States:** climbing, slipped, climbed down, top reached. **Motion:** camera follows 240 ms per leaf. **Sounds:** sfx_mini_climb, sfx_mini_miss, sfx_event_final at the top. **Haptics:** light, heavy on a slip. **Strings:** `mini.climb_left`, `mini.climb_right`, `mini.climb_down`, `mini.climb_chance`, `mini.climb_slip`

### 3.36 Moon Pond
```
|   moon      (lantern swings)             |
|   ---- water, 3 rings --------           |
|    fish    fish       fish               |
|   tension [---green---]  Hold to reel    |
```
**States:** aiming, reeling, caught, escaped, new journal entry. **Motion:** water ripples. **Sounds:** sfx_mini_splash, sfx_mini_good, sfx_mini_miss. **Haptics:** continuous soft while in green. **Strings:** `mini.pond_drop`, `mini.pond_reel`, `mini.pond_journal`, `mini.pond_escape`

### 3.37 The Torn Map
```
|  oil: 5                                  |
|  [2][ ][ ][ ][ ]                         |
|  [ ][1][X][ ][ ]      5 x 5 pieces, 68   |
|  [ ][ ][ ][ ][3]                         |
```
**States:** hidden, footprint, oil can, treasure, out of oil (the rest is shown). **Motion:** piece flips 220 ms; the light circle shrinks. **Sounds:** sfx_caper_lift, sfx_caper_lode, sfx_ink_drop for oil. **Haptics:** light. **Strings:** `mini.map_oil`, `mini.map_treasure`, `mini.map_steps`

### 3.38 Button Box
```
|  Orders: [L4 +100] [L3 +45] [L5 +210]    |
|  [o][O][ ][o]                            |
|  [ ][o][ ][ ]     4 x 5 cells of 76      |
|                [ Play: +3 buttons ]      |
```
**States:** order ready (glows), full box, no plays (merging still works). **Motion:** merge squash 180 ms. **Sounds:** sfx_mini_merge, sfx_errand_tick for an order. **Haptics:** light, medium on an order. **Strings:** `mini.order_new`, `mini.order_done`

### 3.39 Marble Gutter
```
|              (marble)                    |
|                 /                        |
|               \   /        3 flips left  |
|             /   /   \                    |
|  [10][25][15][40][15][25]  row lights    |
```
**States:** aiming (a water trickle shows the likely path), dropping, full row. **Motion:** 240 ms per row. **Sounds:** sfx_mini_marble, sfx_mini_good. **Haptics:** light per paddle. **Strings:** `mini.gutter_flips`, `mini.gutter_drop`, `mini.gutter_row`

### 3.40 Bubble Wrap Break
```
|  12.0 s        Score 34                  |
|  (o)(*)(o)(^)(#)(o)    6 x 8 bubbles     |
```
**States:** playing, golden bubble, sheet cleared, time up. **Motion:** bubbles flatten 90 ms with neighbors 25 ms apart. **Sounds:** sfx_mini_bubble, sfx_mini_tick. **Haptics:** rigid light per bubble. **Strings:** `mini.bubble_go`

### 3.41 Soufflé Stack
```
|          [=====]  <- swinging            |
|         [======]                         |
|        [=======]     Score 24            |
|          plate                           |
```
**States:** swinging, trimmed, perfect, toppled, hat bonus. **Motion:** camera rises 200 ms per layer. **Sounds:** sfx_mini_stack, sfx_mini_good on perfect, sfx_mini_miss. **Haptics:** medium per layer. **Strings:** `mini.stack_drop`, `mini.stack_perfect`

### 3.42 Corner Stationery (shop), offers and TEST MODE purchase
**Purpose:** a tidy, honest shop.
```
| TEST MODE. No real money is charged.     |
|  (Offers)(Ink)(Foil)(Parcels)(Bundles)   |
|  [ Daily Sample: Free ]  [ Drip Tray ]   |
|  [ Ink Bottle  220 Ink        $4.99 ]    |
|  [ Hatbox  5 Stamps (i)   2,400 CU  ]    |
+---------- confirmation sheet ------------+
| TEST MODE purchase                       |
| You will receive Ink Bottle and nothing  |
| will be charged.   (Not now) (Get it)    |
```
**Components:** permanent TEST MODE banner, tabs, product cards 358 × 88, odds button on every parcel and every bundle with parcels, offer popup with contents, timer and a visible close button.
**States:** free item ready or taken, limit reached (`shop.sold_out`), offer active, empty offers tab (hidden). **Motion:** cards 40 ms apart; delivery animation after a purchase. **Sounds:** sfx_shop_open, sfx_shop_buy, sfx_ui_denied. **Haptics:** medium on delivery. **Strings:** `shop.*`, `parcel.odds_title`, `common.odds`

### 3.43 Library Card (season pass)
**Purpose:** 40 shelves with two rows of gifts.
```
|  Library Card    The Opening Chapter 18d |
|  Shelf 12   [======----] 1,260 points    |
|        12     13     14     15           |
| Free  [x]    [gift] [gift] [gift]        |
| Gold  [lock] [lock] [lock] [lock]        |
|          [ Get the Gold Card ]  (TEST)   |
```
**States:** free, Gold, unclaimed gifts (Claim all), finished with bonus, season ending. **Motion:** shelf lights up, books slide out. **Sounds:** sfx_pass_shelf. **Haptics:** success. **Strings:** `pass.*`

### 3.44 Daily screens: Fortune Folder, Desk Calendar, Errands, Ribbons
```
| Fortune Folder   | Desk Calendar         |
|    [coral|teal]  | [1x][2x][3x][4 TODAY] |
|    [gold|violet] | [5][6][7 parcel]      |
|  Pick a color    | Tear off the leaf     |
+------------------+-----------------------+
| Errands 3 of 5   | Ribbons 24 of 87      |
| [x] Roll 20      | [Heavy Roller II 64%] |
| [ ] Build 2 (Go) | [Cat Burgled I  PIN]  |
| week 17 of 25    |                       |
```
**Fortune Folder:** full-screen folder held by Blot; opens and closes in rhythm with the chosen color and number; the prize and a fortune line appear; info shows the odds and `fortune.fair_note`. States: ready, done for today.
**Desk Calendar:** the leaf is torn by dragging down. States: today, torn, future, big days.
**Errands:** 5 rows with progress and Go buttons, one reroll, all-done parcel, weekly meter. States: open, claimable, finished.
**Ribbons:** list by family with the next tier. States: progress, claimable, complete.
**Motion:** fold cycles 220 ms each. **Sounds:** sfx_fortune_fold, sfx_fortune_reveal, sfx_calendar_tear, sfx_errand_tick, sfx_ribbon_pin. **Haptics:** light per fold, success on a prize. **Strings:** `fortune.*`, `calendar.*`, `errand.*`, `ribbon.*`

### 3.45 Profile, Settings, Odds, Credits, Privacy
```
| Your card        | Settings              |
| [portrait+frame] | Music         [on ]   |
| Name: Robin (e)  | Sound         [on ]   |
| 1,120 stars      | Vibration     [on ]   |
| Portrait Frame   | Reduce motion [off]   |
| Press Doodles    | Comfort >             |
| Numbers          | Odds and chances >    |
|                  | Credits > Privacy >   |
```
**Profile:** the name is chosen from a list of suggestions or typed (12 characters, stays on the device). Cosmetics grids show owned and locked items with their source. States: default name, new cosmetic badge.
**Settings:** switches for music, sound, vibration, notifications by category, reduce motion, tap build, left-handed layout, high contrast symbols, faster drums; language (English only in 1.0, shown as a disabled list); TEST MODE purchases; replay the first lesson; erase progress (two steps, type the word). States: notifications blocked by the system (a link to the phone settings).
**Odds:** tables of the Press, every parcel, the Fortune Folder and minigame chances, generated from the content files, plus `odds.no_gambling`.
**Credits:** team line, tools line, licenses list generated from `THIRD_PARTY_LICENSES.md`.
**Motion:** standard sheets. **Sounds:** sfx_ui_toggle, sfx_ui_slider, sfx_ui_back, sfx_ui_confirm, sfx_ui_type. **Haptics:** selection; the vibration switch plays a sample. **Strings:** `profile.*`, `settings.*`, `odds.*`, `credits.*`, `privacy.*`, `haptic.test`

### 3.46 System popups
```
| notify pre-prompt | welcome back         |
| [Blot with note]  | [gift] 60 Ink ...    |
| (Not now)(Yes)    | (Claim)              |
+-------------------+----------------------+
| error             | storage full         |
| A page got stuck  | Please free space    |
| (Try again)       | (OK)                 |
```
- **Notification pre-prompt:** rules in GDD section 12. Strings `notify.*`
- **Welcome back:** after 3 or more days, before any offer. Strings `welcome.*`
- **Offline:** the game needs no connection. The note in About says `offline.body`. Strings `offline.*`
- **Errors:** scene crash (reload the scene, progress is safe), save damaged (the last good copy is used, `error.save_restored`), storage full, clock moved back. Strings `error.*`
- **Reward popup:** shared by all systems: up to 6 reward cards, then Collect. Strings `common.collect`, `common.rewards`

**Motion:** popups scale from 92% with a fold-out shadow, 240 ms. **Sounds:** sfx_ui_open_panel, sfx_save_restored, sfx_ui_toast, sfx_ui_badge. **Haptics:** light; warning on errors.

### 3.47 Tutorial layer
**Purpose:** teach with one bubble, one highlight, one action.
```
|  dimmed screen with a cut-out hole       |
|  [Tuck]  ( I am Tuck! This is the ... )  |
|                              (hand) tap  |
|                                    Skip  |
```
**Components:** speaker cut-out 120 high at the bottom left or right, speech bubble up to 300 wide and 90 characters, paper-cut hole over the target, pointing hand.
**Behavior:** driven by `content/tutorial.json`. Only the highlighted element and Skip accept touches. If the target is missing for 2 s, the step completes itself, so it can never lock the game.
**States:** speaking, waiting, skipped, resumed. **Motion:** bubble 200 ms; the hand taps every 1.2 s. **Sounds:** sfx_tutorial_bubble, sfx_tutorial_point, sfx_ui_type. **Haptics:** light. **Strings:** `tut.*`, `common.skip`, `common.tap_to_continue`

---

## 4. Navigation map

```
Cold start -> Splash -> Loading -> (Title) -> (Chapter scene) -> MAIN (Press)
                                                |  on return: Welcome back -> Margin News -> MAIN
MAIN
 |- page plate ------> Page info
 |- Build -----------> Build sheet --> Page complete --> (Outro -> Intro) --> next page
 |- Press -----------> Prank flow | Caper covers -> flaps | Topsy | Foldling
 |- Ink chip --------> Empty Bottle sheet --> any free source | Shop
 |- Pressure, Auto --> popovers
 |- Event rail ------> Event screen --> Minigame --> result
 |- Atlas -----------> Atlas Index --> Bookmarks | Gallery | scene replay
 |- Stamps ----------> Album --> Set --> Stamp | Parcel | Swaps | Scrap Bench | Shelf
 |- Noticeboard -----> Event screens | Library Card | Book Club
 |- Pen Pals --------> Pen Pals | Inbox
 |- Shop ------------> Product --> TEST MODE confirmation --> delivery
 |- companions ------> Companions
 |- portrait --------> Profile --> cosmetics | Ribbons
 |- menu ------------> Settings | Inbox | Errands | Ribbons | Desk Calendar | Book Club
```

**Rules:** at most two levels of sheets above the main screen. The Android back button closes the top layer; on the main screen it asks once before leaving. Every full screen has a close button at the top right (top left in the left-handed layout). Returning to the game after more than 1 hour always lands on the main screen.

**Popup queue on start, one after another:** save notice → welcome back → Margin News → finished events and season results → Fortune Folder (first visit of the day) → at most one offer. The player can press Skip after the first one to send all the rest to the Inbox or their badges.

---

## 5. Component library

| Component | Size | States | Notes |
|---|---|---|---|
| Button primary | height 56, radius 18, label 20 | normal, pressed (−3 pt, shadow gone), disabled, busy | Coral with ink text edge, 4 pt paper shadow |
| Button secondary | height 48, radius 16, label 17 | same | Teal outline on cream |
| Button small | height 44, radius 14, label 15 | same | Minimum touch size 44 × 44 |
| Icon button | 44 × 44 | normal, pressed, badge | |
| Press button | 168 × 76, radius 30 | ready, held, auto, free, empty | Only one on screen |
| Panel | radius 24, padding 16 | normal, scrolling | Cream card, one folded corner, torn top edge for sheets |
| Ribbon title | height 44 | accent by context | Fish-tail ends, centered label |
| Tab bar | height 44 | active, idle, locked, badge | Folder tabs |
| Badge | 20 round, 12 bold | number, dot | Coral; numbers up to 99 |
| Timer chip | height 24 | normal, under 1 h (amber), ended | Uses two units: 1d 4h, 3h 12m, 4m 10s |
| Progress bar | height 14, radius 7 | filling, full (gold) | Dashed fold marks at steps |
| Progress ring | 52, stroke 4 | same | Event rail |
| Roll-up counter | text | rolling, done | 400–900 ms by size, easeOutCubic, ends with a 110% bump |
| Reward card | 88 × 104 | hidden, shown, claimed | Icon 56, amount 17 bold |
| Stamp | 104 × 132 | owned, missing, gilded, new | Perforation shape by rarity |
| Toast | height 40, max 340 wide | info, success, warning | 2.2 s at the top, at most 2 stacked |
| Speech bubble | max 300 wide | left, right | Tail toward the speaker |
| Switch | 52 × 32 | on, off | Paper flap that folds over |
| Pull track | 300 × 56 | idle, pulling, gold, done, disabled | Tab 64 wide |
| Slider dial | 132 × 44 | steps | Pressure |

---

## 6. Motion system

| Token | Duration | Easing | Use |
|---|---|---|---|
| tap | 90 ms | easeOutQuad | Button press |
| quick | 180 ms | easeOutCubic | Popovers, chips |
| sheet | 260 ms | easeOutCubic in, easeInCubic out (200 ms) | Sheets |
| popup | 240 ms | easeOutBack (1.4) | Popups |
| pop | 360 ms | easeOutBack (2.2) | Pop-ups rising, reward cards |
| page | 420 ms | easeInOutCubic | Full screens |
| curl | 700 ms | follows the finger, then easeOutCubic | Page turn |
| fly | 500–700 ms | easeInQuad along an arc | Foil, stars and tokens to their counters |
| stagger | 40 ms | – | Lists |

**Paper rules.** Things appear by unfolding, rising or sliding from behind a layer. Nothing fades in alone. A pop-up overshoots once and never wobbles more than twice. Shadows shorten as paper rises.

**Reduce Motion:** no screen shake, no rotation, no parallax; unfolding becomes a 150 ms fade with a 4 pt rise; particles drop to 20%.

---

## 7. Juice catalog

**Win tiers.** Based on the total Foil of one press in CU before Pressure, so that they feel the same on every page.

| Tier | Foil | Text | Presentation |
|---|---|---|---|
| Small | under 30 CU | none | 6 Foil pieces, counter bump, sfx_win_small |
| Medium | 30–89 CU | `press.win_nice` | 18 pieces, text pops 60 pt, sfx_win_medium |
| Big | 90–199 CU | `press.win_great` | 40 pieces as a fountain, dimmed edges, text 80 pt, shake 1, sfx_win_big |
| Huge | 200–499 CU | `press.win_huge` | 70 pieces, confetti, Tuck cheers from the side, shake 2, sfx_win_big |
| Epic | 500 CU or more | `press.win_epic` | Full-screen rays, 120 pieces, rolling total up to 2.4 s, tap to finish, shake 2, sfx_win_epic |

**Screen shake:** level 1 = 3 pt for 160 ms; level 2 = 6 pt for 260 ms; level 3 = 10 pt for 360 ms (only Grand Pop and Topsy landing). Never during text reading.

**Particles**

| Burst | Count | Shape | Life |
|---|---|---|---|
| Foil pieces | by tier | Dot, leaf or sun scraps, spinning | 0.9 s |
| Confetti | 60 | Squares and strips in page colors | 1.8 s |
| Paper dust | 10 | Tiny triangles at the ground line | 0.5 s |
| Ink splash | 12 | Violet drops | 0.6 s |
| Gold sparks | 24 | Four-point stars | 0.7 s |
| Hearts | 8 | For companions and Crumple | 1 s |

At most 220 particles at once; 90 on low-end devices.

**Small delights.** Tapping a standing pop-up makes it nod. Tapping Tuck on the title gives 5 different waves. The bottle's liquid follows the tilt of the phone. The press hiccups one in 40 presses. At night (21:00–06:00 local) windows glow on the current page.

---

## 8. Haptics map

| Event | iOS | Android fallback |
|---|---|---|
| Button, flap, stone, bubble | impact light | 10 ms |
| Drum stop 3, pull released, prank bonk, stack layer | impact medium | 18 ms |
| Grand Pop, Topsy landing, cat wakes | impact heavy | 30 ms |
| Paperweight block | impact rigid | 14 ms |
| Dial step, list step, pull progress | selection | 5 ms |
| Triple, crisp pull, milestone, set complete | notification success | 15, 40, 25 ms |
| Creak, storage problem | notification warning | 25, 60, 25 ms |

At most 12 haptic events per second. The switch in Settings turns all of them off.

---

## 9. Accessibility

- Touch targets at least 44 × 44 pt. Body text at least 15 pt, captions 14 pt.
- Text follows the system size up to 130%; panels scroll instead of clipping.
- Contrast: 4.5 : 1 for text, 3 : 1 for icons and large text.
- The nine symbols differ in outline, not only in color: circle, leaf, star with rays, triangle, rectangle with a lifted corner, half-dome, drop, square with a diagonal, crumpled ball. High contrast mode adds a thick ink outline and removes the pattern.
- Rarity uses stars and edge shapes. The gold zone has a notch and a pulse.
- Minigame bubbles carry shapes. No game needs hearing.
- No flashing above 3 times per second.
- Reduce Motion follows the system setting on first launch.
- Screen reader labels exist for the main screen, sheets and popups (`access.*`). Pranks, Capers and minigames announce their results. Pull-tabs have the tap alternative.
- All time limits are at least 6 s and end in a helpful default, apart from minigames, which are optional.
