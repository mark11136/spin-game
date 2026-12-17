# Pop Atlas — Economy

Companion to `docs/01_GDD.md`. Data: `content/economy.json`, `slot.json`, `progression.json`, `chests.json`, `shop.json`. All tables below were computed from those files. Reference simulation: `node tools/simulate-reference.mjs`.

**One-line promise:** the player always moves forward, and the numbers never lie about how fast.

## 1. Currencies, sources and sinks

```
                      +------------------ INK (energy) ------------------+
 regen 180/day -----> |                                                  |
 Ink triples -------> |   1 Ink x Pressure = one press                   |
 Frog Foldling -----> |                                                  |
 pages, events -----> +-----------------------+--------------------------+
 Errands, gifts                               |
 Fortune, Calendar                            v
                                     THE RUMBLEPRESS
        +-------------------+-----------------+---------------+----------------+
        v                   v                 v               v                v
   FOIL (soft)          PAPERWEIGHT        PRANK /          FOLDS          EVENT TOKENS
   + Pranks, Capers     blocks 1 Prank     FLAP CAPER       8 = Foldling   milestones pay
   + Bookmarks          extra -> Ink       pay Foil         Foil, Ink,     Ink, Foil, parcels
   + minigames                                              parcel, Topsy
        |
        +--> pop-up levels (main sink) --> STARS, page reward, next page
        +--> smoothing flopped pop-ups (15% of last level)
        +--> parcels from the shelf (daily limits) --> STAMPS --> set and album rewards
        +--> rivals' Capers (at most 60 CU per absence)      \--> duplicates --> SCRAPS
                                                                    SCRAPS --> missing Stamps,
                                                                               parcels, Ink
```

Stars are a score and are never spent. No currency can be traded, cashed out or given real value.

## 2. Coin Units and page prices

`coinUnit(i) = round3(100 × 1.035^(i − 1))`, rounded to 3 significant digits. The finished table for all 300 pages is in `economy.json` (`coinUnit.table`); the runtime uses the table, not the formula, so rounding can never differ.

`costCu(theme, slot, level) = max(1, round(totalCu × slotShare × levelShare))` and `price in Foil = costCu × coinUnit(theme)`.

Slot shares: slot 1 15%, slot 2 17%, slot 3 26%, slot 4 20%, slot 5 22%. Level shares: Crease 10%, Cut 18%, Pop 28%, Gild 44%.

`totalCu` is linear between these anchors, rounded to the nearest 20 CU: page 1: 420; page 2: 720; page 3: 1,100; page 5: 2,100; page 10: 4,800; page 25: 11,000; page 50: 19,000; page 100: 30,000; page 200: 44,000; page 300: 56,000. Every 12th page (chapter finale) is multiplied by 1.2.

### Pages 1–30

