# Pop Atlas — Compliance

**This is a design document, not legal advice.** Store rules and rating criteria change. Statements marked *(checked 2026-12-17)* come from the sources in section 10. Everything marked **Verify** must be confirmed by a person before release and is listed in `docs/HUMAN_TODO.md`.

## 1. What version 1.0 does and does not do

| Topic | Version 1.0 |
|---|---|
| Real payments | None. The shop runs in TEST MODE |
| Ads | None. The ad adapter is a disabled stub |
| Network calls | None |
| Personal data | None collected |
| Accounts, chat, user content | None. The player name stays on the device |
| Cash-out, prizes with value, trading for money | None, and never planned |
| Randomized items | Yes: the Press, parcels, Fortune Folder, some minigames |
| Randomized items for money | No real money is charged. In `sandbox` mode the shop shows bundles with parcels under the TEST MODE label; in `hidden` mode they do not appear. Answer rating questionnaires for the mode you submit |

## 2. Plain statement on gambling

Use this text unchanged on the store page and in Settings > Odds and chances (`odds.no_gambling`):

> Pop Atlas is a game of make-believe. Foil, Ink and Stamps have no real value, cannot be cashed out and cannot be traded for money.

The long store description adds: "It offers no real-money gambling."

**Why care is needed anyway.** A three-drum machine with a multiplier can be seen as simulated gambling even though nothing of value can be won. Our design lowers that risk, but a reviewer or rating board makes the decision:
- The machine is a printing press with its own symbols, no casino vocabulary, no coins falling from a slot, no cards, dice or roulette.
- Every press pays something, so there is no losing result.
- Pressure never changes the odds or the expected Foil and Ink per Ink spent, and the game says so.
- All odds are public in the game.

Do not describe the game as "slots", "casino" or "jackpot" anywhere, including keywords, ads and review notes.

## 3. Apple App Store

| Subject | What we do |
|---|---|
| Randomized items for purchase | Odds must be disclosed before purchase. Our odds are on every parcel and on every bundle that contains parcels, one tap away from the price |
| In-app purchases | When real payments arrive, all digital goods go through Apple's system via the store adapter. No external payment links |
| Virtual currency | Purchased currency must not expire. Ink, Foil and Scraps never expire |
| Age rating questionnaire | Apple asks separately about gambling, simulated gambling, contests and loot boxes *(checked 2026-12-17)* |
| Simulated gambling definition | "Betting or wagering without using real money or in-game currency that can be exchanged for real money" *(checked)* |

**Expected answers**

| Question | Answer | Reason |
|---|---|---|
| Gambling | No | No real money or value |
| Simulated gambling | **Infrequent or frequent: Verify.** Prepare for "frequent" | The Press is the main activity. If it counts as wagering, it is frequent |
| Loot boxes | No for a build without purchases; **Yes** as soon as parcels or bundles with parcels can be bought | Apple defines them as randomized virtual items for purchase |
| Contests | No | Tournaments are against simulated rivals and have no outside prizes |
| Violence | None | Pop-ups flop, nobody is hurt |
| Horror, fear | None or infrequent mild | Friendly ghosts |
| Web access, chat, user content | No | |

**Expected result.** Apple's published tiers list loot boxes at 13+ and frequent simulated gambling at 18+; the placement of infrequent simulated gambling could not be confirmed from the search results, so read the live table. Regional ratings can be higher: in Australia, games with loot boxes for purchase receive 15+ and frequent simulated gambling 18+; South Korea also has its own ratings *(checked)*. Plan the launch for 16+ and be ready for 18+.

## 4. Google Play

| Subject | What we do |
|---|---|
| Randomized items for purchase | Odds must be clearly disclosed before purchase *(checked)*. Same screens as on iOS |
| Simulated gambling | Play distinguishes real-money gambling from games without it. The current wording was not confirmed. **Verify** in the Policy Center before submitting |
| Content rating | IARC questionnaire in the Play Console. It also produces the PEGI, USK, ESRB and ClassInd ratings |
| Data safety form | "No data collected, no data shared", as long as no SDK is added |
| Target audience | 18 and over, plus 16–17 if the rating allows it. Never select ages under 13 |
| Store category | Casual. Not Casino |

## 5. Europe, PEGI and other boards

