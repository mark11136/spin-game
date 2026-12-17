# Pop Atlas — Data Contract

Extends Charter §6. Never rename fields or IDs. New fields may be added with a line in `docs/DECISIONS.md`. Check everything with `node tools/validate-content.mjs`.

## 1. Conventions

- IDs: lowercase snake_case, stable forever, prefixed by type: `t001_` theme, `t001_b1` building, `w01_` world, `evt_`, `mg_`, `tok_`, `card_`, `set_`, `album_`, `chest_`, `comp_`, `food_`, `fold_`, `errand_`, `ribbon_`, `ntf_`, `tut_`, `trg_`, `season_`, `pass_s`, `frame_`, `doodle_`, `press_skin_`, `portrait_`, `sfx_`, `music_`. Shop products use their kind as prefix: `ink_`, `foil_`, `bundle_`, `offer_`, `pass_`, `drip_tray`.
- Colors `"#RRGGBB"`. Durations in seconds unless the field name says otherwise (`Ms`, `Hours`, `Days`). Times of day are UTC unless the name contains `Local`.
- Coin amounts are in CU. Runtime value = `round(cu × coinUnit(themeIndex) × pressure)` where Pressure applies. Use the theme index at the moment the reward is **granted**, not when it was earned.
- Lists named `byTheme`, `capByTheme`, `countByTheme`, `maxPranks` hold `{ fromTheme, … }` rows sorted upward; the last row with `fromTheme <= themeIndex` wins.
- Every file has `version: 1`.
- Player-facing names and descriptions inside content files are English source text. For later localization, the key is the ID plus the field name.

## 2. Reward

```ts
type Reward =
  | { type: "coins"; cu: number }
  | { type: "energy"; amount: number }
  | { type: "shield"; amount: number }                       // above the cap: economy.shield.overflowReward
  | { type: "chest"; chestId: string }                       // before page 4: kept in the inbox until Stamps unlock
  | { type: "card"; cardId?: string; minRarity?: number }
  | { type: "companion_food"; foodId: string; amount: number }
  | { type: "companion_xp"; companionId?: string; amount: number } // no id: the unlocked companion with the lowest level
  | { type: "event_token"; eventTypeId: string; amount: number }
  | { type: "boost"; boostId: string; durationSec: number }  // boostId is the id of a boost event type
  | { type: "cosmetic"; cosmeticId: string }                 // aliases in cosmetics.json
  // added by the Game Bible:
  | { type: "fold"; amount: number }                         // Folds for the current Foldling
  | { type: "scraps"; amount: number }
  | { type: "card_pick"; maxRarity: number; gildedAllowed: boolean }; // player chooses a missing Stamp
```

Rewards given before their system is unlocked are stored and delivered at the unlock. Cosmetics already owned turn into 200 CU.

**Order rule.** Mark the source as claimed first, save, then grant the rewards. A reward can trigger events that check the same source again; the reference simulation ran into an endless loop until this order was respected.

## 3. Files

### 3.1 `vocab.json`
```ts
interface Vocab {
  version: 1;
  biome: Record<string, string>;        // term -> definition (26)
  era: Record<string, string>;          // 10
  mood: Record<string, string>;         // 20
  silhouette: Record<string, string>;   // 32
  material: Record<string, string>;     // 40
  musicMood: Record<string, string>;    // 18
  ambience: Record<string, string>;     // 21
  motif: string[];                      // 132, drawings in procedural_art.json
  metric: Record<string, string>;       // counters used by events, errands, ribbons, club goals
  eventArchetype: Record<string, string>; // 12
}
```
**Metrics** are the only way systems observe play. `LocalGameServer` raises `metric(name, amount, pressure)` and events, Errands, Ribbons and clubs listen. `build_spend_cu` and `foil_earned_cu` carry CU.