| Page | coinUnit | Total CU | Total Foil | Center pop-up: Crease / Cut / Pop / Gild (CU) | Cheapest level (CU) |
|---|---|---|---|---|---|
| 1 | 100 | 420 | 42,000 | 11 / 20 / 31 / 48 | 6 |
| 2 | 103 | 720 | 74,160 | 19 / 34 / 52 / 82 | 11 |
| 3 | 107 | 1,100 | 117,700 | 29 / 51 / 80 / 126 | 17 |
| 4 | 111 | 1,600 | 177,600 | 42 / 75 / 116 / 183 | 24 |
| 5 | 115 | 2,100 | 241,500 | 55 / 98 / 153 / 240 | 32 |
| 6 | 119 | 2,640 | 314,160 | 69 / 124 / 192 / 302 | 40 |
| 7 | 123 | 3,180 | 391,140 | 83 / 149 / 232 / 364 | 48 |
| 8 | 127 | 3,720 | 472,440 | 97 / 174 / 271 / 426 | 56 |
| 9 | 132 | 4,260 | 562,320 | 111 / 199 / 310 / 487 | 64 |
| 10 | 136 | 4,800 | 652,800 | 125 / 225 / 349 / 549 | 72 |
| 11 | 141 | 5,220 | 736,020 | 136 / 244 / 380 / 597 | 78 |
| 12 | 146 | 6,740 | 984,040 | 175 / 315 / 491 / 771 | 101 |
| 13 | 151 | 6,040 | 912,040 | 157 / 283 / 440 / 691 | 91 |
| 14 | 156 | 6,460 | 1,007,760 | 168 / 302 / 470 / 739 | 97 |
| 15 | 162 | 6,860 | 1,111,320 | 178 / 321 / 499 / 785 | 103 |
| 16 | 168 | 7,280 | 1,223,040 | 189 / 341 / 530 / 833 | 109 |
| 17 | 173 | 7,700 | 1,332,100 | 200 / 360 / 561 / 881 | 116 |
| 18 | 179 | 8,100 | 1,449,900 | 211 / 379 / 590 / 927 | 122 |
| 19 | 186 | 8,520 | 1,584,720 | 222 / 399 / 620 / 975 | 128 |
| 20 | 192 | 8,940 | 1,716,480 | 232 / 418 / 651 / 1,023 | 134 |
| 21 | 199 | 9,340 | 1,858,660 | 243 / 437 / 680 / 1,068 | 140 |
| 22 | 206 | 9,760 | 2,010,560 | 254 / 457 / 711 / 1,117 | 146 |
| 23 | 213 | 10,180 | 2,168,340 | 265 / 476 / 741 / 1,165 | 153 |
| 24 | 221 | 12,700 | 2,806,700 | 330 / 594 / 925 / 1,453 | 191 |
| 25 | 228 | 11,000 | 2,508,000 | 286 / 515 / 801 / 1,258 | 165 |
| 26 | 236 | 11,320 | 2,671,520 | 294 / 530 / 824 / 1,295 | 170 |
| 27 | 245 | 11,640 | 2,851,800 | 303 / 545 / 847 / 1,332 | 175 |
| 28 | 253 | 11,960 | 3,025,880 | 311 / 560 / 871 / 1,368 | 179 |
| 29 | 262 | 12,280 | 3,217,360 | 319 / 575 / 894 / 1,405 | 184 |
| 30 | 271 | 12,600 | 3,414,600 | 328 / 590 / 917 / 1,441 | 189 |

### Later checkpoints

| Page | coinUnit | Total CU | Total Foil |
|---|---|---|---|
| 40 | 383 | 15,800 | 6,051,400 |
| 50 | 540 | 19,000 | 10,260,000 |
| 75 | 1,280 | 24,500 | 31,360,000 |
| 100 | 3,010 | 30,000 | 90,300,000 |
| 150 | 16,800 | 37,000 | 621,600,000 |
| 200 | 94,000 | 44,000 | 4,136,000,000 |
| 250 | 525,000 | 50,000 | 26,250,000,000 |
| 300 | 2,930,000 | 67,200 | 196,896,000,000 |

### Override list (chapter finales)

page 12: 6,740 CU; page 24: 12,700 CU; page 36: 17,420 CU; page 48: 22,040 CU; page 60: 25,440 CU; page 72: 28,600 CU; page 84: 31,780 CU; page 96: 34,940 CU; page 108: 37,340 CU; page 120: 39,360 CU; page 132: 41,380 CU; page 144: 43,400 CU; page 156: 45,400 CU; page 168: 47,420 CU; page 180: 49,440 CU; page 192: 51,460 CU; page 204: 53,380 CU; page 216: 55,100 CU; page 228: 56,840 CU; page 240: 58,560 CU; page 252: 60,280 CU; page 264: 62,020 CU; page 276: 63,740 CU; page 288: 65,480 CU; page 300: 67,200 CU.

**Stars per level:** Crease 1, Cut 1, Pop 1, Gild 2. 25 per page, 7,500 in total.

**Number format:** below 1,000,000 show all digits with separators; above that K is skipped and M, B, T are used with 3 significant digits. The largest price in the game is page 300, slot 3, Gild: 22,525,840,000 Foil, far below the safe integer limit.

## 3. The outcome table

Total weight 998. Values at Pressure ×1. Prank and Caper values use the averages from section 4: a Prank is worth 34.5 CU (78% flops) and a Plump Caper 80.7 CU.

