# AGENTS.md — Pop Atlas

**Pop Atlas** is an original casual spin-and-build mobile game (portrait, iOS/Android/web). The player is the apprentice of Tuck, a pangolin paper engineer. The Great Atlas, a pop-up book of every place ever imagined, was slammed flat; the player rolls the Rumblepress (a three-drum printing press fed by Ink) to print Foil, pranks, capers and folds, and pops all 300 pages back up, five pop-ups per page. Stack: TypeScript strict + Vite + PixiJS v8 + Preact UI + Capacitor. Everything runs offline against a `LocalGameServer`.

## Read in this order
1. `docs/00_PROJECT_CHARTER.md` (binding)
2. `docs/01_GDD.md` (master design)
3. `docs/CODEX_HANDOFF.md` (build order, edge cases)
4. `docs/DATA_CONTRACT.md` (schema of every content file)
5. `docs/02_ECONOMY.md`, `docs/07_LIVEOPS_PLAN.md`, `docs/03_UI_UX_SPEC.md`
6. `docs/05_ART_DIRECTION.md`, `docs/06_AUDIO_DIRECTION.md`, `docs/04_BRAND_BOOK.md`
7. `docs/08_COMPLIANCE.md`, `docs/09_ART_PROMPTS_CHATGPT.md`, `docs/DECISIONS.md`, `docs/HUMAN_TODO.md`

## Source of truth when documents disagree
Charter > `docs/01_GDD.md` > `content/*.json` > other docs > code. Follow the higher one, fix the lower one, log it in `docs/DECISIONS.md`.

## Working agreement (Charter §8)
- Work autonomously. Decide, log in `docs/DECISIONS.md` (date, agent, decision, reason), continue.
- Stop only for what a human must do (accounts, keys, signing, payments, legal). Do everything else first, then write exact steps in `docs/HUMAN_TODO.md`.
- No placeholders in shipped player paths. Every asset has a fallback.
- Keep the progress file current: `docs/BIBLE_PROGRESS.md` (bible), `docs/PROGRESS.md` (build).
- Commit early and often, conventional commits. Never commit secrets.
- Data over code: tunable numbers live in `content/`, player-facing text in `content/` or `content/strings/en.json`.
- When in doubt, choose the simpler design that ships, and make it feel great.

## Commands
- Validate all content: `node tools/validate-content.mjs` (must report 0 errors before every commit that touches `content/`)
- Economy reference simulation: `node tools/simulate-reference.mjs`
- Procedural art reference sheet: `node tools/procedural-reference.mjs`

## Originality rule
The genre loop is fair game; specific expression is not. Never copy names, characters, art, UI layouts, icons, sounds, slogans, event names or story from Coin Master, Monopoly GO!, Pirate Kings, Dice Dreams or any other game. Use our in-world words (Press, Ink, Foil, Pressure, Prank, Flap Caper, Paperweight), never casino vocabulary. If something ends up close to a known game, change it and log it.

## Hard rules
- TypeScript strict, no Unity/Godot/Flutter. All game rules sit behind `GameServer`.
- Shop and ads are sandbox/TEST MODE only in 1.0. No network calls. No personal data.
- Only MIT, Apache-2.0, BSD, ISC, OFL, CC0 or CC-BY material, recorded in `THIRD_PARTY_LICENSES.md`.
- Never rename fields or IDs in the data contract.