### 3.2 `themes.json`
```ts
interface ThemesFile { version: 1; worlds: World[]; themes: Theme[] }  // 25 worlds, 300 themes
interface World {
  id: string; name: string; description: string;
  themeRange: [number, number];          // 12 themes each
  storyBeat: string;
  finaleRewardCosmeticId: string;        // frame_<worldId>
  introScene: { frame: number; text: string }[];   // 3–5 frames
  outroScene: { frame: number; text: string }[];   // 3–5 frames
}
interface Theme {
  id: string; index: number; worldId: string;
  name: string;                          // ≤ 22 characters
  tagline: string;                       // ≤ 60
  lore: string;                          // 2–3 sentences, ≤ 300
  biome: string; era: string; mood: string[];      // vocab; 2–4 moods
  palette: { skyTop: string; skyBottom: string; ground: string; primary: string; secondary: string; accent: string; ink: string };
  musicMood: string; ambience: string;   // vocab
  artTier: "hero" | "standard";          // hero: 1–20 and every 10th
  backgroundPrompt: string;
  buildings: Building[];                 // exactly 5, slot 3 is always "large"
}
interface Building {
  id: string; slot: 1 | 2 | 3 | 4 | 5;
  name: string;                          // ≤ 24, unique in the game
  description: string;                   // ≤ 120
  silhouette: string; footprint: "small" | "medium" | "large";
  motifs: string[];                      // 2–4, vocab.motif; [0] is the emblem
  materials: string[];                   // 1–3, vocab.material; [0] walls, [1] roof
  artPrompt: string;
}
```
Rule: neighboring themes never share a biome.

### 3.3 `slot.json`
Charter type plus:
```ts
interface SlotFile {
  version: 1; machineName: string;
  rules: {
    drumCount: 3; outcomeFirst: true; shuffleNonTriples: boolean; noBlankPresses: boolean; minCoinsCuPerPress: number;
    anticipation: string; pressureAppliesTo: string[]; pressureDoesNotApplyTo: string[]; randomness: string;
    ftueHold: { spinIndex: number; untilTheme: number; note: string };
    mercy: { description: string; maxPressesWithoutTriple: number };
  };
  symbols: { id: string; name: string; role: "coin_s" | "coin_m" | "coin_l" | "attack" | "raid" | "shield" | "energy" | "fold" | "topsy"; description: string }[];
  outcomes: { id: string; reels: [string, string, string]; weight: number; rewards: Reward[]; action?: "attack" | "raid" | "topsy" }[];
  betLevels: { multiplier: number; minEnergy: number }[];
  betUnlockTheme: Record<string, number>;   // multiplier -> page
  topsy: { name: string; freePresses: number; coinMultiplier: number; appliesTo: string[]; pressure: string; retrigger: string; retriggerFreePresses: number };
  autoPress: { unlockTheme: number; batchSizes: number[]; zeroMeans: string; pausesOn: string[]; minIntervalMs: number };
  ftueScript: { spinIndex: number; outcomeId: string }[];   // 30 entries
}
```
Example: `{ "id": "out_sun3", "reels": ["sym_sun","sym_sun","sym_sun"], "weight": 16, "rewards": [{ "type": "coins", "cu": 90 }] }`

Scripted presses do not count for the mercy rule. An outcome's `rewards` are paid before its `action` starts.