| Outcome | Drums | Weight | Chance | Pays | EV CU | EV Ink |
|---|---|---|---|---|---|---|
| out_dot3 | Foil Dot · Foil Dot · Foil Dot | 88 | 8.82% | 14 CU | 1.234 | 0.000 |
| out_leaf3 | Foil Leaf · Foil Leaf · Foil Leaf | 54 | 5.41% | 30 CU | 1.623 | 0.000 |
| out_sun3 | Foil Sun · Foil Sun · Foil Sun | 16 | 1.60% | 90 CU | 1.443 | 0.000 |
| out_plane3 | Prank Plane · Prank Plane · Prank Plane | 62 | 6.21% | – (Prank) | 2.143 | 0.000 |
| out_flap3 | Secret Flap · Secret Flap · Secret Flap | 42 | 4.21% | – (Flap Caper) | 3.396 | 0.000 |
| out_weight3 | Paperweight · Paperweight · Paperweight | 46 | 4.61% | 1 Paperweight | 0.000 | 0.000 |
| out_ink3 | Ink Drop · Ink Drop · Ink Drop | 20 | 2.00% | 10 Ink | 0.000 | 0.200 |
| out_crease3 | Origami Square · Origami Square · Origami Square | 18 | 1.80% | 5 Folds | 0.000 | 0.000 |
| out_crumple3 | Crumple · Crumple · Crumple | 5 | 0.50% | – (Topsy Page) | 0.000 | 0.000 |
| out_mix_ddl | Foil Dot · Foil Dot · Foil Leaf | 52 | 5.21% | 8 CU | 0.417 | 0.000 |
| out_mix_ddu | Foil Dot · Foil Dot · Foil Sun | 30 | 3.01% | 13 CU | 0.391 | 0.000 |
| out_mix_dll | Foil Dot · Foil Leaf · Foil Leaf | 44 | 4.41% | 10 CU | 0.441 | 0.000 |
| out_mix_dlu | Foil Dot · Foil Leaf · Foil Sun | 34 | 3.41% | 15 CU | 0.511 | 0.000 |
| out_mix_llu | Foil Leaf · Foil Leaf · Foil Sun | 24 | 2.40% | 17 CU | 0.409 | 0.000 |
| out_mix_duu | Foil Dot · Foil Sun · Foil Sun | 12 | 1.20% | 20 CU | 0.240 | 0.000 |
| out_mix_luu | Foil Leaf · Foil Sun · Foil Sun | 10 | 1.00% | 22 CU | 0.220 | 0.000 |
| out_mix_ddp | Foil Dot · Foil Dot · Prank Plane | 36 | 3.61% | 4 CU | 0.144 | 0.000 |
| out_mix_dlp | Foil Dot · Foil Leaf · Prank Plane | 26 | 2.61% | 6 CU | 0.156 | 0.000 |
| out_mix_llp | Foil Leaf · Foil Leaf · Prank Plane | 16 | 1.60% | 8 CU | 0.128 | 0.000 |
| out_mix_dup | Foil Dot · Foil Sun · Prank Plane | 12 | 1.20% | 11 CU | 0.132 | 0.000 |
| out_mix_ddf | Foil Dot · Foil Dot · Secret Flap | 32 | 3.21% | 4 CU | 0.128 | 0.000 |
| out_mix_dlf | Foil Dot · Foil Leaf · Secret Flap | 24 | 2.40% | 6 CU | 0.144 | 0.000 |
| out_mix_llf | Foil Leaf · Foil Leaf · Secret Flap | 14 | 1.40% | 8 CU | 0.112 | 0.000 |
| out_mix_luf | Foil Leaf · Foil Sun · Secret Flap | 8 | 0.80% | 13 CU | 0.104 | 0.000 |
| out_mix_ddw | Foil Dot · Foil Dot · Paperweight | 26 | 2.61% | 4 CU | 0.104 | 0.000 |
| out_mix_dlw | Foil Dot · Foil Leaf · Paperweight | 18 | 1.80% | 6 CU | 0.108 | 0.000 |
| out_mix_luw | Foil Leaf · Foil Sun · Paperweight | 8 | 0.80% | 13 CU | 0.104 | 0.000 |
| out_mix_ddi | Foil Dot · Foil Dot · Ink Drop | 24 | 2.40% | 4 CU | 0.096 | 0.000 |
| out_mix_dli | Foil Dot · Foil Leaf · Ink Drop | 16 | 1.60% | 6 CU | 0.096 | 0.000 |
| out_mix_uui | Foil Sun · Foil Sun · Ink Drop | 5 | 0.50% | 18 CU | 0.090 | 0.000 |
| out_mix_ddc | Foil Dot · Foil Dot · Origami Square | 44 | 4.41% | 4 CU + 1 Fold | 0.176 | 0.000 |
| out_mix_dlc | Foil Dot · Foil Leaf · Origami Square | 32 | 3.21% | 6 CU + 1 Fold | 0.192 | 0.000 |
| out_mix_luc | Foil Leaf · Foil Sun · Origami Square | 12 | 1.20% | 13 CU + 1 Fold | 0.156 | 0.000 |
| out_mix_lcc | Foil Leaf · Origami Square · Origami Square | 16 | 1.60% | 4 CU + 2 Folds | 0.064 | 0.000 |
| out_mix_ucc | Foil Sun · Origami Square · Origami Square | 6 | 0.60% | 9 CU + 2 Folds | 0.054 | 0.000 |
| out_mix_pfc | Prank Plane · Secret Flap · Origami Square | 12 | 1.20% | 3 CU + 1 Fold | 0.036 | 0.000 |
| out_mix_wic | Paperweight · Ink Drop · Origami Square | 10 | 1.00% | 3 CU + 1 Fold | 0.030 | 0.000 |
| out_mix_dxl | Foil Dot · Crumple · Foil Leaf | 14 | 1.40% | 6 CU | 0.084 | 0.000 |
| out_mix_uxc | Foil Sun · Crumple · Origami Square | 6 | 0.60% | 9 CU + 1 Fold | 0.054 | 0.000 |
| out_mix_ppf | Prank Plane · Prank Plane · Secret Flap | 10 | 1.00% | 3 CU | 0.030 | 0.000 |
| out_mix_pwf | Prank Plane · Paperweight · Secret Flap | 8 | 0.80% | 3 CU | 0.024 | 0.000 |
| out_mix_iiw | Ink Drop · Ink Drop · Paperweight | 6 | 0.60% | 3 CU | 0.018 | 0.000 |

