# Human To-Do

Only a person can do these. Agents append; the owner checks off.

## Now (step 2)
- [ ] Create the 35 images in `docs/09_ART_PROMPTS_CHATGPT.md`, pick the best versions, save them in `art/source/`, commit.
- [ ] Merge the branch `docs/game-bible` into `main` before Codex starts, or tell Codex to work from that branch.
- [ ] Give Codex its build prompt with the full Definition of Done (the charter refers to it). A minimum checklist is in `docs/CODEX_HANDOFF.md` section 7.

## Before release (blocking)
- [ ] **Trademark and store-name search for "Pop Atlas"** in classes 9, 28 and 41 (US, EU, UK and your launch countries) and on the App Store and Google Play. No search has been made. Backups: Popfold, Unfoldia.
- [ ] Choose the `SHOP_MODE` for the public build (`docs/08_COMPLIANCE.md` section 8). A public build with a TEST MODE shop is likely to be rejected; `hidden` is the safe choice.
- [ ] Read Apple's live age rating table and Google's current gambling policy, then answer both questionnaires (`docs/08_COMPLIANCE.md` sections 3 to 5). Plan for 16+, be ready for 18+.
- [ ] Publish a privacy policy page with your contact details and add its address to both stores.
- [ ] Open the Apple Developer and Google Play Console accounts, accept their agreements, set up signing keys and keep them out of the repository.
- [ ] Provide a support email address for the store pages.
- [ ] Test on real phones: one low-end Android, one mid-range 2021 Android, one iPhone with a notch.

## Before real payments
- [ ] Legal advice on randomized paid items for your launch countries, especially Belgium, the Netherlands, Germany, Australia and South Korea.
- [ ] Create the store products, set the real prices, connect RevenueCat, fill in tax and banking details.
- [ ] Update the privacy answers and the age ratings after adding any SDK.

## Optional
- [ ] License music for the moods in `docs/06_AUDIO_DIRECTION.md` section 7. The game ships with generated music otherwise.
- [ ] Provide an image API key to Codex for P1 and P2 art. Without it, procedural art is used.