### 3.4 `economy.json`
```ts
interface Economy {
  version: 1;
  currencies: { id: string; rewardType: string | null; name: string; role: string; iconAsset: string }[];
  start: { coinsCu: number; energy: number; shield: number; scraps: number };
  coinUnit: { formula: string; base: number; growth: number; table: number[] };     // 300 values, table[index - 1]
  energy: { costPerPress: string; regenSeconds: number; regenAmount: number; capByTheme: { fromTheme: number; cap: number }[]; overflowAllowed: boolean; overflowMax: number; regenStopsAtCap: boolean; shakeTheBottle: { amount: number; perDay: number; resetUtcHour: number; description: string }; emptyBottleHelp: string[] };
  landmarkCost: { formula: string; slotShare: number[]; levelShare: number[]; anchors: { themeIndex: number; totalCu: number }[]; interpolation: string; overrides: { themeIndex: number; totalCu: number; reason: string }[]; totalCuTable: number[] };
  levels: { level: number; id: string; name: string; stars: number }[]; starsPerPage: number;
  crisp: { windowFraction: number; centerRange: [number, number]; tapBuildRebate: number; tapBuildCountsAsCrisp: boolean; tapBuildStreak: boolean; perfectRebate: number; streakBonusPerPull: number; maxRebate: number; streakResetOn: string; companionWindowBonus: number; note: string };
  prank: { successCu: number; blockedCu: number; revengeMultiplier: number; alreadyFloppedCu: number; doodles: string[]; appliesPressure: boolean };
  caper: { flaps: number; grid: [number, number]; noiseToWake: number; firstLiftSafe: boolean; wakePenaltyFraction: number; covers: CaperCover[]; clue: string; maxLifts: number; defaultCover: string; autoPickSeconds: number; cleanGetawayBonusCu: number; appliesPressure: boolean };
  shield: { capByTheme: { fromTheme: number; cap: number }[]; overflowReward: { type: "energy"; amount: number; note: string } };
  repair: { costFraction: number; ofWhat: string; freeUntilTheme: number; flopRule: string };
  whileAway: { startsAtTheme: number; graceHours: number; prankChancePerHour: number; maxPranks: { fromTheme: number; max: number }[]; caperChancePerHour: number; maxCapers: number; caperLossFraction: number; caperLossMaxCu: number; caperIgnoredBelowCu: number; maxFloppedAtOnce: number; keepDoodleRewardCu: number };
  revenge: { listSize: number; expiresSeconds: number };
  foldlings: { unlockTheme: number; foldsBank: string; patterns: { id: string; name: string; folds: number; unlockTheme: number; rewards: Reward[]; action?: "raid" | "topsy"; scalesWithBank: boolean; motif: string }[] };
  bookmarks: { unlockTheme: number; slots: { slot: number; unlockTheme: number }[]; cuPerHour: number; capHours: number; matchBonuses: { match: string; bonus: number }[]; stacking: string; swapCooldownSeconds: number };
  pageCompletion: { byTheme: { fromTheme: number; rewards: Reward[] }[]; chapterFinale: Reward[]; chapterCosmetic: string };
  noSoftLock: string[];
  simulation: { tool: string; howToRead: string; bands: object; personas: Persona[] };
}
interface CaperCover { id: "thin" | "plump" | "bulging"; name: string; motherLodeCu: number; bigCu: number; bigCount: number; smallCu: number; smallCount: number; creakCount: number } // 1 + big + small + creak = flaps
```
Use the tables, not the formulas. Doodles in `prank.doodles` are cosmetics without the prefix `doodle_`; they are the ones rivals leave. The player's picker shows every owned doodle.

Rounding: costs in Foil = `costCu × coinUnit`; rebates and smoothing = `round`; royalties = `floor`; scaled Ink from Foldlings = `round`, at least 1.

### 3.5 `progression.json`
`features: { featureId: string; unlockTheme: number; trigger: string; name: string; why: string; introStepId: string }[]`. `introStepId` points to `tutorial.json`. Triggers: `start`, `page_start`, `page_complete`, `after_press_<n>`, `first_weight3`, `first_plane3`, `first_flap3`, `first_ink_empty`, `ink_at_least_20`, `after_build_<n>` (levels built on this page), `after_news`, `after_first_fortune`, `ftue_press_30`.

### 3.6 `chests.json`
```ts
interface ChestsFile {
  version: 1; displayNameSingular: string; oddsUnit: string;
  rules: { drawOrder: string; gilded: string; pity: { parcelsWithoutNewStamp: number; effect: string }; emptyRarityFallback: string };
  chests: { id: string; name: string; description: string; cards: number; odds: Record<"1"|"2"|"3"|"4"|"5", number>; guarantee: null | { count: number; minRarity?: number; mustBeNew?: boolean; gilded?: boolean }; extras: Reward[]; priceCu: number | null; dailyLimit: number | null; unlockTheme: number }[];
  scrapValues: Record<string, number>; gildedScrapMultiplier: number;
  scrapBench: { id: string; name: string; cost: number; weeklyLimit: number; reward: Reward }[];
}
```
`unlockTheme` only controls the Foil shelf of the shop. Granted or bought parcels can be opened from page 4 on. Odds are percentages per Stamp and add up to 100 when `cards > 0`. Guarantees are applied after the normal draw.