**Sums at ×1, per press**

| Part | Math | Value |
|---|---|---|
| Foil printed directly | Σ chance × CU | 9.50 CU |
| Pranks | 6.2% × 34.5 | 2.14 CU |
| Capers | 4.2% × 80.7 | 3.39 CU |
| Folds | 0.251 Folds ÷ 8 × 75 CU (Crane) | 2.35 CU |
| Topsy Pages | 0.50% × 6 free presses × 2 × 15.04 CU | 0.90 CU |
| **Total Foil** | | **18.29 CU** |
| Ink back | 2.0% × 10 | 0.200 Ink |

If the player folds Frogs instead of Cranes, the 2.35 CU become 0.094 Ink. Because 0.20 Ink of every Ink comes back, 1 Ink is worth 1 ÷ (1 − 0.20) = 1.25 presses in the long run, or about 23 CU.

**Expected actions per 100 presses:** 6.2 Pranks, 4.2 Capers, 4.6 Paperweights, 2.0 Ink refills, 25 Folds (3.1 Foldlings), 0.5 Topsy Pages, 35 triples of any kind.

### The same table at Pressure ×100

A press costs 100 Ink and every Foil and Ink value is × 100. Paperweights and Folds are not multiplied.

| | Pressure ×1 | Pressure ×100 |
|---|---|---|
| Ink per press | 1 | 100 |
| Foil per press (press, Pranks, Capers) | 15.04 CU | 1,504 CU |
| **Foil per Ink** | **15.04 CU** | **15.04 CU** |
| **Ink back per Ink** | **0.200** | **0.200** |
| Folds per Ink | 0.251 | 0.0025, each worth 100 × more in scaling patterns |
| Paperweights per Ink | 0.046 | 0.00046 |

What changes is the spread. Foil after spending 1,000 Ink:

| Pressure | 5% of runs below | 25% | Median | 75% | 5% of runs above |
|---|---|---|---|---|---|
| ×1 (1,000 presses) | 13,770 | 14,660 | 15,280 | 15,740 | 16,270 |
| ×10 (100 presses) | 11,820 | 13,790 | 15,070 | 16,510 | 18,850 |
| ×100 (10 presses) | 7,000 | 10,400 | 14,300 | 18,870 | 26,920 |