- Since June 2026 PEGI rates newly submitted games with **paid random items** as **PEGI 16 by default**. Social casino games are rated PEGI 18 *(checked)*.
- **What it means for us:** a build without purchasable random items may be rated lower; a build with paid parcels should expect PEGI 16. If the Press is judged to be simulated gambling, PEGI 18.
- USK (Germany), ESRB (United States) and GRAC (South Korea): no current rule text was confirmed. **Verify.**
- Belgium has treated paid loot boxes as gambling since 2018. Before real payments are switched on, get legal advice for Belgium and the Netherlands. The data allows a clean solution: products and bundles that contain parcels can be hidden by region with a flag in the store adapter, because every parcel can also be earned by playing.

## 6. Where odds are shown

| Place | Content | Source |
|---|---|---|
| Info button on every parcel, in the shop, album, reward popups and Scrap Bench | Chance per Stamp by rarity, guarantee, fairness rule | `chests.json` |
| Info button on bundles and offers with parcels | The same table for each parcel | `shop.json`, `chests.json` |
| Pressure dial and Settings > Odds | All 42 results of the Press with chances; note that Pressure does not change them | `slot.json` |
| Fortune Folder info | Table of 8 prizes and the sentence that the choice does not change the prize | `daily.json` |
| Minigame rules | Chances of each random element | `events.json` |

Odds are always generated from the same files that the game rules use, never typed by hand. Events that change chances (Topsy Evening) show the changed value while they are active. The mercy rule and the fairness rule are explained in the same place.

## 7. Privacy, teenagers and fair design

**Privacy.** Version 1.0 stores the save game on the device and sends nothing. The Apple privacy label is "Data Not Collected". A privacy policy page is still required by both stores: the text of `privacy.body` plus contact details is enough for 1.0 (human task). Adding analytics, ads, RevenueCat or a backend changes all of these answers.

**Teenagers.** The game is designed for adults, but teenagers may play it.
- No ads, no chat, no contact with strangers, no real purchases in 1.0.
- No social pressure messages, no false scarcity, no guilt texts (see `docs/02_ECONOMY.md` section 7).
- At most 3 notifications a day, none at night.
- When real payments arrive: show a monthly spending summary, respect the parental controls of the platform, and consider a monthly limit for accounts that the platform marks as minors. **Verify** local rules.

**Simulated players.** The rivals, Pen Pals and Book Club screens state that they are simulated. No text may suggest that they are real people.

## 8. TEST MODE and public release

The charter requires a sandbox shop in 1.0. This is fine for development, TestFlight and Google Play internal or closed testing. **For a public release it is a risk:** Apple expects complete apps, and a shop that shows prices but charges nothing is likely to be rejected or to confuse players.

**Decision for Codex:** build one flag, `SHOP_MODE`, with two values.
- `sandbox` (default): as designed, with the TEST MODE banner and reference prices.
- `hidden`: no prices, no products, no offers, no Gold Library Card purchase. The shop keeps the Daily Sample and the parcels for Foil. Nothing else in the game depends on purchases.

The owner chooses the value for the public build. `hidden` is the safe choice until real payments are connected. With `hidden` there are also no paid random items, which helps the age rating.

## 9. Accessibility statement

Pop Atlas supports: touch targets of at least 44 pt, text scaling to 130%, reduced motion, separate switches for music, sound and vibration, symbols that differ by shape, a high contrast option, a tap alternative for pull gestures, a left-handed layout, no flashing above 3 Hz and screen reader labels on the main screens. Known limits in 1.0: Pranks, Capers and minigames are visual and only announce their results; English only.

## 10. Sources checked on 2026-12-17

- Apple, age ratings values and definitions: <https://developer.apple.com/help/app-store-connect/reference/age-ratings>
- Apple, updates to age rating settings: <https://developer.apple.com/news/?id=fwpxy9kw> and <https://developer.apple.com/news/?id=ks775ehf>
- Apple, regional ratings in Australia and South Korea: <https://developer.apple.com/news/?id=7byvco78>
- Google Play payments and monetization policy: <https://support.google.com/googleplay/android-developer/answer/9858738>
- Google Play loot box disclosure, summary: <https://fenwick.com/insights/publications/google-play-now-requires-disclosure-of-loot-box-odds>
- PEGI changes 2026, summaries: <https://www.osborneclarke.com/insights/games-loot-boxes-get-16-plus-age-rating-europe-under-pegi-overhaul> and <https://www.rpclegal.com/snapshots/consumer/summer-2026/pegi-updates-age-ratings-and-interactive-risk-criteria-for-video-games/>

These were read as search summaries, not as full legal texts. The statement about Belgium is general background knowledge and was not checked.