### 3.7 `cards.json`
```ts
interface CardsFile {
  version: 1; displayNameSingular: string; displayNamePlural: string; goldenDisplayName: string; bothAlbumsReward: Reward[];
  albums: { id: string; name: string; description: string; order: number; rewards: Reward[];
    sets: { id: string; order: number; name: string; description: string; rewards: Reward[];
      cards: { id: string; slot: number; name: string; flavor: string; rarity: 1|2|3|4|5; golden: boolean; artPrompt: string }[] }[] }[];
}
```
2 albums × 12 sets × 9 cards. `flavor` ≤ 80 characters.

### 3.8 `companions.json`
`levelCap`, `xpToReachLevel: number[]` (index `n - 1` = XP from level n−1 to n, first value 0), `rules`, `foods: { id, name, awakeSeconds, description }[]`, `companions: { id, name, species, role: "press"|"mischief"|"builder", unlockTheme, personality, ability: { id, name, text, param, valueByLevel: number[15] }, perks: { level, id, name, text }[], artPrompt }[]`. In `ability.text`, `{value}` becomes an ordinal for `everyNthPress` (16th) and a percentage otherwise.

### 3.9 `events.json`
```ts
interface EventsFile { version: 1; ladderNote: string; joinRule: string; eventTypes: EventType[]; minigames: Minigame[] }
interface EventType {
  id: string; name: string; archetype: string; tagline: string; rules: string;
  durationSec: number; unlockTheme: number;
  token: null | { id: string; name: string; plural: string; motif: string };
  sources: { metric: string; amount: number; scalesWithPressure: boolean }[];
  params: Record<string, unknown>;      // per archetype, see below
  minigameId: string | null;
  milestones: { step: number; tokens: number; rewards: Reward[]; premiumRewards?: Reward[]; major?: true }[];
  ui: { accent: string; bannerPrompt: string; iconPrompt: string };
}
interface Minigame {
  id: string; name: string; eventTypeId: string; averageScore: number; averageRewardCu: number;
  mechanic: string; family: string; delight: string; scene: string; controls: string; playSeconds: number;
  rules: string[]; params: Record<string, unknown>;
  scoreRewards: { minScore: number; rewards: Reward[] }[];   // highest reached tier pays; empty = rewards are inside params
}
```
**Boost effects** in `params.effect`:

| effect | Fields | Meaning |
|---|---|---|
| prank_multiplier | value | Multiplies Prank payouts |
| caper_multiplier | value, revealedCreaks | Multiplies loot; marks creaky flaps |
| symbol_coin_multiplier | symbolId, value | Multiplies the Foil share of that symbol: in a triple the whole payout, in a mix only the face value of each such symbol |
| triple_bonus_cu | value | Adds CU × Pressure to every triple |
| fold_multiplier | value | Multiplies Folds from symbols |
| outcome_weight_multiplier | outcomeId, value | Multiplies one weight; the total is recalculated |
| ink_regen_multiplier | value | Regeneration speed during the window, also while the app is closed |
| build_discount | value, freeSmoothing | Lowers prices before rounding |
| extra_stamps | value | More Stamps per parcel with `cards > 0` |
| gilded_swap_window | stampCount, selection | Golden Post |
| scrap_multiplier | value, benchLimitMultiplier | Scrap Fair |
| parcel_discount | value, extraDailyLimit | Foil prices only |
| food_multiplier | duration, xp | Companion food |

Other params: Build Relay `places`, `finishTokensPerCuOfPage`; tournaments `ranks`, `scoreModel`; clubs `clubGoal`, `grid`, `lineReward`, `fullQuiltReward`; login `days`, `finalByLitDays`; boss `layers`, `layerNames`; pass `premiumProductId`, `pointsPerTier`, `bonusTier`; minigame events `freePlaysPerDay`, `inkPerPlay`, `maxStoredPlays`.