High Pressure saves time and raises the drama. It never improves the odds, and the info panel of the dial says exactly that.

## 4. Pranks, Capers, Paperweights, revenge, smoothing

**Prank payout** = base × revenge × (1 + Snip bonus) × Topsy × event × Pressure. Base: flop 40, blocked 15, already flopped 25. Revenge 1.5.
*Example:* revenge flop at ×5 with Snip level 8 (+35%): 40 × 1.5 × 1.35 × 5 = 405 CU. On page 20 that is 405 × 192 = 77,760 Foil.

**Caper payout** = (sum of lifted flaps, halved if the cat wakes, +10 if it does not) × the same multipliers.
*Example:* Plump Page at ×3: Small 8, Big 18, Mother Lode 50, then Tiptoe Out: (76 + 10) × 3 = 258 CU.
*Example with noise:* Bulging Page at ×1: Big 25, creak, Big 25, creak: (50) ÷ 2 = 25 CU.

Measured over 40,000 simulated Capers:

| Cover | Careful player: loot / wakes cat / finds Mother Lode | Casual player |
|---|---|---|
| Thin | 68 CU / 0% / 100% | 67 CU / 0% / 99% |
| Plump | 81 CU / 5% / 95% | 78 CU / 10% / 89% |
| Bulging | 98 CU / 12% / 88% | 91 CU / 20% / 80% |

**Paperweights:** cap 3 from page 1, 4 from page 20, 5 from page 60. Above the cap: 1 Ink × Pressure.

**Smoothing** = 15% of the price of the last level built on that pop-up. Free through page 3.
*Example:* page 25, center pop-up at Pop: 801 × 0.15 = 120 CU.

**Loss to a rival's Caper** = min(4% of unspent Foil, 60 CU), and nothing if savings are below 150 CU.
*Example:* 2,400 CU saved → 4% = 96 → capped at 60 CU.

**Rebates:** crisp pull 5% + 1% per pull in the streak, at most 10%; Marble adds 3% to 12%. Both are paid back after the purchase: buying a 1,000 CU level with a full streak and Marble at level 15 returns 100 + 120 = 220 CU.

## 5. Pacing

Three personas, all defined in `economy.json` `simulation.personas`: **Casual** (3 sessions a day), **Engaged** (8 sessions), **Payer** (Engaged plus one Weekend Satchel per week, simulated).

The bands were set around the tuned result, so they guard against accidental changes. They are design targets, not market data; only real players can confirm them.

| Target | Casual band | Casual result | Engaged band | Engaged result | Payer band | Payer result |
|---|---|---|---|---|---|---|
| Page 1, active minutes without reading | 1.2 – 4 | 1.9 | same | 1.9 | same | 1.9 |
| Page 5 finished, day | 0 – 1 | 0.1 | 0 – 1 | 0.1 | 0 – 1 | 0.1 |
| Page 10 finished, day | 0.5 – 2.5 | 1.4 | 0.5 – 2 | 1.2 | 0.5 – 2 | 1.2 |
| Page 25 finished, day | 7 – 14 | 10.6 | 5 – 11 | 8.1 | 4 – 9 | 6.4 |
| Page 50 finished, day | 28 – 48 | 38 | 22 – 40 | 31 | 18 – 33 | 25 |
| Page 100 finished, day | 100 – 170 | 132 | 80 – 140 | 105 | 60 – 110 | 85 |
| Page 300 finished, day | 620 – 1000 | 775 | 500 – 820 | 623 | 390 – 650 | 502 |
| Empty-bottle moments per day | 2 – 3 | 3 | 5 – 8 | 8 | 5 – 8 | 8 |
| Parcels per day | 3.5 – 6 | 4.7 | 5 – 8.5 | 6.6 | 6 – 9.5 | 7.3 |
| Stamps owned at season end (of 108) | 92 – 106 | 104.6 | 98 – 108 | 106.7 | 101 – 108 | 107.1 |
| Track steps claimed | 0.6 – 0.85 | 0.77 | 0.72 – 0.92 | 0.81 | 0.82 – 1 | 0.92 |

**Other measured values**

