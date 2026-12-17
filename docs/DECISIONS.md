# Decision Log (append-only)

Format: date · agent · decision · reason.

| # | Date | Agent | Decision | Reason |
|---|---|---|---|---|
| 1 | 2026-12-17 | Claude | The game is **Pop Atlas**: rebuild a giant flattened pop-up book, page by page. | Highest score of five concepts (65/70); see `docs/11_CONCEPT_EXPLORATION.md`. |
| 2 | 2026-12-17 | Claude | Backup titles: Popfold, Unfoldia. | Needed if the human trademark search fails. |
| 3 | 2026-12-17 | Claude | Art style is layered cut paper. | The only style that AI images and flat vectors can both hit consistently. |
| 4 | 2026-12-17 | Claude | The reel machine is a printing press, energy is Ink, soft currency is Foil, bet is Pressure. | Gives every genre function an in-world reason and avoids casino vocabulary. |
| 5 | 2026-12-17 | Claude | Raids are a push-your-luck flap search with directional clues and a napping cat. | Must not resemble digging three holes or matching vault tiles. |
| 6 | 2026-12-17 | Claude | Companions are mapped to Press, Mischief and Building, not to attack, raid and defense. | The attack/raid/defense pet trio is a known expression of a genre leader. |
| 7 | 2026-12-17 | Claude | Cards are called Stamps, chests are Parcels, duplicates become Scraps. | Fits paper and post, and stays clear of sticker albums used elsewhere. |
| 8 | 2026-12-17 | Claude | Daily bonus is a folded paper fortune teller, not a wheel. | The wheel is a genre cliché; folding is ours. |
| 9 | 2026-12-17 | Claude | Landmark motifs and materials are controlled vocabularies in `content/vocab.json`, and drawing recipes live in `content/procedural_art.json`. | Procedural art can only draw what it has a recipe for. |
| 10 | 2026-12-17 | Claude | Bet multiplier has no effect on expected value per Ink, only on variance and speed. | Fair, easy to explain, and easy to test. |
| 11 | 2026-12-17 | Claude | Added three reference tools in `tools/` (validator, economy simulation, procedural art sheet). | The numbers and the art recipes are proven, not guessed. Codex ports them to TypeScript. |
| 12 | 2026-12-17 | Claude | Ink triples are weighted 20, frogs give 3 Ink and surplus Paperweights 1 Ink. | The first values let casual players finish every event ladder; measured with the simulation. |
| 13 | 2026-12-17 | Claude | Capers use a 4 × 3 grid with 1, 4 or 6 creaky flaps. | On the first 3 × 3 layout the cat almost never woke, so there was no tension. |
| 14 | 2026-12-17 | Claude | Pacing bands are set around the tuned result. | They protect against accidental changes. They are design targets, not market data. |
| 15 | 2026-12-17 | Claude | A source is marked as claimed and saved before its reward is granted. | Rewards can raise the same milestone again; the simulation looped endlessly without this rule. |
| 16 | 2026-12-17 | Claude | Flopped pop-ups fold forward to 30% height instead of tipping over. | Tipping moved left-hand pop-ups off the page in the reference render. |
| 17 | 2026-12-17 | Claude | Token tracks run Monday to Friday and minigames Friday to Monday. | Guarantees one thing to collect at a time and a minigame every weekend. |
| 18 | 2026-12-17 | Claude | New files beyond Charter §6: `vocab.json`, `procedural_art.json`, `cosmetics.json`. New reward types: `fold`, `scraps`, `card_pick`. | Needed by our own mechanics; the charter allows additions. |
| 19 | 2026-12-17 | Claude | `SHOP_MODE` flag with `sandbox` and `hidden`. | A public build with test prices is likely to be rejected by the stores. |
| 20 | 2026-12-17 | Claude | Expected age rating is 16+, with 18+ possible. | PEGI has rated paid random items 16 by default since June 2026; the Press may count as simulated gambling. |
| 21 | 2026-12-17 | Claude | Display font is derived from Baloo 2 and renamed Pop Atlas Display; UI font is Nunito. | Sturdy, round, wide language support, open license. |
| 22 | 2026-12-17 | Claude | No push: the repository has no remote. | Listed in `docs/HUMAN_TODO.md`. |
| 23 | 2026-12-17 | Claude | Supersedes 22: the project moved to its GitHub repository; the bible is on the branch `docs/game-bible`. | The owner moved the session there. |
| 24 | 2026-12-17 | Claude | An independent review found 20 gaps and contradictions; all were fixed in the GDD, the data, or both. Main changes: the first Margin News appears after two levels on page 3, all minigames open on page 6, offers start on page 5, rivals recover from flops after 2 to 24 hours, random Crumple triples wait for the scripted one, the claim about Pressure covers Foil and Ink only. | Codex cannot ask questions, so every rule must be complete and consistent. |