For `evt_prank_league` the sources add up: a flop raises `prank_done` (40) and `prank_success` (60). For `evt_crisp_contest` the streak bonus of `params` is added to the base amount. For `evt_grand_opening` use `params.perLevel` and `perPage`; the entry in `sources` is the average used by the simulation.

### 3.10 `liveops_calendar.json`
```ts
interface Calendar {
  version: 1; epoch: string; epochNote: string;
  resolve: Record<string, string>;                       // the algorithm in words
  weeklyTemplate: { id: string; layer: "main" | "side" | "login"; startHour: number; rotation: (string | null)[]; note: string }[];
  dailyBoosts: { windowsStartHourOfDayUtc: number[]; durationHours: number; list: string[]; pick: string; dayEpoch: string };
  rules: { concurrentMin: number; concurrentMax: number; notCounted: string[]; trackLimit: number; minigameEveryWeekend: boolean };
  seasonalOverlays: { id: string; name: string; from: string; to: string; tint: { base: string; light: string; accent: string }; decorMotif: string; decor: string; reskins: { eventTypeId: string; name: string; token: null | { name: string; plural: string }; bannerPrompt: string }[] }[];
  overlayRule: string;
  albumSeasons: { lengthDays: number; albums: string[]; pick: string; onSeasonEnd: string };
  passSeasons: { lengthDays: number; eventTypeId: string; pick: string; seasons: { id: string; name: string; pressSkinId: string; frameId: string }[] };
}
```
`from` and `to` are `MM-DD`, inclusive; `from > to` wraps over New Year. Reference code: `activeEvents()` in `tools/simulate-reference.mjs`.

### 3.11 `daily.json`
`fortuneFolder { unlockTheme, steps, flaps, resolution, table: { id, weight, label, rewards }[], streak: { maxRibbons, bonusByRibbons: Reward[][] }, fortunes: string[] }`; `loginCalendar { unlockTheme, lengthDays, rule, days: { day, rewards }[] }`; `errands { unlockTheme, perDay, pickRule, rerollsPerDay, allDoneRewards, weeklyMeter: { target, rewards, resets }, readingPointsPerErrand, pool: { id, text, metric, target, minTheme, tier: 1|2|3, rewards, weight, scaleByPressure }[] }`; `achievements { unlockTheme, retroactive, list: { id, groupId, tier, name, text, metric, target, rewards }[] }`. Weights of the Fortune table add up to 100. The label "200 CU Foil" is for documents; the UI prints the Foil amount.

### 3.12 `social.json`
`disclosure`; `penPals { countByTheme, maxPals, gifts { sendPerDay, claimPerDay, reward, replyChancePerPalPerDay, sendThanks, expiresSeconds }, swaps { offersPerDay, maxRarity, missingStampChance, requestsPerDay, requestFillChanceByRarity, requestFillHours, giftDuplicatePerDay, giftDuplicateThanks } }`; `clubs { size, choices, switchCooldownSeconds, joinReward, memberActivity, weeklyGoal { pointSources: { metric, points }[], tiers: { points, rewards }[], minPlayerPointsToClaim }, leaderboard { clubsPerTable, rankRewards }, cheers }`.

### 3.13 `rivals.json`
`names: string[]` (302), `clubNames: string[]` (64), `avatar` part lists, `personalities: { id, name, weight, description, stashFactor, paperweightChance, prankWeight, pagePace, doodle }[]`, `generation`, `behavior` (with `flopRecoveryHours` by personality), `backendSwap`.

### 3.14 `shop.json`
`mode: "sandbox"`, `testModeLabel`, `dailyFree.cycle: Reward[][]`, `dripTray`, `goldPassGrant`, `products: { id, kind, name, description, usdReference, productType: "consumable" | "non_consumable" | "season", grants: Reward[], unlockTheme, limit: null | { perAccount?|perDay?|perWeek?|perMonth?|perSeason?: number }, placement: string[], badge: string | null }[]`, `triggers: { id, productId, when, durationSec, cooldownSec, maxShows }[]`, `welcomeBackGift`, `rules`. Products with empty `grants` are `pass_*` (see `goldPassGrant`) and `drip_tray` (pays the tray content).

