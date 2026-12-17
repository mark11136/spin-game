> Final title: **Pop Atlas** (replaces the codename SPINWORKS; the charter text below is verbatim)

# PROJECT CHARTER — Spin-and-Build Mobile Game (codename: SPINWORKS)

> This charter is the single shared source of truth for every AI agent and every human working on this project (Claude, ChatGPT, Codex). Read it fully before doing anything. If any later document contradicts it, this charter wins, unless the human owner has explicitly edited this file.

---

## 1. Vision

We are building an original, casual, free-to-play mobile game in the "spin-and-build" genre.

The player spins a three-reel reward machine powered by a regenerating energy resource. Spins pay out soft currency and action outcomes (attack, raid, shield, energy, plus our own original outcomes). The player spends currency to build and upgrade five landmarks in the current destination; completing a destination unlocks travel to the next one. There are hundreds of wildly different themed destinations, tied together by a meta-story and surrounded by collection systems (cards and chests), companion creatures, a social layer (friends, gifts, crews) and a dense, always-on calendar of live events and side minigames.

Feel targets: instantly readable, one thumb, portrait, bursting with "juice" (every reward celebrates), warm and funny, never mean-spirited. Typical session: 2–6 minutes. Day 1 feels generous and fast; the mid-game is sustainable for years of content.

The working codename is **SPINWORKS**. The final title, world, characters and brand are invented in the Game Bible (step 1) and then replace the codename everywhere.

---

## 2. Locked decisions (set by the human owner — agents must not change these)

| Area | Decision |
|---|---|
| Language | English for everything: code, comments, docs, UI. All player-facing text goes through string keys (`content/strings/en.json`) so localization is possible later. |
| Platforms | iOS and Android phones, portrait only. Must also run in a mobile browser (development, testing, demos). Tablets: scaled/letterboxed, never broken. |
| Engine & stack | TypeScript (strict) + Vite + PixiJS v8 for game scenes. A DOM UI layer (Preact recommended) is allowed for menus, popups and HUD text. Capacitor for the native iOS/Android shells. No Unity, Godot or Flutter. |
| Multiplayer in 1.0 | Simulated rivals, friends and crews, generated locally. All game rules run behind a `GameServer` interface implemented by a `LocalGameServer`, so a real backend can be plugged in later without rewriting the client. |
| Monetization in 1.0 | Complete shop and offer UI running in sandbox / **TEST MODE** only. No real payments, no real ads. A store adapter interface is prepared for RevenueCat; an ad adapter interface is stubbed and disabled. |
| Genre features in scope | Reel machine; build/upgrade destinations; attack, raid, shield (+ revenge); cards & chests (albums, sets, rarities); companion creatures; friends, daily gifts, crews (simulated); many live events and side minigames; daily systems. |
| Content scale | 300 destination themes, fully specified as data and playable in 1.0. Every one of them must have art in some form: AI art where it exists, procedural art otherwise. |
| Scope target | Version 1.0: complete, polished, stable, store-ready. Not a prototype, not a vertical slice. |

---

## 3. Originality and legal guardrails (non-negotiable)

- The genre loop (spin → build → attack/raid → collect) is fair game. Specific expression is not. Do **not** copy or closely imitate the names, characters, mascots, art style, UI layouts, icons, sounds, slogans, event names or story of Coin Master, Monopoly GO!, Pirate Kings, Dice Dreams or any other existing game. When a design ends up close to a known game, change it until it is clearly ours, and log the change in `docs/DECISIONS.md`.
- Our signature: at least 3 original mechanics that the genre leaders do not have (defined in the GDD).
- No real-money gambling of any kind: no cash-out, no prizes with monetary value, nothing tradable for money. The reel machine awards virtual items only. Avoid casino vocabulary in the UI; use our own in-world words.
- Randomized paid items (chests and the like) show their drop odds in-game (Apple and Google requirement).
- Only use third-party code, fonts, sounds and images under permissive licenses (MIT, Apache-2.0, BSD, ISC, SIL OFL, CC0, CC-BY with attribution). Record every one in `THIRD_PARTY_LICENSES.md`.
- No real people, real brands or trademarks in content. Real-world-inspired destinations must be respectful: no stereotypes, no caricatures of religious figures or sacred sites, no war or tragedy settings.
- Attack and raid are playful mischief between rival builders: no weapons against people, no gore, nothing cruel.
- The final game title needs a human trademark and store-name search before release. Agents flag this in `docs/HUMAN_TODO.md`; they don't skip it.

---

## 4. Pipeline and roles

| Step | Agent | Delivers |
|---|---|---|
| 1 | Claude (Claude Code) | Game Bible: all design docs, all content data, repo scaffolding (AGENTS.md, CLAUDE.md), content validator |
| 2 | ChatGPT (Images), human-in-the-loop | Brand masters: style anchors, logo, app icon, key art, mascot & companion sheets, reel symbols, UI kit samples → `art/source/` |
| 3 | Codex | The entire 1.0 game: code, tools, art pipeline, procedural art, audio, font, builds, tests, docs |
| 4 | Claude (Claude Code) | Independent review: playtest, code review, economy & compliance audit → `docs/REVIEW_1_0.md` |
| 5 | Codex | Executes the review, re-verifies the Definition of Done, tags v1.0.0 |