| | Casual | Engaged | Payer |
|---|---|---|---|
| Ink used per day | 570 | 699 | 837 |
| Presses per day | 339 | 470 | 487 |
| Album completed within its season | 1% | 29% | 42% |
| Token track: full ladder | 8% | 15% | 59% |
| Minigame: steps claimed / full ladder | 51% / 0% | 90% / 30% | 100% / 100% |
| Tournament: steps claimed | 75% | 91% | 94% |

**Where Ink comes from, per day**

| Source | Casual | Engaged | Payer |
|---|---|---|---|
| press | 142.6 | 169.6 | 206.6 |
| regen | 180 | 181 | 181.1 |
| events | 71.1 | 95.6 | 109.5 |
| shop | 0 | 0 | 71.8 |
| errands | 20 | 58 | 58.3 |
| daily | 49.3 | 48.7 | 48.7 |
| foldlings | 31 | 35.8 | 42.9 |
| pages | 20.6 | 25.3 | 31.4 |
| stamps | 17 | 29.7 | 31.2 |
| gifts | 22.5 | 22.5 | 22.4 |
| pass | 6.1 | 9.8 | 9.7 |
| topsy | 5.5 | 5.4 | 6.1 |
| clubs | 2.1 | 5.7 | 5.7 |
| login | 3.8 | 3.8 | 3.8 |
| ribbons | 3 | 3 | 3 |

**What this means.** A Casual player needs about 2.1 years for all 300 pages, an Engaged player about 1.7. Paying one mid-size offer a week shortens the road by roughly 19%. No page, Stamp or system is reachable only by paying.

## 6. Simulation specification for Codex

Port `tools/simulate-reference.mjs` to TypeScript so that it runs the **real** `LocalGameServer` rules instead of its own copy, and keep the JavaScript file as a cross-check.

- **Inputs:** all files in `content/`, a persona, a seed, a maximum number of days (1,600).
- **Clock:** virtual time starting at the calendar epoch, a Monday 08:00 UTC. Sessions happen at the persona's UTC hours. No real waiting.
- **Session script:** apply regeneration → show the while-away plan → claim daily items (first session of the day) → feed companions → build → play minigames if live → press until the bottle is empty, building whenever something is affordable → finish Errands (last session of the day) → use the Scrap Bench.
- **Pressure choice:** the highest unlocked setting whose Ink requirement is met and that still allows at least 22 presses.
- **Building choice:** cheapest affordable level first; flopped pop-ups are smoothed first.
- **Caper choice:** Plump cover; follow arrows with the persona's `caperSkill`; leave when the Mother Lode is found and one creak was already heard.
- **Foldlings:** alternate Crane and Frog.
- **Scrap Bench:** save until the second half of the season, then Gilded, 5-star, 4-star, and common Stamps last.
- **Outputs:** day, active minutes and press count for every page; Ink and Foil by source; events by archetype; album results; companion XP.
- **How targets are measured:** mean over at least 5 seeds. A page's day is the moment its last level is built. An empty-bottle moment is a session that ends with less than 1 Ink. Steps claimed is claimed steps ÷ all steps, averaged over every event instance the player could join.
- **Pass or fail:** every value inside its band in `simulation.bands`. The command exits with an error if one fails (`--check`).
- **Simplifications of the reference tool:** swaps and club points are averages; Butterfly, Tortoise, Boat and Dragon Foldlings, club leaderboards and tournament rank rewards are left out, so real income is a few percent higher.
- **Extra tests:** the same seed gives the same result; expected Foil and Ink per Ink spent differ by less than 1% between Pressure settings over 5 million presses; no balance is ever negative; a player who never claims anything optional still finishes page 25 within 60 days.

## 7. Shop catalog (sandbox)

TEST MODE only. The label "TEST MODE. No real money is charged." is on the shop header, the confirmation sheet and the receipt. USD values are reference tiers for a later store setup.