### 3.15 `tutorial.json`
`rules`; `steps: { id, featureId, when, speaker: "tuck"|"vellum"|"blot"|"snip"|"marble"|"crumple", textKeys: string[], highlight, waitFor, skippable, onSkip, rewards?, scene?, note? }[]`. `highlight` names a UI element: `cover, press_button, build_button, popup_slot_3, weight_counter, prank_target, flap_grid, travel_button, foldling_tray, map_button, news_sheet, fortune_button, errands_button, pressure_dial, parcel, shop_button, companion_perch, event_rail, pals_button, profile_button, club_button, album_button, none`.

### 3.16 `notifications.json`
`rules`, `categories: { id, name, default }[]`, `triggers: Record<string, string>`, `list: { id, category, priority: 1|2|3, trigger, title, body }[]`. Variables: `{rival} {doodle} {building} {event} {count} {club} {album}`.

### 3.17 `cosmetics.json`
`kinds`, `aliases` (`frame_season`, `press_skin_season` resolve to the current pass season), `cosmetics: { id, kind: "frame"|"doodle"|"press_skin"|"portrait", name, description, source }[]`.

### 3.18 `procedural_art.json`
`motifs: Record<string, svgPath>` in a 24 × 24 box, fill rule evenodd; `silhouettes: Record<string, { height, emblem: { x, y, size }, ops: { role, shape, at: number[] }[] }>`; `roles`, `materials`, `biomes`, `eraTrim`, `slots`, `footprintScale`, `stages`, `aiArtStages`, `flopped`, `paperDepth`. Reference renderer: `tools/procedural-reference.mjs`.

### 3.19 `audio_manifest.json`
`mixer`; `sfx: { id, group, usedFor, file: string | null, maxInstances, loop, recipe: { masterGain, pitchJitterSemitones, layers: Layer[] } }[]`; `music` and `specialMusic: { id, file, bpm, meter, key, scale, loopBars, loopSeconds, instrumentation, fallback, aiPrompt }[]`; `patches`; `ambience: { id, file, fallback: { bed, events }, gain }[]`.
```ts
interface Layer { wave: "sine"|"triangle"|"square"|"sawtooth"|"noise"; freqStart: number; freqEnd: number; attackMs: number; holdMs: number; decayMs: number; gain: number; delayMs?: number; filter?: { type: "lowpass"|"highpass"|"bandpass"; freq: number }; vibrato?: { rateHz: number; depthSemitones: number }; repeat?: { count: number; gapMs: number } }
```

### 3.20 `art_manifest.json`
```ts
interface ArtManifest { version: 1; styleSuffix: string; negativeGuidance: string; templates: Record<string, string>; promptRule: string; fileRule: string; assets: ArtAsset[] }
interface ArtAsset {
  id: string; path: string; category: string; size: [number, number]; transparent: boolean;
  priority: "P0" | "P1" | "P2"; source: "chatgpt" | "api" | "procedural"; prompt: string;
  fallback: string | null; sourcePath?: string; themeId?: string; paletteHint?: string[]; reference?: string;
}
```
`size` is the size of the generated master. Category `style_reference` has no template and is never shown in the game.

### 3.21 `strings/en.json`
Flat object `"group.key": "text"`. Variables in braces. Keys are never reused for another meaning. Content names are not repeated here.

## 4. Save data (for Codex)

The save is owned by the code and not part of the content, but it must contain: schema version; random seeds (press, rivals, while-away plan, caper, parcels); theme index, levels, flopped flags with doodle and author; balances; last Ink timestamp; FTUE press index and finished tutorial steps; Foldling pattern and Folds with their Pressures; Bookmarks with start times; albums per season, duplicates are never stored; companions; day index and highest day seen; event instances `{ instanceId, tokens, claimedStep, plays, skin, extra }`; club and pal state; counters for every metric; cosmetics; settings; TEST MODE receipts.