**Source-of-truth order** when documents disagree: this charter > `docs/01_GDD.md` > `content/*.json` > other docs > code. Resolve in favor of the higher one, fix the lower one, and log it in `docs/DECISIONS.md`.

---

## 5. Repository layout (contract)

```
AGENTS.md, CLAUDE.md           rules for AI agents (short; they point here)
THIRD_PARTY_LICENSES.md
docs/
  00_PROJECT_CHARTER.md        this file
  01_GDD.md                    game design document (master)
  02_ECONOMY.md                economy model, formulas, tuning targets, simulation spec
  03_UI_UX_SPEC.md             every screen and popup, flows, components, motion, haptics
  04_BRAND_BOOK.md             title, logo, colors, typography, icon, voice, store copy
  05_ART_DIRECTION.md          style guide, procedural art spec, prompt rules
  06_AUDIO_DIRECTION.md        music moods, SFX list, procedural sound recipes
  07_LIVEOPS_PLAN.md           events catalog rationale, 12-month calendar
  08_COMPLIANCE.md             store policy, odds disclosure, age rating, privacy
  09_ART_PROMPTS_CHATGPT.md    ordered manual image list for step 2
  10_TECH_ARCHITECTURE.md      written by Codex
  DATA_CONTRACT.md             full schemas of every content file (extends §6)
  CODEX_HANDOFF.md             written by Claude for Codex
  CODEX_BUILD_PROMPT.md        the Codex build prompt, saved verbatim by Codex
  DECISIONS.md                 append-only decision log (all agents)
  PROGRESS.md                  live build status (Codex)
  HUMAN_TODO.md                things only the human can do
content/                       all game data (JSON): the source of truth for content
  strings/en.json
art/
  source/                      approved masters (from ChatGPT, picked by the human)
  generated/                   API batch output
  audio/                       optional licensed music / SFX drop-in
assets/                        processed, game-ready files (pipeline output)
tools/                         scripts: validate, simulate, art, font, icons, screenshots
src/                           game code
tests/                         unit, simulation, end-to-end
android/, ios/                 Capacitor native projects
```

---

## 6. Data contract (minimum — extend it in `docs/DATA_CONTRACT.md`, never rename fields)

**Conventions.** IDs are lowercase snake_case, stable forever, prefixed by type (`t001_…`, `t001_b1`, `evt_…`, `card_…`, `chest_…`, `comp_…`). Colors are `"#RRGGBB"`. Durations are in seconds unless the field name says otherwise. Player-facing text lives in content files or `strings/en.json`, never hardcoded in source.

**Coin Units (CU).** Every coin amount in content files is written in Coin Units. Runtime value = CU × `coinUnit(themeIndex)` × bet multiplier (where applicable). `coinUnit(themeIndex)` is defined in `content/economy.json`. This keeps every reward automatically scaled across 300 destinations.

**Reward** (shared type, used everywhere):

```ts
type Reward =
  | { type: "coins"; cu: number }
  | { type: "energy"; amount: number }
  | { type: "shield"; amount: number }
  | { type: "chest"; chestId: string }
  | { type: "card"; cardId?: string; minRarity?: number }
  | { type: "companion_food"; foodId: string; amount: number }
  | { type: "companion_xp"; companionId?: string; amount: number }
  | { type: "event_token"; eventTypeId: string; amount: number }
  | { type: "boost"; boostId: string; durationSec: number }
  | { type: "cosmetic"; cosmeticId: string };
// New reward types may be added in DATA_CONTRACT.md; existing ones never change shape.
```

**content/themes.json**

```ts
interface ThemesFile { version: 1; worlds: World[]; themes: Theme[] }   // exactly 300 themes

interface World {
  id: string;                    // "w01_…"
  name: string;
  description: string;           // 1–2 sentences
  themeRange: [number, number];  // inclusive theme indices
  storyBeat: string;             // what happens in the meta-story here
}

interface Theme {
  id: string;                    // "t001_harbor_of_lanterns"
  index: number;                 // 1..300, play order
  worldId: string;
  name: string;                  // ≤ 22 chars
  tagline: string;               // ≤ 60 chars
  lore: string;                  // 2–3 sentences
  biome: string;                 // controlled vocabulary (GDD)
  era: string;                   // controlled vocabulary (GDD)
  mood: string[];                // 2–4 tags, controlled vocabulary
  palette: { skyTop: string; skyBottom: string; ground: string; primary: string; secondary: string; accent: string; ink: string };
  musicMood: string;             // controlled vocabulary (audio doc)
  ambience: string;              // controlled vocabulary (audio doc)
  artTier: "hero" | "standard";
  backgroundPrompt: string;      // subject prompt; style suffix is appended by the pipeline
  buildings: Building[];         // exactly 5
}

interface Building {
  id: string;                    // "t001_b1"
  slot: 1 | 2 | 3 | 4 | 5;
  name: string;                  // ≤ 24 chars
  description: string;           // ≤ 120 chars
  silhouette: string;            // controlled vocabulary (art direction); drives procedural art
  footprint: "small" | "medium" | "large";
  motifs: string[];              // 2–4 visual motifs
  materials: string[];           // 1–3 materials
  artPrompt: string;             // subject prompt; style suffix is appended by the pipeline
}
```