| Product | Reference price | Contents | From page | Limit | Where |
|---|---|---|---|---|---|
| Ink Vial | $1.99 | 80 Ink | 4 | none | shop |
| Ink Bottle | $4.99 | 220 Ink | 4 | none | shop, empty bottle |
| Ink Jug | $9.99 | 480 Ink | 4 | none | shop |
| Ink Barrel | $19.99 | 1050 Ink | 4 | none | shop |
| Ink Cistern | $49.99 | 2900 Ink | 4 | none | shop |
| Ink Lake | $99.99 | 6500 Ink | 4 | none | shop |
| Foil Pouch | $1.99 | 2,000 CU | 4 | none | shop |
| Foil Roll | $4.99 | 5,500 CU | 4 | none | shop |
| Foil Box | $9.99 | 12,000 CU | 4 | none | shop |
| Foil Cabinet | $19.99 | 26,000 CU | 4 | none | shop |
| Foil Attic | $49.99 | 72,000 CU | 4 | none | shop |
| Foil Moon | $99.99 | 160,000 CU | 4 | none | shop |
| Apprentice Kit | $2.99 | 150 Ink, 2,500 CU, Hatbox, 2 × tart | 4 | 1 per account | shop, offer |
| Collector’s Satchel | $9.99 | Steamer Trunk, Hatbox, Hatbox, 150 Ink | 8 | 2 per week | shop |
| Friends of the Press | $4.99 | 3 × feast, 150 companion XP, 80 Ink | 6 | 2 per week | shop |
| Builder’s Toolbox | $4.99 | 4,500 CU, 3 Paperweights, 60 Ink | 6 | 2 per week | shop |
| Weekend Satchel | $9.99 | 500 Ink, 6,000 CU, Steamer Trunk | 8 | 1 per week | offer, shop |
| Emergency Ink | $0.99 | 60 Ink | 5 | 1 per day | empty bottle |
| Finishing Touch | $1.99 | 3,000 CU, 30 Ink | 6 | 2 per week | offer |
| Welcome Back Parcel | $2.99 | 200 Ink, 3,000 CU, Hatbox | 6 | 1 per month | offer |
| Event Pocket | $4.99 | 260 Ink, 2 × tart | 8 | 2 per week | event, offer |
| Chapter Celebration | $6.99 | 350 Ink, 4,000 CU, Hatbox, 1 × feast | 13 | 2 per month | offer |
| Gold Library Card | $6.99 | Opens the gold gift on all 40 shelves of this season. | 12 | 1 per season | pass, shop |
| Gold Card and 8 Shelves | $12.99 | The Gold Library Card plus 800 Reading Points. | 12 | 1 per season | pass |
| Drip Tray | $3.99 | Opens the tray and pours its Ink into your bottle. | 7 | none | shop, tray |

**Daily Sample:** one free item per day in a 7-day cycle: 5 Ink, 80 CU, 1 × biscuit, 8 Ink, 120 CU, 1 Paperweight, Plain Envelope.

**Drip Tray:** every 10 Ink used drips 1 Ink into a tray (up to 250). It can be opened from 100 Ink. The exact amount is always visible.

**Triggered offers**

| Offer | Appears when | Stays | Waits before returning |
|---|---|---|---|
| Apprentice Kit | page 5 is reached for the first time | 48 h | shown up to 3 times, then only in the shop |
| Emergency Ink | from page 5 on, Ink reaches 0 for the second time in one day and all free options have been shown first | 1 h | 1 days |
| Finishing Touch | exactly one pop-up level is missing on the page and Foil covers less than 50% of it | 2 h | 3 days |
| Weekend Satchel | first session after Friday 08:00 UTC from page 8 on | 72 h | 7 days |
| Welcome Back Parcel | first session after 7 or more days away, shown after the free welcome-back gift | 24 h | 30 days |
| Event Pocket | less than 12 hours remain in a track or tournament and the next major milestone needs less than 35% more tokens | 6 h | 3 days |
| Chapter Celebration | a chapter finale is completed | 24 h | 7 days |

**Fairness principles**
1. At most one offer popup per session, never in the first 60 seconds, never during a Prank, Caper, Topsy Page or minigame, never on pages 1 to 4.
2. Free help always comes before paid help on the empty-bottle sheet.
3. The close button is visible from the first frame and at least 44 pt.
4. No false scarcity: no invented stock, no countdown that restarts, no guilt on the decline button.
5. Parcels show their odds before purchase. Paid bundles state exactly what is fixed and what is random.
6. Nothing is sold that cannot be earned, except portrait frames and Press skins of the Gold Library Card.
7. Spending never changes odds, rivals or difficulty.