**content/slot.json** — outcome-first machine. The game server picks an outcome by weight, then the reels animate to show it. Reel strips are cosmetic.

```ts
interface SlotFile {
  symbols: { id: string; name: string; role: string; description: string }[];
    // roles: coin_s | coin_m | coin_l | attack | raid | shield | energy | <original roles from the GDD>
  outcomes: {
    id: string;
    reels: [string, string, string];   // symbol ids
    weight: number;                    // relative weight at bet ×1
    rewards: Reward[];
    action?: "attack" | "raid" | string;
  }[];
  betLevels: { multiplier: number; minEnergy: number }[];
  ftueScript: { spinIndex: number; outcomeId: string }[];   // scripted first spins
}
```

**Other required files** (fields defined in `docs/DATA_CONTRACT.md`):

- `economy.json` — currencies, coinUnit curve, energy regen/cap/overflow, landmark level costs (formula + per-theme overrides), stars, attack/raid/shield/revenge/repair formulas, completion rewards, simulation targets.
- `progression.json` — feature unlocks by destination index, FTUE gating.
- `rivals.json` — name pools, avatar parts, behavior parameters for simulated rivals, friends and crews.
- `cards.json` — albums, sets, cards (id, name, flavor, rarity 1–5, golden, artPrompt), set and album rewards.
- `chests.json` — chest types, prices, contents, odds (shown in-game).
- `companions.json` — companions, abilities, food, levels, timers.
- `social.json` — gifts, friend limits, crews, crew goals and crew chests.
- `events.json` — event types (archetype, rules, params, milestones, rewards, UI) and minigame definitions.
- `liveops_calendar.json` — deterministic schedule: weekly rotation template + seasonal overlays + album and pass seasons, anchored to an epoch date.
- `daily.json` — daily bonus, login calendar, daily quests, achievements.
- `shop.json` — products, bundles, offers, USD reference price tiers, triggers. All sandbox in 1.0.
- `tutorial.json` — FTUE steps.
- `notifications.json` — local notification copy and triggers.
- `audio_manifest.json` — music moods and SFX ids → file or procedural recipe.
- `art_manifest.json` — every image asset: `{ id, path, category, size: [w, h], transparent, priority: "P0" | "P1" | "P2", source: "chatgpt" | "api" | "procedural", prompt }`, plus a global `styleSuffix`.
- `strings/en.json` — all UI text by key.

---

## 7. Quality bars

- **Performance:** 60 fps on a mid-range 2021 Android phone; never below 30 fps on low-end. Cold start to interactive < 5 s. App download size ≤ 150 MB for 1.0.
- **Feel:** every action has anticipation → action → reward feedback (motion, particles, sound, haptic). Counters roll up. Nothing pops in without a transition.
- **Accessibility:** tap targets ≥ 44 pt, body text ≥ 14 pt equivalent, symbols distinguishable by shape, not only color. Reduce-motion and haptics toggles; sound and music muteable separately.
- **Robustness:** fully playable offline; progress saved after every action with versioned, migratable saves; time-based systems computed from timestamps (they survive the app being killed); no soft-locks (the player can always progress eventually without paying).
- **Honesty:** the TEST MODE shop is clearly labeled; odds are disclosed; the game never pretends simulated players are real people (a short "Rivals are simulated in this version" note in the rivals/friends info screens).

---

## 8. Working agreement for AI agents

- Work autonomously. Don't stop to ask the human questions mid-task. Make the best decision consistent with this charter, log it in `docs/DECISIONS.md` (date, agent, decision, reason) and continue.
- Stop only for things only a human can do (accounts, keys, signing, payments, legal). Do everything else first, then write exact step-by-step instructions in `docs/HUMAN_TODO.md`.
- No placeholders in shipped player paths: no lorem ipsum, "TBD", "TODO" text, missing textures or dead buttons. Every asset has a fallback.
- Keep the relevant progress file current so any agent can resume after an interruption.
- Commit early and often with conventional-commit messages. Never commit secrets or API keys.
- Prefer data over code: tunable numbers and text live in `content/`, not in source.
- When in doubt, choose the simpler design that ships, and make it feel great.

---

## 9. Definition of 1.0 (summary — the full checklist is in the Codex build prompt)

A fresh install plays from first launch through the tutorial, the first destinations and beyond with no dev tools. All 300 destinations load and render. Every system listed in §2 works end-to-end. Every event type runs on its schedule. The TEST MODE shop works. Audio, haptics, notifications and settings work. Automated tests, the economy simulation and the end-to-end screenshot tour pass. The Android and iOS projects build, or are build-ready with documented steps. All docs are complete.
