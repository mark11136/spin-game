# Pop Atlas — LiveOps Plan

Data: `content/events.json`, `liveops_calendar.json`, `daily.json`. Event names, ladders and dates below are printed from those files.

**One-line promise:** whenever you open the book, something small and special is going on.

## 1. Principles

1. **Two to four events at a time**, never more. The Library Card, the album season and the seasonal skin are layers and do not count.
2. **One thing to collect at a time.** Token tracks run Monday to Friday, minigames Friday to Monday. They never overlap.
3. **A new toy every weekend.** Nine minigames rotate, so the same one returns after nine weeks.
4. **Rewards scale by themselves.** Foil is written in Coin Units.
5. **No punishment for being away.** Ladders keep reached rewards, unclaimed ones go to the inbox, streaks shrink instead of resetting.
6. **Deterministic.** Any moment in time maps to exactly one set of events, with no server.

## 2. Event catalog

41 event types, 9 of them with a minigame. Token thresholds are cumulative totals.

### Boost (7)

A timed rule change that makes one outcome better. No ladder needed.

#### Mischief Hour — `evt_mischief_hour`
*Planes fly better when nobody is watching.* Short, silly, and it makes you want to prank someone right now.

- **Rules:** Every Prank pays double Foil while the hour lasts. Blocked Pranks pay double too.
- **Duration:** 4 h · **From page:** 5
- **Params:** `{"effect":"prank_multiplier","value":2}`
- **UI:** accent #FF6B4A. Banner: A squadron of smug folded planes swooping over rooftops at teatime, curly doodles on their wings. Icon: A coral folded plane with a curly moustache.

#### Loose Flaps — `evt_loose_flaps`
*Somebody forgot the glue.* A marked creak turns every Caper into a solvable puzzle.

- **Rules:** Flap Capers pay 50% more, and one creaky flap on every page is already marked with a chalk cross.
- **Duration:** 4 h · **From page:** 5
- **Params:** `{"effect":"caper_multiplier","value":1.5,"revealedCreaks":1}`
- **UI:** accent #8E5BD6. Banner: A page full of fluttering flaps held by a single strip of tape, cat ears poking out. Icon: A violet flap curling open over a gold glow.

#### Gilded Hour — `evt_gilded_hour`
*The suns have been polished.* The prettiest symbol becomes the best one.

- **Rules:** Every Foil Sun on the drums is worth double, alone or in a triple.
- **Duration:** 4 h · **From page:** 5
- **Params:** `{"effect":"symbol_coin_multiplier","symbolId":"sym_sun","value":2}`
- **UI:** accent #FFB81C. Banner: Three enormous polished foil suns rising over a tidy row of rooftops, polishing cloths hanging to dry. Icon: A gold sun with eight rays and a sparkle.

#### Confetti Weather — `evt_confetti_weather`
*Forecast: three of a kind.* Every triple gets its own party.

- **Rules:** Any triple also drops 12 CU of confetti, multiplied by your Pressure.
- **Duration:** 4 h · **From page:** 5
- **Params:** `{"effect":"triple_bonus_cu","value":12}`
- **UI:** accent #FF5FA2. Banner: A cheerful cloud raining bright confetti on a village square, umbrellas turned upside down to catch it. Icon: A pink cloud dropping confetti squares.

#### Crease Fever — `evt_crease_fever`
*Everything wants to be folded.* Foldlings arrive twice as often.

- **Rules:** Every Origami Square adds 2 Folds instead of 1.
- **Duration:** 4 h · **From page:** 6
- **Params:** `{"effect":"fold_multiplier","value":2}`
- **UI:** accent #F2786D. Banner: A heap of coral origami squares folding themselves into cranes, frogs and boats across a desk. Icon: A coral square half folded into a crane.

#### Topsy Evening — `evt_topsy_evening`
*Hold on to your hat.* The rarest joke in the game becomes likely.

- **Rules:** Crumple triples are four times as likely. Keep a firm grip on your furniture.
- **Duration:** 4 h · **From page:** 8
- **Params:** `{"effect":"outcome_weight_multiplier","outcomeId":"out_crumple3","value":4}`
- **UI:** accent #3AA6A0. Banner: A whole village hanging upside down from the top edge of the sky, laundry falling upward, a grinning white ball. Icon: A teal house standing on its roof.

#### Leaky Inkwell — `evt_leaky_inkwell`
*A drip you will be glad about.* Waiting feels like winning.

- **Rules:** Ink drops twice as fast while the inkwell leaks.
- **Duration:** 4 h · **From page:** 5
- **Params:** `{"effect":"ink_regen_multiplier","value":2}`
- **UI:** accent #5A4FCF. Banner: A giant tipped inkwell dripping violet drops into a row of teacups and buckets. Icon: A violet inkwell with a drip.

### Token track (4)

Collect a themed token and climb a milestone ladder.

#### Lantern Trail — `evt_lantern_trail`
*Light the way, one lantern at a time.* A dark hill lights up step by step.

- **Rules:** Collect Lanterns from Foil Suns and Prank Planes on the drums. Every lantern lights one step of the trail.
- **Duration:** 48 h · **From page:** 5 · **Token:** Lanterns
- **Earned by:** land_sun × 6 × Pressure; land_plane × 4 × Pressure
- **Params:** none
- **Ladder (20 steps):** 55 → 200 CU; 150 → 24 Ink; 280 → 240 CU; 440 → Plain Envelope; 610 → 2 Ginger Crumb; 800 → 300 CU; 1,000 → 36 Ink; 1,250 → 1 Paperweight; 1,500 → 360 CU; 1,750 → Brown Parcel; 2,000 → 44 Ink; 2,300 → 420 CU; 2,550 → 4 Folds; 2,850 → Plain Envelope; 3,200 → 53 Ink; 3,500 → 500 CU; 3,850 → 1 Jam Tart; 4,200 → Brown Parcel; 4,550 → 560 CU + 62 Ink; 4,900 → Hatbox
- **UI:** accent #FF9F45. Banner: A winding hillside trail of glowing round lanterns at dusk, some lit and some waiting. Icon: A round amber lantern with a soft glow.

#### Button Hunt — `evt_button_hunt`
*They rolled under the sofa again.* Finishing a Caper shakes out a pocketful at once.

- **Rules:** Collect Buttons from Foil Leaves and Secret Flaps. Finished Capers shake out 25 extra.
- **Duration:** 48 h · **From page:** 5 · **Token:** Buttons
- **Earned by:** land_leaf × 3 × Pressure; land_flap × 4 × Pressure; caper_done × 25 × Pressure
- **Params:** none
- **Ladder (20 steps):** 80 → 170 CU; 220 → 2 Ginger Crumb; 410 → 210 CU; 620 → 28 Ink; 870 → Plain Envelope; 1,150 → 260 CU; 1,450 → 34 Ink; 1,750 → 1 Paperweight; 2,100 → 310 CU; 2,450 → Brown Parcel; 2,850 → 340 CU; 3,250 → 45 Ink; 3,650 → 4 Folds; 4,100 → 390 CU; 4,550 → Plain Envelope; 5,000 → 53 Ink; 5,500 → 440 CU; 6,000 → 1 Jam Tart; 6,500 → 480 CU + 60 Ink; 7,000 → Hatbox
- **UI:** accent #D9487A. Banner: A huge overstuffed sofa seen from the floor, dozens of bright buttons rolling out from under it. Icon: A pink four-hole button.

#### Comet Post — `evt_comet_post`
*Express delivery, slightly singed.* Any triple helps, so there are no wrong results.

- **Rules:** Catch Comet Letters from triples of any kind and from Origami Squares.
- **Duration:** 48 h · **From page:** 5 · **Token:** Comet Letters
- **Earned by:** triple × 10 × Pressure; land_crease × 5 × Pressure
- **Params:** none
- **Ladder (20 steps):** 90 → 210 CU; 260 → 21 Ink; 480 → Plain Envelope; 740 → 270 CU; 1,050 → 27 Ink; 1,350 → 2 Ginger Crumb; 1,700 → 330 CU; 2,100 → Plain Envelope; 2,500 → 35 Ink; 2,900 → Brown Parcel; 3,350 → 410 CU; 3,850 → 1 Paperweight; 4,350 → 43 Ink; 4,850 → Plain Envelope; 5,400 → 500 CU; 5,900 → 4 Folds; 6,500 → 50 Ink; 7,100 → Brown Parcel; 7,600 → 580 CU + 54 Ink; 8,300 → Hatbox
- **UI:** accent #4C7DFF. Banner: A comet wearing a mail satchel streaking over a sleeping town, envelopes trailing behind like a tail. Icon: A blue comet carrying an envelope.

#### The Big Kettle — `evt_kettle_boil`
*It whistles when it likes you.* The smallest symbols finally matter.

- **Rules:** Feed Kindling to the Big Kettle. Ink Drops and Foil Dots on the drums give Kindling; a successful Prank adds 20.
- **Duration:** 48 h · **From page:** 5 · **Token:** Kindling
- **Earned by:** land_ink × 6 × Pressure; land_dot × 2 × Pressure; prank_success × 20 × Pressure
- **Params:** none
- **Ladder (20 steps):** 75 → 23 Ink; 210 → 170 CU; 390 → 2 Ginger Crumb; 600 → 200 CU; 840 → 32 Ink; 1,100 → Plain Envelope; 1,400 → 250 CU; 1,700 → 38 Ink; 2,050 → 1 Paperweight; 2,350 → Brown Parcel; 2,750 → 310 CU; 3,100 → 47 Ink; 3,500 → 340 CU; 3,950 → Plain Envelope; 4,350 → 4 Folds; 4,800 → 57 Ink; 5,300 → 400 CU; 5,700 → Brown Parcel; 6,200 → 430 CU + 63 Ink; 6,700 → Hatbox
- **UI:** accent #C8553D. Banner: An enormous copper kettle on a bonfire in a snowy clearing, steam shaped like a smile, mugs lined up. Icon: A copper kettle with a curl of steam.

### Build (4)

Rewards or discounts for building.

#### Half-Set Glue — `evt_glue_sale`
*Use it before it dries.* Planning ahead and building at once is deeply satisfying.

- **Rules:** Every pop-up level costs 20% less Foil. Smoothing is free.
- **Duration:** 24 h · **From page:** 5
- **Params:** `{"effect":"build_discount","value":0.2,"freeSmoothing":true}`
- **UI:** accent #5DBB63. Banner: A toppled glue pot making a shiny puddle shaped like a heart, brushes standing in it. Icon: A green glue pot with a brush.

#### Crisp Contest — `evt_crisp_contest`
*Judges admire a straight edge.* Your hand skill gets its own prize.

- **Rules:** Every pull-tab released in the gold zone earns 10 Creases, plus 2 for each pull in your current streak, up to 20.
- **Duration:** 48 h · **From page:** 6 · **Token:** Creases
- **Earned by:** crisp_pull × 10
- **Params:** `{"streakBonus":2,"streakBonusCap":10}`
- **Ladder (10 steps):** 15 → 250 CU; 40 → 19 Ink; 70 → 350 CU; 110 → Plain Envelope; 150 → 450 CU; 200 → 31 Ink; 250 → 550 CU; 300 → Brown Parcel; 360 → 40 Ink; 420 → Hatbox
- **UI:** accent #2BB3C0. Banner: A judging table with ribbons, a tortoise in spectacles measuring a perfectly folded corner with a ruler. Icon: A turquoise folded corner with a blue ribbon.

#### Build Relay — `evt_build_relay`
*Five builders, one finish ribbon.* A race you can see, against rivals who wave.

- **Rules:** Race four rivals to spend the most Foil on pop-ups. First past the ribbon chooses which of two prizes to keep; everyone who finishes gets a parcel.
- **Duration:** 24 h · **From page:** 8 · **Token:** Bricks
- **Earned by:** build_spend_cu × 0.1
- **Params:** `{"rivals":4,"finishTokensPerCuOfPage":0.06,"places":[{"place":1,"choice":[[{"type":"chest","chestId":"chest_hatbox"}],[{"type":"energy","amount":80}]]},{"place":2,"rewards":[{"type":"chest","chestId":"chest_parcel"},{"type":"energy","amount":30}]},{"place":3,"rewards":[{"type":"chest","chestId":"chest_parcel"}]},{"place":4,"rewards":[{"type":"chest","chestId":"chest_envelope"}]},{"place":5,"rewards":[{"type":"chest","chestId":"chest_envelope"}]}],"rivalFinishHours":[9,34],"rivalNote":"Each rival gets a finish time drawn evenly between 9 and 34 hours after the start, fixed by seed, so one or two usually do not finish. Progress is linear.","finishRule":"The ribbon stands at 0.06 x the total CU cost of the current page, fixed when the player joins."}`
- **UI:** accent #E8A13A. Banner: Five little scaffolds racing upward side by side, flags on top, a ribbon stretched across the sky. Icon: A yellow scaffold with a finish flag.

#### Grand Opening — `evt_grand_opening`
*Cut the ribbon, eat the cake.* Big final levels feel even bigger.

- **Rules:** Each pop-up level gives Ribbon Cuttings: 5 for Crease, 10 for Cut, 15 for Pop, 25 for Gild. Finishing a page gives 60.
- **Duration:** 48 h · **From page:** 9 · **Token:** Cuttings
- **Earned by:** build_level × 13
- **Params:** `{"perLevel":{"1":5,"2":10,"3":15,"4":25},"perPage":60}`
- **Ladder (15 steps):** 7 → 210 CU; 20 → 20 Ink; 40 → 2 Ginger Crumb; 60 → 290 CU; 80 → Plain Envelope; 110 → 30 Ink; 130 → 380 CU; 160 → 1 Paperweight; 200 → 430 CU; 230 → Brown Parcel; 260 → 42 Ink; 300 → 520 CU; 340 → Plain Envelope; 380 → 570 CU + 49 Ink; 420 → Hatbox
- **UI:** accent #B23A48. Banner: A red ribbon across a brand new tiny town, oversized scissors, a tall cake shaped like a lighthouse. Icon: A red ribbon with round-tipped scissors.

### Stamp (4)

Makes Stamps better.

#### First-Class Day — `evt_first_class_day`
*An extra stamp, for luck.* One more Stamp is always good news.

- **Rules:** Every parcel holds 1 extra Stamp, drawn with the same odds.
- **Duration:** 24 h · **From page:** 5
- **Params:** `{"effect":"extra_stamps","value":1}`
- **UI:** accent #3F8EFC. Banner: A proud red post box wearing a medal while envelopes queue politely in front of it. Icon: A blue envelope with a gold medal.

#### Golden Post — `evt_golden_post`
*Even the foil ones may travel.* The two Stamps you dream about can move.

- **Rules:** Two Gilded Stamps, shown on the event page, can be swapped with Pen Pals today. Swaps have no daily limit for those two.
- **Duration:** 24 h · **From page:** 15
- **Params:** `{"effect":"gilded_swap_window","stampCount":2,"selection":"The two lowest-numbered Gilded Stamps of the active album that the player is missing; if fewer than two are missing, the remaining places use owned duplicates."}`
- **UI:** accent #E0A100. Banner: Two gold-edged frames riding on a velvet cushion carried by a very serious snail. Icon: A gold-edged frame with wings.

#### Scrap Fair — `evt_scrap_fair`
*One bird’s duplicate is another bird’s nest.* Duplicates become a reason to smile.

- **Rules:** Duplicates are worth double Scraps, and Scrap Bench weekly limits are doubled.
- **Duration:** 24 h · **From page:** 15
- **Params:** `{"effect":"scrap_multiplier","value":2,"benchLimitMultiplier":2}`
- **UI:** accent #7A9E3B. Banner: A cozy fair of patchwork stalls built from colorful scraps, a magpie running the till. Icon: A patchwork scrap heart.

#### Album Sprint — `evt_set_sprint`
*Fill the gaps before the glue dries.* The album itself becomes the race.

- **Rules:** New Stamps give 15 Tweezers Points, duplicates give 4. Climb the ladder to earn even more parcels.
- **Duration:** 48 h · **From page:** 10 · **Token:** Tweezer Points
- **Earned by:** stamp_new × 15; stamp_dup × 4
- **Params:** none
- **Ladder (10 steps):** 8 → 14 Ink; 25 → Plain Envelope; 45 → 200 CU; 65 → Plain Envelope; 90 → 26 Ink; 120 → Brown Parcel; 150 → 310 CU; 190 → 15 Scraps; 220 → Brown Parcel; 260 → 390 CU + 40 Ink + Hatbox
- **UI:** accent #6C5CE7. Banner: An open album with empty frames, tweezers marching across the page carrying tiny pictures. Icon: A pair of tweezers holding a small picture.

### Parcel sale (1)

Cheaper or improved parcels.

#### Parcel Market — `evt_parcel_market`
*Everything must go somewhere.* A small honest discount.

- **Rules:** All parcels sold for Foil cost 30% less, and their daily limits are raised by 2.
- **Duration:** 24 h · **From page:** 5
- **Params:** `{"effect":"parcel_discount","value":0.3,"extraDailyLimit":2}`
- **UI:** accent #A0673F. Banner: A cheerful pile of mismatched parcels on a harbor quay, gulls reading the labels. Icon: A brown parcel with a price tag.

### Companion (2)

Centered on companions.

#### Companion Picnic — `evt_companion_picnic`
*Bring a blanket, share the crumbs.* Friends stay awake all day.

- **Rules:** Companion food lasts twice as long and gives double XP.
- **Duration:** 24 h · **From page:** 5
- **Params:** `{"effect":"food_multiplier","duration":2,"xp":2}`
- **UI:** accent #7BC96F. Banner: A checkered blanket in a clover field, an ink octopus, a heron and a glass tortoise sharing one large tart. Icon: A picnic basket with a checkered cloth.

#### Best in Show — `evt_best_in_show`
*All of them are very good.* They are all very good.

- **Rules:** Earn Rosettes while any companion is awake: 1 for every press and 10 for every feeding. At the top, the judges give up and declare a tie.
- **Duration:** 48 h · **From page:** 8 · **Token:** Rosettes
- **Earned by:** press × 1 × Pressure; companion_fed × 10
- **Params:** `{"requiresAwakeCompanion":true}`
- **Ladder (16 steps):** 25 → 2 Ginger Crumb; 65 → 260 CU; 120 → 23 Ink; 180 → 40 XP; 250 → 1 Jam Tart; 330 → 380 CU; 420 → 32 Ink; 510 → Plain Envelope; 610 → 40 XP; 710 → 1 Midnight Feast; 820 → 520 CU; 940 → 44 Ink; 1,050 → 1 Jam Tart; 1,200 → 40 XP; 1,300 → 640 CU + 51 Ink; 1,450 → Hatbox + Picnic Basket
- **UI:** accent #F08A5D. Banner: A tiny arena with three podiums of equal height, rosettes everywhere, judges holding up hearts. Icon: An orange rosette with a paw.

### Tournament (3)

Leaderboard against simulated rivals.

#### Prank League — `evt_prank_league`
*May the silliest win.* The silliest competition on the calendar.

- **Rules:** Score with Pranks: 100 for a flop, 40 for a blocked one, 150 for revenge. Fifty simulated rivals share your table.
- **Duration:** 48 h · **From page:** 10 · **Token:** Jests
- **Earned by:** prank_done × 40 × Pressure; prank_success × 60 × Pressure; revenge_done × 50 × Pressure
- **Params:** `{"participants":50,"scoreModel":{"medianShareOfPlayerPace":0.72,"spreadSigma":0.55,"nightSlowdown":0.35,"newPlayerInkPerDay":300,"note":"Each rival gets a final target = medianShare x the player’s expected score for the event (mean Ink use of the last 7 days x token rate) x a lognormal factor with sigma 0.55, fixed by the event seed. The score then grows along a day curve. Targets never react to what the player does during the event. With less than 3 days of history use newPlayerInkPerDay."},"pointsRule":"A flop scores 100 in total and a blocked Prank 40.","ranks":[{"from":1,"to":1,"rewards":[{"type":"energy","amount":150},{"type":"coins","cu":2500},{"type":"chest","chestId":"chest_trunk"}]},{"from":2,"to":3,"rewards":[{"type":"energy","amount":98},{"type":"coins","cu":1625},{"type":"chest","chestId":"chest_hatbox"}]},{"from":4,"to":10,"rewards":[{"type":"energy","amount":60},{"type":"coins","cu":1000},{"type":"chest","chestId":"chest_parcel"}]},{"from":11,"to":25,"rewards":[{"type":"energy","amount":30},{"type":"chest","chestId":"chest_envelope"}]},{"from":26,"to":50,"rewards":[{"type":"energy","amount":10}]}]}`
- **Ladder (10 steps):** 270 → 130 CU; 760 → 10 Ink; 1,400 → 180 CU; 2,150 → Plain Envelope; 3,000 → 16 Ink; 3,950 → 260 CU; 5,000 → 1 Paperweight; 6,100 → Brown Parcel; 7,300 → 330 CU; 8,500 → 24 Ink
- **UI:** accent #FF4F5E. Banner: A league table climbing a hillside, folded planes looping between the rungs, a tiny trophy wearing a moustache. Icon: A red trophy with a paper moustache.

#### Quiet Paws Cup — `evt_quiet_paws`
*Do not wake the referee.* Nerves and stealth.

- **Rules:** Score with Flap Capers: 80 for each one, 80 more for finding the Mother Lode and 60 more for a clean getaway.
- **Duration:** 48 h · **From page:** 10 · **Token:** Tiptoes
- **Earned by:** caper_done × 80 × Pressure; mother_lode × 80 × Pressure; caper_clean × 60 × Pressure
- **Params:** `{"participants":50,"scoreModel":{"medianShareOfPlayerPace":0.72,"spreadSigma":0.55,"nightSlowdown":0.35,"newPlayerInkPerDay":300,"note":"Each rival gets a final target = medianShare x the player’s expected score for the event (mean Ink use of the last 7 days x token rate) x a lognormal factor with sigma 0.55, fixed by the event seed. The score then grows along a day curve. Targets never react to what the player does during the event. With less than 3 days of history use newPlayerInkPerDay."},"ranks":[{"from":1,"to":1,"rewards":[{"type":"energy","amount":150},{"type":"coins","cu":2500},{"type":"chest","chestId":"chest_trunk"}]},{"from":2,"to":3,"rewards":[{"type":"energy","amount":98},{"type":"coins","cu":1625},{"type":"chest","chestId":"chest_hatbox"}]},{"from":4,"to":10,"rewards":[{"type":"energy","amount":60},{"type":"coins","cu":1000},{"type":"chest","chestId":"chest_parcel"}]},{"from":11,"to":25,"rewards":[{"type":"energy","amount":30},{"type":"chest","chestId":"chest_envelope"}]},{"from":26,"to":50,"rewards":[{"type":"energy","amount":10}]}]}`
- **Ladder (10 steps):** 400 → 130 CU; 1,100 → 10 Ink; 2,050 → 180 CU; 3,150 → Plain Envelope; 4,400 → 16 Ink; 5,800 → 260 CU; 7,300 → 4 Folds; 8,900 → Brown Parcel; 10,700 → 330 CU; 12,500 → 24 Ink
- **UI:** accent #7D5BA6. Banner: A hushed stadium of tiptoeing spectators around one sleeping cat on a cushion, a trophy wrapped in a blanket. Icon: A purple paw print with a hush bubble.

#### Ink Derby — `evt_ink_derby`
*One drop, one point.* One rule, one day.

- **Rules:** One point for every Ink you spend. Simple, fast and slightly splashy.
- **Duration:** 24 h · **From page:** 10 · **Token:** Splashes
- **Earned by:** ink_spent × 1
- **Params:** `{"participants":50,"scoreModel":{"medianShareOfPlayerPace":0.72,"spreadSigma":0.55,"nightSlowdown":0.35,"newPlayerInkPerDay":300,"note":"Each rival gets a final target = medianShare x the player’s expected score for the event (mean Ink use of the last 7 days x token rate) x a lognormal factor with sigma 0.55, fixed by the event seed. The score then grows along a day curve. Targets never react to what the player does during the event. With less than 3 days of history use newPlayerInkPerDay."},"ranks":[{"from":1,"to":1,"rewards":[{"type":"energy","amount":110},{"type":"coins","cu":1800},{"type":"chest","chestId":"chest_hatbox"}]},{"from":2,"to":3,"rewards":[{"type":"energy","amount":72},{"type":"coins","cu":1170},{"type":"chest","chestId":"chest_hatbox"}]},{"from":4,"to":10,"rewards":[{"type":"energy","amount":44},{"type":"coins","cu":720},{"type":"chest","chestId":"chest_parcel"}]},{"from":11,"to":25,"rewards":[{"type":"energy","amount":22},{"type":"chest","chestId":"chest_envelope"}]},{"from":26,"to":50,"rewards":[{"type":"energy","amount":10}]}]}`
- **Ladder (6 steps):** 50 → 230 CU; 130 → 13 Ink; 250 → 380 CU; 380 → Plain Envelope; 530 → 22 Ink; 700 → Brown Parcel
- **UI:** accent #2F6FDE. Banner: Six ink drops with tiny numbered saddlecloths racing along a curling ribbon track. Icon: A blue ink drop wearing racing goggles.

### Club (2)

Shared goal with the simulated Book Club.

#### Chapter Challenge — `evt_chapter_challenge`
*Read together, build together.* Others help while you are away.

- **Rules:** Your Book Club shares one goal. Every Ink you spend adds 1 point, every page you finish adds 100. Club members add theirs.
- **Duration:** 72 h · **From page:** 10 · **Token:** Bookworm Points
- **Earned by:** ink_spent × 1; page_complete × 100
- **Params:** `{"clubGoal":"The last milestone, 12,000 points. The 19 simulated members add about 10,500 points over 72 hours; the player closes the gap.","memberModel":"social.json clubs.memberActivity","milestonesAreClubWide":true}`
- **Ladder (6 steps):** 1,650 → 450 CU; 3,600 → Plain Envelope; 5,600 → 100 Ink; 7,700 → Brown Parcel; 9,800 → 1,050 CU; 12,000 → Club Hamper
- **UI:** accent #C77DFF. Banner: A huge open book used as a community table, many small lamps and cups around it, a progress bookmark. Icon: An open purple book with a lamp.

#### The Great Paper Quilt — `evt_paper_quilt`
*Everyone sews one corner.* You choose where your patch goes.

- **Rules:** The club fills a 6 x 6 quilt. Finishing a Foldling gives you 1 patch to place anywhere; members place theirs too. Finished rows, columns and the whole quilt pay everyone.
- **Duration:** 72 h · **From page:** 12 · **Token:** Patches
- **Earned by:** foldling_done × 1
- **Params:** `{"grid":[6,6],"memberPatchesTotal":26,"lineReward":[{"type":"energy","amount":10},{"type":"coins","cu":120}],"fullQuiltReward":[{"type":"chest","chestId":"chest_hatbox"},{"type":"energy","amount":60}]}`
- **UI:** accent #EF7B9A. Banner: A sprawling patchwork quilt draped over hills, every square a different pattern, needles parked like flagpoles. Icon: A patchwork square with a needle.

### Login (2)

Rewards for showing up.

#### Seven Letters — `evt_seven_letters`
*One envelope a day keeps the gloom away.* A reason to peek in, with no penalty.

- **Rules:** Open one letter on each day you visit during the week. The seventh is thick.
- **Duration:** 168 h · **From page:** 5
- **Params:** `{"days":[[{"type":"coins","cu":120}],[{"type":"energy","amount":20}],[{"type":"chest","chestId":"chest_envelope"}],[{"type":"companion_food","foodId":"food_tart","amount":2}],[{"type":"energy","amount":35}],[{"type":"chest","chestId":"chest_parcel"}],[{"type":"chest","chestId":"chest_hatbox"},{"type":"energy","amount":50}]],"missedDayRule":"Letters wait in order. A missed day costs nothing but time; the week simply ends."}`
- **UI:** accent #4DB6AC. Banner: Seven sealed envelopes hanging on a washing line, each a little bigger than the last. Icon: A teal envelope with a wax seal.

#### Candle Streak — `evt_candle_streak`
*Keep the little flame going.* Two Errands keep a small flame alive.

- **Rules:** Complete 2 errands a day to keep the candle lit. Each lit day doubles the glow of the final gift.
- **Duration:** 96 h · **From page:** 7
- **Params:** `{"errandsPerDay":2,"dayRewards":[[{"type":"coins","cu":100}],[{"type":"energy","amount":20}],[{"type":"coins","cu":250}],[{"type":"energy","amount":40}]],"finalByLitDays":{"1":[{"type":"chest","chestId":"chest_envelope"}],"2":[{"type":"chest","chestId":"chest_parcel"}],"3":[{"type":"chest","chestId":"chest_hatbox"}],"4":[{"type":"chest","chestId":"chest_trunk"}]}}`
- **UI:** accent #FFCB77. Banner: A single brave candle on a windowsill with four growing halos of light. Icon: A cream candle with a round glow.

### Pass (1)

The Library Card season pass.

#### Library Card — `evt_library_card`
*Overdue is a state of mind.* A long shelf of steady gifts.

- **Rules:** Errands give Reading Points. Every 100 points opens one shelf with a free gift, and a second gift for Gold Library Card holders. The Gold Card is a TEST MODE purchase in this version.
- **Duration:** 672 h · **From page:** 12 · **Token:** Reading Points
- **Earned by:** errand_done × 25; milestone_claimed × 4; login_day × 20
- **Params:** `{"premiumProductId":"pass_gold","tiers":40,"pointsPerTier":100,"bonusTier":{"afterTier":40,"everyPoints":200,"rewards":[{"type":"coins","cu":300}]}}`
- **Ladder:** 40 shelves, one per 100 Reading Points. Full free and Gold lists are in section 8.
- **UI:** accent #1F7A8C. Banner: A towering library with ladders on wheels, forty glowing shelves and a cozy reading chair in the middle. Icon: A teal library card with a gold corner.

### Boss (2)

A cooperative struggle with a big friendly problem.

#### Crumple’s Tantrum — `evt_crumple_tantrum`
*He just needs a minute and a biscuit.* You win by being kind.

- **Rules:** Crumple has grown to the size of a hill and is sulking on the Atlas. Every press, Prank and Foldling earns Kind Words. Each layer you smooth out reveals a calmer Crumple.
- **Duration:** 48 h · **From page:** 8 · **Token:** Kind Words
- **Earned by:** press × 2 × Pressure; prank_done × 15 × Pressure; foldling_done × 40
- **Params:** `{"layers":5,"layerNames":["Furious","Huffy","Sulky","Sniffly","Cuddly"],"stepsPerLayer":3}`
- **Ladder (15 steps):** 130 → 260 CU; 370 → 30 Ink; 670 → Plain Envelope; 1,050 → 370 CU; 1,450 → 40 Ink; 1,900 → Brown Parcel; 2,400 → 470 CU; 2,900 → 1 Paperweight; 3,500 → Plain Envelope; 4,100 → 58 Ink; 4,700 → 610 CU; 5,400 → Brown Parcel; 6,100 → 680 CU; 6,800 → 72 Ink; 7,500 → Hatbox + cosmetic doodle_hugged_crumple
- **UI:** accent #F25F5C. Banner: A hill-sized scowling white ball sitting on a tiny town with arms crossed, villagers offering biscuits. Icon: A grumpy white ball with a heart above it.

#### The Ink Tide — `evt_ink_tide`
*Grab a bucket, everybody.* A bucket chain with neighbors.

- **Rules:** A slow violet wave is creeping across the page. You and 11 simulated neighbors bail it out with Paperweights, Leaves and Suns. Push it behind the margin before time runs out; even a partial win keeps every reward reached.
- **Duration:** 48 h · **From page:** 10 · **Token:** Buckets
- **Earned by:** land_weight × 6 × Pressure; land_leaf × 2 × Pressure; land_sun × 4 × Pressure
- **Params:** `{"neighbors":11,"neighborShare":"Each neighbor finishes between 0.4 and 1.1 of the ladder’s last step, fixed by seed","milestonesArePersonal":true,"groupReward":{"ifTotalAtLeast":"8 x the last step","rewards":[{"type":"chest","chestId":"chest_parcel"},{"type":"energy","amount":40}]}}`
- **Ladder (15 steps):** 110 → 190 CU; 310 → 26 Ink; 570 → 2 Ginger Crumb; 870 → 270 CU; 1,200 → Plain Envelope; 1,600 → 38 Ink; 2,000 → 350 CU; 2,450 → 1 Paperweight; 2,950 → 400 CU; 3,450 → Brown Parcel; 3,950 → 53 Ink; 4,550 → 470 CU; 5,100 → Plain Envelope; 5,700 → 520 CU + 63 Ink; 6,300 → Hatbox
- **UI:** accent #4338CA. Banner: A smiling violet wave rolling toward a tiny village, a long line of animals passing buckets hand to hand. Icon: A violet wave with a bucket.

### Minigame (9)

A side game with its own scene.

#### Snail Mail Route — `evt_snail_route`
*Arrives when it arrives.* You choose the number, so every good landing feels clever.

- **Rules:** Help Dash, a very determined snail, deliver letters around a looping garden path. Each play shows two step cards; pick one and Dash slides that far. Plan ahead to land on doorsteps and avoid puddles.
- **Duration:** 72 h · **From page:** 6 · **Token:** Deliveries
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 20 → 220 CU; 45 → 35 Ink; 75 → Plain Envelope; 110 → 290 CU; 140 → 2 Ginger Crumb; 180 → 48 Ink; 220 → 350 CU; 270 → 1 Paperweight; 310 → Plain Envelope; 350 → Brown Parcel; 400 → 440 CU; 450 → 67 Ink; 500 → 4 Folds; 550 → 510 CU; 600 → Plain Envelope; 650 → 80 Ink; 710 → 1 Jam Tart; 760 → 590 CU; 820 → Brown Parcel; 870 → Hatbox
- **UI:** accent #86B049. Banner: A determined snail with a mail bag on a looping garden path, tiny doorsteps and mailboxes between lettuces. Icon: A green snail shell with an envelope.

#### Shadow Match — `evt_shadow_match`
*It is behind you.* The shadow always turns out to be something silly.

- **Rules:** Shapes step behind the lantern sheet and you find their shadow. Three rounds, each with more shadows and less time.
- **Duration:** 72 h · **From page:** 6 · **Token:** Shadows
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 35 → 220 CU; 85 → 35 Ink; 150 → Plain Envelope; 210 → 290 CU; 280 → 2 Ginger Crumb; 360 → 48 Ink; 440 → 350 CU; 520 → 1 Paperweight; 610 → Plain Envelope; 690 → Brown Parcel; 790 → 440 CU; 880 → 67 Ink; 980 → 4 Folds; 1,100 → 510 CU; 1,200 → Plain Envelope; 1,300 → 80 Ink; 1,400 → 1 Jam Tart; 1,500 → 590 CU; 1,600 → Brown Parcel; 1,700 → Hatbox
- **UI:** accent #5C4B99. Banner: A glowing lantern sheet with twelve playful animal shadows, silhouettes of teapots and cranes among them. Icon: A dark crane shadow on an amber circle.

#### Beanstalk Dare — `evt_beanstalk_dare`
*One more leaf. What could go wrong?.* You set your own level of brave.

- **Rules:** Climb from leaf to leaf. Each step picks left or right, and one side may be droopy. Climb down any time to keep everything, or risk one more leaf.
- **Duration:** 72 h · **From page:** 6 · **Token:** Leaves
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 25 → 220 CU; 65 → 35 Ink; 110 → Plain Envelope; 160 → 290 CU; 210 → 2 Ginger Crumb; 270 → 48 Ink; 330 → 350 CU; 390 → 1 Paperweight; 460 → Plain Envelope; 520 → Brown Parcel; 590 → 440 CU; 670 → 67 Ink; 740 → 4 Folds; 810 → 510 CU; 890 → Plain Envelope; 970 → 80 Ink; 1,050 → 1 Jam Tart; 1,150 → 590 CU; 1,200 → Brown Parcel; 1,300 → Hatbox
- **UI:** accent #4CAF50. Banner: A colossal beanstalk curling into pink clouds, leaves like platforms, a pangolin in climbing boots looking up. Icon: A curling green beanstalk leaf with an up arrow.

#### Moon Pond — `evt_moon_pond`
*The moon is bait, the fish are stars.* Quiet, precise, and the fish look pleased to meet you.

- **Rules:** Drop the line when the swinging lantern crosses the glowing ring, then hold and release to keep the tension gentle. Star-fish come in many sizes.
- **Duration:** 72 h · **From page:** 6 · **Token:** Star Fish
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 25 → 220 CU; 65 → 35 Ink; 110 → Plain Envelope; 160 → 290 CU; 210 → 2 Ginger Crumb; 270 → 48 Ink; 330 → 350 CU; 390 → 1 Paperweight; 460 → Plain Envelope; 520 → Brown Parcel; 590 → 440 CU; 670 → 67 Ink; 740 → 4 Folds; 810 → 510 CU; 890 → Plain Envelope; 970 → 80 Ink; 1,050 → 1 Jam Tart; 1,150 → 590 CU; 1,200 → Brown Parcel; 1,300 → Hatbox
- **UI:** accent #2E5EAA. Banner: A still midnight pond reflecting a huge moon, glowing star-shaped fish below, a small rowboat with a lantern. Icon: A glowing blue star fish under a moon.

#### The Torn Map — `evt_torn_map`
*X marks several spots.* Every footprint number is a small, solvable secret.

- **Rules:** A map has been torn into 25 pieces and laid face down. Turn pieces, read the footprints, and find three treasures before the lantern oil runs out.
- **Duration:** 72 h · **From page:** 6 · **Token:** Map Scraps
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 50 → 220 CU; 120 → 35 Ink; 200 → Plain Envelope; 290 → 290 CU; 390 → 2 Ginger Crumb; 490 → 48 Ink; 600 → 350 CU; 720 → 1 Paperweight; 830 → Plain Envelope; 960 → Brown Parcel; 1,100 → 440 CU; 1,200 → 67 Ink; 1,350 → 4 Folds; 1,500 → 510 CU; 1,600 → Plain Envelope; 1,750 → 80 Ink; 1,900 → 1 Jam Tart; 2,050 → 590 CU; 2,200 → Brown Parcel; 2,350 → Hatbox
- **UI:** accent #B5893B. Banner: A torn treasure map laid on a wooden table, some pieces face down, dotted footprints leading off the edge. Icon: A torn map corner with a red cross.

#### Button Box — `evt_button_box`
*Two odd buttons make one good one.* Tidying up has never clicked so nicely.

- **Rules:** Slide matching buttons together to make bigger, fancier ones. Fill the tailor’s orders before the box is full.
- **Duration:** 72 h · **From page:** 6 · **Token:** Stitches
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 20 → 220 CU; 45 → 35 Ink; 75 → Plain Envelope; 110 → 290 CU; 150 → 2 Ginger Crumb; 190 → 48 Ink; 230 → 350 CU; 280 → 1 Paperweight; 320 → Plain Envelope; 370 → Brown Parcel; 420 → 440 CU; 470 → 67 Ink; 520 → 4 Folds; 570 → 510 CU; 630 → Plain Envelope; 680 → 80 Ink; 740 → 1 Jam Tart; 800 → 590 CU; 850 → Brown Parcel; 910 → Hatbox
- **UI:** accent #E26D9F. Banner: An open tin sewing box overflowing with shiny buttons sorted by size, a mouse tailor holding an order slip. Icon: Two pink buttons merging into one gold button.

#### Marble Gutter — `evt_marble_gutter`
*Gravity does the paperwork.* You build the luck before you drop it.

- **Rules:** Flip the little paddles, then drop the marble through the rain gutters. Aim it into the cup that fills your row.
- **Duration:** 72 h · **From page:** 6 · **Token:** Marbles
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 30 → 220 CU; 70 → 35 Ink; 120 → Plain Envelope; 170 → 290 CU; 230 → 2 Ginger Crumb; 290 → 48 Ink; 360 → 350 CU; 430 → 1 Paperweight; 500 → Plain Envelope; 570 → Brown Parcel; 650 → 440 CU; 720 → 67 Ink; 800 → 4 Folds; 880 → 510 CU; 970 → Plain Envelope; 1,050 → 80 Ink; 1,150 → 1 Jam Tart; 1,250 → 590 CU; 1,300 → Brown Parcel; 1,400 → Hatbox
- **UI:** accent #3FA7D6. Banner: A wall of crisscrossing copper rain gutters and little paddles, one shiny marble about to fall, cups below. Icon: A blue marble on a copper gutter.

#### Bubble Wrap Break — `evt_bubble_break`
*You were going to pop it anyway.* It is bubble wrap. You already know.

- **Rules:** Twelve seconds, one sheet of bubble wrap. Pop a bubble and every touching bubble of the same color goes with it.
- **Duration:** 72 h · **From page:** 6 · **Token:** Pops
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 30 → 220 CU; 75 → 35 Ink; 130 → Plain Envelope; 180 → 290 CU; 240 → 2 Ginger Crumb; 310 → 48 Ink; 380 → 350 CU; 450 → 1 Paperweight; 520 → Plain Envelope; 600 → Brown Parcel; 680 → 440 CU; 760 → 67 Ink; 850 → 4 Folds; 930 → 510 CU; 1,000 → Plain Envelope; 1,100 → 80 Ink; 1,200 → 1 Jam Tart; 1,300 → 590 CU; 1,400 → Brown Parcel; 1,500 → Hatbox
- **UI:** accent #36C5B0. Banner: A sheet of rainbow bubble wrap stretched over a hill like a picnic blanket, some bubbles mid-pop. Icon: A teal bubble popping into stars.

#### Soufflé Stack — `evt_souffle_stack`
*Do not slam the oven door.* A wobbly tower and one held breath.

- **Rules:** Golden layers swing above the plate. Tap to drop each one. Overhang is trimmed, perfect drops puff the tower back up.
- **Duration:** 72 h · **From page:** 6 · **Token:** Layers
- **Earned by:** minigame_score × 1
- **Ladder (20 steps):** 35 → 220 CU; 90 → 35 Ink; 150 → Plain Envelope; 220 → 290 CU; 290 → 2 Ginger Crumb; 370 → 48 Ink; 450 → 350 CU; 530 → 1 Paperweight; 620 → Plain Envelope; 710 → Brown Parcel; 800 → 440 CU; 900 → 67 Ink; 1,000 → 4 Folds; 1,100 → 510 CU; 1,200 → Plain Envelope; 1,300 → 80 Ink; 1,400 → 1 Jam Tart; 1,500 → 590 CU; 1,650 → Brown Parcel; 1,750 → Hatbox
- **UI:** accent #F4A259. Banner: A wobbling tower of golden layers on a tiny plate reaching the kitchen ceiling, a chef’s hat on top. Icon: A tall golden stack on a blue plate.

## 3. Minigames in full

**Shared rules.** 3 free plays per day, 1 more play for every 40 Ink used, up to 30 stored. A play that is interrupted counts as finished with the score reached so far and is never lost. Score fills the event ladder; direct rewards are paid after each play. Plays cannot be bought. With Reduce Motion on, timing games run 30% slower.

### Snail Mail Route — `mg_snail_route`
**Family:** board/path movement · **Length:** about 8 s · **Average score:** 23

*Why it is fun:* You choose the number, so every good landing feels clever.

**Scene:** A looping garden path of 24 stones seen from above at an angle, vegetable patches inside the loop, a watering can that tips when a lap is finished.
**Controls:** Tap one of two step cards.

1. The path has 24 spaces and loops. Dash keeps the position between plays.
2. Each play draws two different step cards from 1, 2, 3, 4, 5, 6 with equal chance; the player picks one.
3. The space landed on resolves once. Passing the Gate gives the lap reward.
4. Puddle: the next play offers only one card. Slide: move 3 more spaces and resolve the new space.
5. If both cards lead to puddles, the snail gets a tiny umbrella and the puddle does nothing.

**Params:** `{"spaces":["gate","foil","foil","doorstep","puddle","foil","ink","slide","foil","doorstep","foil","puddle","foil","parcel","foil","doorstep","puddle","ink","foil","slide","doorstep","foil","puddle","doorstep"],"cards":[1,2,3,4,5,6],"spaceEffects":{"gate":{"score":20,"rewards":[{"type":"coins","cu":60}]},"foil":{"score":10,"rewards":[{"type":"coins","cu":30}]},"doorstep":{"score":30,"rewards":[{"type":"coins","cu":45}]},"ink":{"score":10,"rewards":[{"type":"energy","amount":4}]},"parcel":{"score":15,"rewards":[{"type":"chest","chestId":"chest_envelope"}]},"puddle":{"score":5,"rewards":[]},"slide":{"score":10,"move":3,"rewards":[]}},"lap":{"score":25,"rewards":[{"type":"coins","cu":80},{"type":"energy","amount":5}]}}`

### Shadow Match — `mg_shadow_match`
**Family:** match/pick · **Length:** about 20 s · **Average score:** 45

*Why it is fun:* The shadow always turns out to be something silly.

**Scene:** A small stage with a lantern-lit sheet; the object hangs on a string in front, shadows appear on the sheet.
**Controls:** Tap the matching shadow.

1. Each play has 3 rounds with 4, 6 and 8 shadows.
2. Time per round: 8, 8 and 7 seconds. Time running out counts as a miss.
3. One shadow is exact. Decoys are mirrored, missing a part, or a different object.
4. Each object is drawn from the motif list in content/vocab.json and rotated 0, 90, 180 or 270 degrees in round 3.
5. A miss ends nothing: the play always goes through all 3 rounds.

**Reward per play:** 0+ points: 15 CU; 10+ points: 30 CU; 25+ points: 50 CU; 50+ points: 70 CU + 1 Ink

**Params:** `{"rounds":[{"shadows":4,"seconds":8,"score":10},{"shadows":6,"seconds":8,"score":15},{"shadows":8,"seconds":7,"score":25}],"speedBonusMaxPerRound":5}`

### Beanstalk Dare — `mg_beanstalk_dare`
**Family:** push-your-luck climb · **Length:** about 20 s · **Average score:** 34

*Why it is fun:* You set your own level of brave.

**Scene:** A tall scrolling beanstalk with pairs of leaves; clouds, kites and finally a giant’s teacup pass by.
**Controls:** Tap the left or right leaf, or tap Climb Down.

1. There are 10 heights. At each height the player picks left or right.
2. The chance that the picked leaf holds is the same for both sides and is shown as a leaf meter.
3. A droopy leaf is a soft slide back to the ground on a petal: the player keeps 40% of the score and Foil, rounded up.
4. Climbing down keeps 100%.
5. Reaching height 10 pays the Teacup bonus.

**Params:** `{"holdChance":[1,0.95,0.92,0.88,0.84,0.8,0.75,0.7,0.62,0.55],"scoreAtHeight":[6,13,21,30,41,54,70,90,118,160],"cuAtHeight":[10,18,28,40,54,72,95,125,165,230],"slipKeepFraction":0.4,"topBonus":[{"type":"chest","chestId":"chest_envelope"},{"type":"energy","amount":10}]}`

### Moon Pond — `mg_moon_pond`
**Family:** timing pull/fishing · **Length:** about 18 s · **Average score:** 34

*Why it is fun:* Quiet, precise, and the fish look pleased to meet you.

**Scene:** A cross-section of a night pond with 3 depth bands; fish drift across; every catch is released with a wave.
**Controls:** Tap to drop; hold to reel, release to ease.

1. The lantern swings with a 1.6 s period. Dropping inside the inner ring reaches depth 3, the middle ring depth 2, outside depth 1.
2. The fish at that depth is drawn from its table.
3. Reeling: a needle must stay in the green band for a total of 2.5 s. Holding raises it, releasing lowers it.
4. If the needle touches red twice the fish swims off and leaves a bubble worth 8 points.
5. Every fish caught for the first time is added to the Pond Journal and pays 25 CU once.

**Params:** `{"swingPeriodSec":1.6,"ringHalfWidths":{"inner":0.12,"middle":0.3},"greenBand":[0.35,0.75],"redAbove":0.95,"redBelow":0.05,"needSeconds":2.5,"fish":[{"id":"fish_pebble","name":"Pebble Star","depth":1,"weight":60,"score":15,"cu":20},{"id":"fish_button","name":"Button Star","depth":1,"weight":40,"score":20,"cu":28},{"id":"fish_ribbon","name":"Ribbon Star","depth":2,"weight":55,"score":30,"cu":40},{"id":"fish_teacup","name":"Teacup Star","depth":2,"weight":45,"score":36,"cu":48},{"id":"fish_lantern","name":"Lantern Star","depth":3,"weight":55,"score":50,"cu":65},{"id":"fish_comet","name":"Comet Star","depth":3,"weight":35,"score":65,"cu":85},{"id":"fish_moon","name":"The Moon Itself","depth":3,"weight":10,"score":120,"cu":180}],"escapeScore":8}`

### The Torn Map — `mg_torn_map`
**Family:** map exploration · **Length:** about 30 s · **Average score:** 62

*Why it is fun:* Every footprint number is a small, solvable secret.

**Scene:** A 5 x 5 grid of torn map pieces on a desk with a lantern whose flame shrinks as oil is used.
**Controls:** Tap a piece to turn it.

1. Each play deals a new 5 x 5 map with 3 treasures, 3 oil cans and 19 footprints.
2. Each turned piece uses 1 oil. The lantern starts with 7 oil. An oil can gives 2 back.
3. A footprint piece shows the number of steps to the nearest hidden treasure, counted up, down, left and right.
4. Finding all 3 treasures ends the play early and pays 6 points per unused oil.

**Reward per play:** 0+ points: 20 CU; 20+ points: 40 CU; 40+ points: 65 CU; 75+ points: 90 CU + 1 Ink

**Params:** `{"grid":[5,5],"treasures":3,"oilCans":3,"startOil":7,"oilPerCan":2,"scorePerTreasure":20,"scorePerUnusedOil":6,"allFoundBonus":15}`

### Button Box — `mg_button_box`
**Family:** merge · **Length:** about 25 s · **Average score:** 24

*Why it is fun:* Tidying up has never clicked so nicely.

**Scene:** A round-cornered tin box with a 4 x 5 grid; three order slips are clipped to the lid.
**Controls:** Drag a button onto an equal one.

1. The grid is 4 x 5 and is kept for the whole event.
2. Each play adds 3 buttons to random free cells: level 1 with 75% chance, level 2 with 25%.
3. Two equal buttons merge into the next level, up to level 8. Merging is free and unlimited.
4. Three orders are open at once, each asking for one button of level 3 to 7. Filling an order removes the button and pays.
5. If the grid is full and nothing matches, the mouse takes the lowest button away for 2 points each. The box can never get stuck.

**Params:** `{"grid":[4,5],"spawnPerPlay":3,"spawnLevels":{"1":0.75,"2":0.25},"maxLevel":8,"mergeScore":{"2":1,"3":2,"4":4,"5":8,"6":16,"7":32,"8":64},"orders":[{"level":3,"weight":30,"score":15,"rewards":[{"type":"coins","cu":45}]},{"level":4,"weight":30,"score":34,"rewards":[{"type":"coins","cu":100}]},{"level":5,"weight":22,"score":75,"rewards":[{"type":"coins","cu":210},{"type":"energy","amount":5}]},{"level":6,"weight":12,"score":160,"rewards":[{"type":"coins","cu":440},{"type":"energy","amount":12}]},{"level":7,"weight":6,"score":340,"rewards":[{"type":"chest","chestId":"chest_hatbox"},{"type":"energy","amount":25}]}],"openOrders":3}`

### Marble Gutter — `mg_marble_gutter`
**Family:** peg drop · **Length:** about 14 s · **Average score:** 37

*Why it is fun:* You build the luck before you drop it.

**Scene:** A copper gutter wall with 5 rows of paddles and 6 cups; rainwater trickles and shows the likely path.
**Controls:** Tap paddles to flip them, tap the marble to drop.

1. There are 5 rows of paddles. Every paddle leans left or right, and the marble follows it.
2. The starting leans are random. The player may flip up to 3 paddles before the drop.
3. Row 5 is slippery: it ignores its lean 20% of the time.
4. Cups left to right pay 10, 25, 15, 40, 15, 25 points.
5. Filling all 6 cups during the event pays the Full Row bonus and empties them.

**Params:** `{"rows":5,"maxFlips":3,"slipChanceLastRow":0.2,"cups":[{"score":10,"rewards":[{"type":"coins","cu":20}]},{"score":25,"rewards":[{"type":"coins","cu":45}]},{"score":15,"rewards":[{"type":"energy","amount":3}]},{"score":40,"rewards":[{"type":"coins","cu":80}]},{"score":15,"rewards":[{"type":"energy","amount":3}]},{"score":25,"rewards":[{"type":"coins","cu":45}]}],"fullRowBonus":{"score":60,"rewards":[{"type":"chest","chestId":"chest_parcel"}]},"geometry":"Row r has r paddles for r = 1 to 5. Marble column starts at 0; a right lean adds 1, a left lean adds 0. The final column 0 to 5 is the cup."}`

### Bubble Wrap Break — `mg_bubble_break`
**Family:** target pop · **Length:** about 15 s · **Average score:** 39

*Why it is fun:* It is bubble wrap. You already know.

**Scene:** A close view of a 6 x 8 bubble wrap sheet with soft shine; popped bubbles stay flat and grin.
**Controls:** Tap bubbles.

1. The sheet has 6 columns and 8 rows in 4 colors, each marked with its own shape.
2. A tap pops the whole connected group of that color, joined by sides.
3. A group of n bubbles scores n points, plus 1 point for every bubble above 3.
4. One golden bubble per sheet adds 3 seconds.
5. Clearing the whole sheet pays 20 points and ends the play.

**Reward per play:** 0+ points: 20 CU; 28+ points: 40 CU; 42+ points: 60 CU; 60+ points: 85 CU + 2 Ink

**Params:** `{"grid":[6,8],"colors":[{"id":"coral","shape":"circle"},{"id":"teal","shape":"star"},{"id":"gold","shape":"triangle"},{"id":"violet","shape":"square"}],"seconds":12,"goldenBubbles":1,"goldenBonusSeconds":3,"extraPointAbove":3,"clearBonus":20}`

### Soufflé Stack — `mg_souffle_stack`
**Family:** timing pull (our own variant) · **Length:** about 25 s · **Average score:** 46

*Why it is fun:* A wobbly tower and one held breath.

**Scene:** A warm kitchen seen from the side; the camera climbs past shelves, the window, the roof, the clouds.
**Controls:** Tap to drop.

1. Layers swing left and right, starting at 2.2 s per swing and speeding up by 4% each layer, down to 1.1 s.
2. The part that hangs over is trimmed. A drop within 4% of the center is perfect: nothing is trimmed and the layer regrows 5% width.
3. A drop that misses completely ends the play with a soft flop and a puff of sugar.
4. The play also ends at 30 layers with the Chef’s Hat bonus.

**Reward per play:** 0+ points: 15 CU; 20+ points: 35 CU; 45+ points: 60 CU; 80+ points: 95 CU + 3 Ink

**Params:** `{"startWidth":0.5,"startPeriodSec":2.2,"speedUpPerLayer":0.04,"minPeriodSec":1.1,"perfectTolerance":0.04,"perfectRegrow":0.05,"scorePerLayer":3,"scorePerPerfect":2,"maxLayers":30,"topBonus":{"score":40,"rewards":[{"type":"chest","chestId":"chest_parcel"}]}}`

## 4. Weekly rhythm

Monday 08:00 UTC is the start of the week. `weekIndex = floor((now − 2026-01-05T08:00:00Z) / 7 days)`. Each slot uses `rotation[weekIndex mod rotation.length]`.

| Slot | Starts (UTC) | Length | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 | Week 6 | Week 7 | Week 8 |
|---|---|---|---|---|---|---|---|---|---|---|
| main_a | Mon 08:00 | 48 h | Lantern Trail | Comet Post | Button Hunt | The Big Kettle | Comet Post | Lantern Trail | The Big Kettle | Button Hunt |
| main_b | Wed 08:00 | 48 h | Button Hunt | The Big Kettle | Lantern Trail | Comet Post | The Big Kettle | Button Hunt | Comet Post | Lantern Trail |
| main_weekend | Fri 08:00 | 72 h | Snail Mail Route | Bubble Wrap Break | Shadow Match | Beanstalk Dare | Moon Pond | The Torn Map | Button Box | Marble Gutter |
| side_mon | Mon 08:00 | 24 h | Half-Set Glue | Parcel Market | First-Class Day | Companion Picnic | Half-Set Glue | Scrap Fair | Parcel Market | Golden Post |
| side_tue | Tue 08:00 | 48 h | Crisp Contest | Album Sprint | Grand Opening | Best in Show | Crisp Contest | Grand Opening | Album Sprint | Best in Show |
| side_thu | Thu 08:00 | 24 h | First-Class Day | Build Relay | Parcel Market | Half-Set Glue | Build Relay | First-Class Day | Companion Picnic | Build Relay |
| side_weekend | Fri 08:00 | 48 or 72 h | Prank League | Crumple’s Tantrum | Chapter Challenge | Quiet Paws Cup | The Ink Tide | The Great Paper Quilt | Prank League | Quiet Paws Cup |
| side_sun | Sun 08:00 | 24 h | Ink Derby | Golden Post | – | Half-Set Glue | Ink Derby | – | Scrap Fair | Ink Derby |
| login | Mon 08:00 | 168 h | Seven Letters | – | – | – | Seven Letters | – | – | – |
| login_mid | Tue 08:00 | 96 h | – | – | Candle Streak | – | – | – | Candle Streak | – |

The minigame rotation has 9 entries: Snail Mail Route, Bubble Wrap Break, Shadow Match, Beanstalk Dare, Moon Pond, The Torn Map, Button Box, Marble Gutter, Soufflé Stack. Together with the 8-week slots the full pattern repeats after 72 weeks.

**Daily boosts.** Two 4-hour windows every day, starting at 10:00 and 18:00 UTC. Event = `list[mod(3 * dayIndex + windowNumber, 7)], where dayIndex = floor((now - 2026-01-05T00:00:00Z) / 86400) and windowNumber is 0 or 1` with the list Mischief Hour, Gilded Hour, Loose Flaps, Confetti Weather, Crease Fever, Leaky Inkwell, Topsy Evening.

**Checked by script over 72 weeks, hour by hour:** at least 2 and at most 4 events at any time, never two token tracks, a minigame live every weekend. The validator repeats this check.

## 5. Twelve-month calendar

The tables show 2026 by week. Other years follow from the same formula; seasonal skins return on the same dates every year.

**January**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 01-05 | Lantern Trail → Button Hunt | Snail Mail Route | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | Fresh Page, Frost Fair | First Edition / The Opening Chapter |
| 01-12 | Comet Post → The Big Kettle | Bubble Wrap Break | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | Frost Fair | First Edition / The Opening Chapter |
| 01-19 | Button Hunt → Lantern Trail | Shadow Match | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Frost Fair | First Edition / The Opening Chapter |
| 01-26 | The Big Kettle → Comet Post | Beanstalk Dare | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Frost Fair | First Edition / The Opening Chapter |

**February**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 02-02 | Comet Post → The Big Kettle | Moon Pond | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | Pen Pal Week | First Edition / Letters and Lace |
| 02-09 | Lantern Trail → Button Hunt | The Torn Map | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | Pen Pal Week | First Edition / Letters and Lace |
| 02-16 | The Big Kettle → Comet Post | Button Box | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | Pen Pal Week | First Edition / Letters and Lace |
| 02-23 | Button Hunt → Lantern Trail | Marble Gutter | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | – | First Edition / Letters and Lace |

**March**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 03-02 | Lantern Trail → Button Hunt | Soufflé Stack | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | – | Night Post / Leaf and Ladder |
| 03-09 | Comet Post → The Big Kettle | Snail Mail Route | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | Spring Bloom | Night Post / Leaf and Ladder |
| 03-16 | Button Hunt → Lantern Trail | Bubble Wrap Break | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Spring Bloom | Night Post / Leaf and Ladder |
| 03-23 | The Big Kettle → Comet Post | Shadow Match | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Spring Bloom | Night Post / Leaf and Ladder |
| 03-30 | Comet Post → The Big Kettle | Beanstalk Dare | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | Spring Bloom | Night Post / The Umbrella Edition |

**April**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 04-06 | Lantern Trail → Button Hunt | Moon Pond | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | Spring Bloom | Night Post / The Umbrella Edition |
| 04-13 | The Big Kettle → Comet Post | The Torn Map | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | – | Night Post / The Umbrella Edition |
| 04-20 | Button Hunt → Lantern Trail | Button Box | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | Puddle Days | Night Post / The Umbrella Edition |
| 04-27 | Lantern Trail → Button Hunt | Marble Gutter | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | Puddle Days | First Edition / Kites and Kettles |

**May**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 05-04 | Comet Post → The Big Kettle | Soufflé Stack | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | Puddle Days, Kite Month | First Edition / Kites and Kettles |
| 05-11 | Button Hunt → Lantern Trail | Snail Mail Route | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Kite Month | First Edition / Kites and Kettles |
| 05-18 | The Big Kettle → Comet Post | Bubble Wrap Break | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Kite Month | First Edition / Kites and Kettles |
| 05-25 | Comet Post → The Big Kettle | Shadow Match | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | Kite Month | First Edition / Salt Water Stories |

**June**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 06-01 | Lantern Trail → Button Hunt | Beanstalk Dare | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | – | First Edition / Salt Water Stories |
| 06-08 | The Big Kettle → Comet Post | Moon Pond | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | – | First Edition / Salt Water Stories |
| 06-15 | Button Hunt → Lantern Trail | The Torn Map | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | High Summer | First Edition / Salt Water Stories |
| 06-22 | Lantern Trail → Button Hunt | Button Box | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | High Summer | Night Post / The Long Afternoon |
| 06-29 | Comet Post → The Big Kettle | Marble Gutter | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | High Summer | Night Post / The Long Afternoon |

**July**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 07-06 | Button Hunt → Lantern Trail | Soufflé Stack | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | High Summer | Night Post / The Long Afternoon |
| 07-13 | The Big Kettle → Comet Post | Snail Mail Route | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | High Summer | Night Post / The Long Afternoon |
| 07-20 | Comet Post → The Big Kettle | Bubble Wrap Break | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | High Summer | Night Post / Meteor Margins |
| 07-27 | Lantern Trail → Button Hunt | Shadow Match | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | High Summer | Night Post / Meteor Margins |

**August**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 08-03 | The Big Kettle → Comet Post | Beanstalk Dare | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | Starry Nights | Night Post / Meteor Margins |
| 08-10 | Button Hunt → Lantern Trail | Moon Pond | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | Starry Nights | Night Post / Meteor Margins |
| 08-17 | Lantern Trail → Button Hunt | The Torn Map | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | Starry Nights | First Edition / Fresh Notebooks |
| 08-24 | Comet Post → The Big Kettle | Button Box | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | – | First Edition / Fresh Notebooks |
| 08-31 | Button Hunt → Lantern Trail | Marble Gutter | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Back to the Workshop | First Edition / Fresh Notebooks |

**September**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 09-07 | The Big Kettle → Comet Post | Soufflé Stack | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Back to the Workshop | First Edition / Fresh Notebooks |
| 09-14 | Comet Post → The Big Kettle | Snail Mail Route | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | Back to the Workshop, Harvest Table | First Edition / The Orchard Edition |
| 09-21 | Lantern Trail → Button Hunt | Bubble Wrap Break | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | Harvest Table | First Edition / The Orchard Edition |
| 09-28 | The Big Kettle → Comet Post | Shadow Match | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | Harvest Table | First Edition / The Orchard Edition |

**October**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 10-05 | Button Hunt → Lantern Trail | Beanstalk Dare | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | Harvest Table | First Edition / The Orchard Edition |
| 10-12 | Lantern Trail → Button Hunt | Moon Pond | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | Harvest Table, Spooky Night | Night Post / Midnight Reading |
| 10-19 | Comet Post → The Big Kettle | The Torn Map | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | Spooky Night | Night Post / Midnight Reading |
| 10-26 | Button Hunt → Lantern Trail | Button Box | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Spooky Night | Night Post / Midnight Reading |

**November**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 11-02 | The Big Kettle → Comet Post | Marble Gutter | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Spooky Night | Night Post / Midnight Reading |
| 11-09 | Comet Post → The Big Kettle | Soufflé Stack | Half-Set Glue → Crisp Contest → Build Relay | The Ink Tide → Ink Derby | Tea and Blankets | Night Post / Tea-Stained Pages |
| 11-16 | Lantern Trail → Button Hunt | Snail Mail Route | Scrap Fair → Grand Opening → First-Class Day | The Great Paper Quilt | Tea and Blankets | Night Post / Tea-Stained Pages |
| 11-23 | The Big Kettle → Comet Post | Bubble Wrap Break | Parcel Market → Album Sprint → Companion Picnic | Prank League → Scrap Fair | Tea and Blankets | Night Post / Tea-Stained Pages |
| 11-30 | Button Hunt → Lantern Trail | Shadow Match | Golden Post → Best in Show → Build Relay | Quiet Paws Cup → Ink Derby | Winter Lights | Night Post / Tea-Stained Pages |

**December**

| Monday | Tracks | Minigame | Weekday side events | Weekend side events | Season skin | Album / Library Card |
|---|---|---|---|---|---|---|
| 12-07 | Lantern Trail → Button Hunt | Beanstalk Dare | Half-Set Glue → Crisp Contest → First-Class Day | Prank League → Ink Derby | Winter Lights | First Edition / The Lamplight Edition |
| 12-14 | Comet Post → The Big Kettle | Moon Pond | Parcel Market → Album Sprint → Build Relay | Crumple’s Tantrum → Golden Post | Winter Lights | First Edition / The Lamplight Edition |
| 12-21 | Button Hunt → Lantern Trail | The Torn Map | First-Class Day → Grand Opening → Parcel Market | Chapter Challenge | Winter Lights | First Edition / The Lamplight Edition |
| 12-28 | The Big Kettle → Comet Post | Button Box | Companion Picnic → Best in Show → Half-Set Glue | Quiet Paws Cup → Half-Set Glue | Winter Lights, Fresh Page | First Edition / The Lamplight Edition |


## 6. Seasonal skins

A skin changes names, token names, banners, tint and small decorations. Rules, ladders and rewards stay identical. An event keeps the skin it started with.

| Season | Dates | Colors | Motif | Decoration | Reskinned events |
|---|---|---|---|---|---|
| Winter Lights | 12-01 to 12-29 | #16324F #E8F1F2 #F4B942 | snowflake | Strings of warm lanterns, soft snow on every panel edge, mugs steaming on the press. | Lantern Trail → **Trail of Winter Lights**; The Big Kettle → **The Cocoa Kettle**; Soufflé Stack → **Snow Cake Stack**; Seven Letters → **Seven Warm Wishes** |
| Fresh Page | 12-30 to 01-06 | #1B1B3A #F7F0D8 #FF4F79 | star | Confetti on the map, a clean white page corner turning over and over. | Comet Post → **First Wishes of the Year**; Seven Letters → **Seven Good Beginnings**; Bubble Wrap Break → **Countdown Pop** |
| Frost Fair | 01-10 to 01-31 | #BFE3F2 #FFFFFF #E4572E | penguin | Ice-blue ribbons and little skates on the event rail. | Button Hunt → **Mitten Hunt**; Snail Mail Route → **Sled Snail Route**; Ink Derby → **Skating Derby** |
| Pen Pal Week | 02-08 to 02-16 | #FFD9DA #7A1E48 #FF5D73 | letter | Envelopes with heart-shaped wax seals; postcards flutter past. | Comet Post → **Letters to Friends**; Shadow Match → **Two of a Kind**; Chapter Challenge → **The Friendship Chapter** |
| Spring Bloom | 03-15 to 04-10 | #CDEAC0 #FFF5E4 #F26CA7 | flower | Petals drift across the screen; buttons grow leaves. | Lantern Trail → **Blossom Trail**; Button Hunt → **Seed Hunt**; Beanstalk Dare → **Sweet Pea Dare** |
| Puddle Days | 04-20 to 05-05 | #A9D6E5 #FFE66D #2A6F97 | umbrella | Gentle rain behind the press, rainbow umbrellas on the rail. | The Big Kettle → **The Rain Barrel**; The Ink Tide → **The Great Puddle**; Marble Gutter → **Rain Gutter Run** |
| Kite Month | 05-10 to 05-31 | #8ECAE6 #FFFDF7 #FB8500 | kite | Kites on strings tug at the top edge of the screen. | Lantern Trail → **Trail of Kites**; Prank League → **Loop-the-Loop League**; Crisp Contest → **Kite Makers’ Contest** |
| High Summer | 06-20 to 07-31 | #FFCF56 #FFF1D0 #EF476F | sun | Sun-bleached panels, seashells on the buttons, lazy wave loops. | Button Hunt → **Seashell Hunt**; Moon Pond → **Warm Night Pond**; Soufflé Stack → **Ice Cream Stack**; Companion Picnic → **Beach Picnic** |
| Starry Nights | 08-08 to 08-20 | #14213D #E5E5E5 #FCA311 | comet | Shooting stars cross the header; panels turn deep blue. | Comet Post → **Falling Star Post**; The Torn Map → **The Star Chart**; The Great Paper Quilt → **The Constellation Quilt** |
| Back to the Workshop | 09-01 to 09-14 | #F2E8CF #386641 #BC4749 | pencil | Pencil shavings, rulers and fresh notebooks frame every panel. | Crisp Contest → **First Day Contest**; Button Hunt → **Pencil Hunt**; Button Box → **Pencil Case Tidy** |
| Harvest Table | 09-20 to 10-14 | #E09F3E #FFF3B0 #9E2A2B | pumpkin | Leaves fall, wheat sheaves lean on the press, everything smells of pie. | The Big Kettle → **The Soup Pot**; Grand Opening → **Barn Raising**; Snail Mail Route → **Pumpkin Route** |
| Spooky Night | 10-18 to 11-02 | #2D1E40 #FFB347 #7BE0AD | ghost | Friendly ghosts peek from behind panels; the press wears a pointed hat. | Lantern Trail → **Pumpkin Lantern Trail**; Quiet Paws Cup → **Tiptoe Past the Ghost**; Shadow Match → **Things That Go Boop**; Crumple’s Tantrum → **The Haunted Crumple** |
| Tea and Blankets | 11-10 to 11-28 | #C8B6A6 #F1DEC9 #8D7B68 | teacup | Knitted panel borders, steam from the Ink bottle, slow falling leaves. | The Big Kettle → **The Village Teapot**; The Great Paper Quilt → **The Blanket Project**; Companion Picnic → **Blanket Fort Picnic** |

All seasons are generic and weather- or craft-based, so they work in any culture. In the southern hemisphere the skins run on the same dates in 1.0; a hemisphere setting is listed as a later idea, not a 1.0 feature.

## 7. Album and Library Card seasons

- **Albums:** 56 days each, First Edition and Night Post alternating from the epoch.
- **Library Card:** 28 days, 13 named seasons per 52 weeks: 1 The Opening Chapter, 2 Letters and Lace, 3 Leaf and Ladder, 4 The Umbrella Edition, 5 Kites and Kettles, 6 Salt Water Stories, 7 The Long Afternoon, 8 Meteor Margins, 9 Fresh Notebooks, 10 The Orchard Edition, 11 Midnight Reading, 12 Tea-Stained Pages, 13 The Lamplight Edition.

## 8. Library Card shelves

Reading Points: 25 per Errand, 20 per day visited, 4 per event step claimed. A player who finishes all Errands on 26 of 28 days reaches shelf 40. After shelf 40 every 200 points give 300 CU. The Gold Library Card is a TEST MODE purchase; buying it late pays all reached Gold gifts at once.

| Shelf | Points | Free | Gold |
|---|---|---|---|
| 1 | 100 | 160 CU | 35 Ink |
| 2 | 200 | 12 Ink | 430 CU |
| 3 | 300 | 2 Ginger Crumb | Plain Envelope |
| 4 | 400 | 170 CU | 1 Jam Tart |
| 5 | 500 | Plain Envelope | 460 CU |
| 6 | 600 | 14 Ink | Brown Parcel |
| 7 | 700 | 180 CU | 40 Ink |
| 8 | 800 | 1 Paperweight | 40 XP |
| 9 | 900 | 14 Ink | 500 CU |
| 10 | 1,000 | Brown Parcel | Hatbox |
| 11 | 1,100 | 200 CU | 44 Ink |
| 12 | 1,200 | 15 Ink | 540 CU |
| 13 | 1,300 | 2 Ginger Crumb | Plain Envelope |
| 14 | 1,400 | 210 CU | 1 Jam Tart |
| 15 | 1,500 | Plain Envelope | 570 CU |
| 16 | 1,600 | 17 Ink | Brown Parcel |
| 17 | 1,700 | 220 CU | 49 Ink |
| 18 | 1,800 | 1 Paperweight | 40 XP |
| 19 | 1,900 | 17 Ink | 610 CU |
| 20 | 2,000 | Brown Parcel | Steamer Trunk + cosmetic frame_season |
| 21 | 2,100 | 240 CU | 53 Ink |
| 22 | 2,200 | 18 Ink | 640 CU |
| 23 | 2,300 | 2 Ginger Crumb | Plain Envelope |
| 24 | 2,400 | 250 CU | 1 Jam Tart |
| 25 | 2,500 | Plain Envelope | 670 CU |
| 26 | 2,600 | 20 Ink | Brown Parcel |
| 27 | 2,700 | 260 CU | 58 Ink |
| 28 | 2,800 | 1 Paperweight | 40 XP |
| 29 | 2,900 | 20 Ink | 710 CU |
| 30 | 3,000 | Brown Parcel | Hatbox |
| 31 | 3,100 | 280 CU | 61 Ink |
| 32 | 3,200 | 21 Ink | 750 CU |
| 33 | 3,300 | 2 Ginger Crumb | Plain Envelope |
| 34 | 3,400 | 290 CU | 1 Jam Tart |
| 35 | 3,500 | Plain Envelope | 780 CU |
| 36 | 3,600 | 23 Ink | Brown Parcel |
| 37 | 3,700 | 300 CU | 67 Ink |
| 38 | 3,800 | 1 Paperweight | 40 XP |
| 39 | 3,900 | 23 Ink | 820 CU |
| 40 | 4,000 | Steamer Trunk + 60 Ink | Curio Cabinet + 200 Ink + cosmetic press_skin_season |

## 9. Daily systems

**Fortune Folder odds**

| Prize | Chance |
|---|---|
| 15 Ink | 26% |
| 200 CU Foil | 24% |
| 25 Ink | 16% |
| 400 CU Foil | 12% |
| Brown Parcel | 10% |
| Jam Tart and 10 Ink | 6% |
| 60 Ink | 4% |
| Steamer Trunk | 2% |

Ribbon bonus for 0 to 7 ribbons: 0: nothing; 1: 2 Ink; 2: 4 Ink; 3: 6 Ink; 4: 8 Ink; 5: 10 Ink; 6: 12 Ink; 7: 15 Ink + Plain Envelope.

**Desk Calendar:** day 1: 110 CU; day 2: 10 Ink; day 3: 2 Ginger Crumb; day 4: Plain Envelope; day 5: 16 Ink; day 6: 1 Paperweight + 160 CU; day 7: Brown Parcel + 27 Ink; day 8: 180 CU; day 9: 12 Ink; day 10: 2 Ginger Crumb; day 11: Plain Envelope; day 12: 18 Ink; day 13: 1 Paperweight + 230 CU; day 14: Hatbox + 34 Ink; day 15: 250 CU; day 16: 14 Ink; day 17: 2 Ginger Crumb; day 18: Plain Envelope; day 19: 19 Ink; day 20: 1 Paperweight + 300 CU; day 21: Hatbox + 41 Ink; day 22: 320 CU; day 23: 15 Ink; day 24: 2 Ginger Crumb; day 25: Plain Envelope; day 26: 21 Ink; day 27: 1 Paperweight + 370 CU; day 28: Steamer Trunk + 100 Ink.

**Errand pool (50)**

| Id | Text | Tier | From page | Reward |
|---|---|---|---|---|
| errand_press_20 | Roll the Press 20 times | 1 | 3 | 6 Ink |
| errand_press_60 | Roll the Press 60 times | 2 | 5 | 8 Ink + 60 CU |
| errand_press_150 | Roll the Press 150 times | 3 | 12 | 12 Ink + 120 CU |
| errand_ink_50 | Use 50 Ink | 1 | 3 | 6 Ink |
| errand_ink_150 | Use 150 Ink | 2 | 8 | 8 Ink + 60 CU |
| errand_ink_300 | Use 300 Ink | 3 | 15 | 12 Ink + 120 CU |
| errand_triple_5 | Print 5 triples | 1 | 3 | 6 Ink |
| errand_triple_15 | Print 15 triples | 2 | 6 | 8 Ink + 60 CU |
| errand_triple_35 | Print 35 triples | 3 | 14 | 12 Ink + 120 CU |
| errand_sun_10 | Land 10 Foil Suns | 1 | 3 | 6 Ink |
| errand_sun_30 | Land 30 Foil Suns | 2 | 8 | 8 Ink + 60 CU |
| errand_leaf_30 | Land 30 Foil Leaves | 1 | 3 | 6 Ink |
| errand_dot_60 | Land 60 Foil Dots | 2 | 5 | 8 Ink + 60 CU |
| errand_crease_10 | Land 10 Origami Squares | 1 | 3 | 6 Ink |
| errand_crease_30 | Land 30 Origami Squares | 2 | 9 | 8 Ink + 60 CU |
| errand_prank_2 | Launch 2 Pranks | 1 | 3 | 6 Ink |
| errand_prank_5 | Launch 5 Pranks | 2 | 7 | 8 Ink + 60 CU |
| errand_prank_10 | Launch 10 Pranks | 3 | 16 | 12 Ink + 120 CU |
| errand_flop_3 | Flop 3 rival pop-ups | 2 | 5 | 8 Ink + 60 CU |
| errand_revenge_1 | Return a Prank from your revenge list | 2 | 6 | 8 Ink + 60 CU |
| errand_caper_1 | Finish a Flap Caper | 1 | 3 | 6 Ink |
| errand_caper_4 | Finish 4 Flap Capers | 2 | 8 | 8 Ink + 60 CU |
| errand_caper_7 | Finish 7 Flap Capers | 3 | 18 | 12 Ink + 120 CU |
| errand_clean_2 | Leave 2 Capers without waking the cat | 2 | 6 | 8 Ink + 60 CU |
| errand_lode_2 | Find 2 Mother Lodes | 2 | 9 | 8 Ink + 60 CU |
| errand_build_2 | Build 2 pop-up levels | 1 | 3 | 6 Ink |
| errand_build_5 | Build 5 pop-up levels | 2 | 5 | 8 Ink + 60 CU |
| errand_build_10 | Build 10 pop-up levels | 3 | 10 | 12 Ink + 120 CU |
| errand_crisp_2 | Make 2 crisp pulls | 1 | 3 | 6 Ink |
| errand_crisp_6 | Make 6 crisp pulls | 2 | 10 | 8 Ink + 60 CU |
| errand_page_1 | Complete a page | 3 | 4 | 12 Ink + 120 CU |
| errand_foldling_1 | Finish a Foldling | 1 | 3 | 6 Ink |
| errand_foldling_4 | Finish 4 Foldlings | 2 | 12 | 8 Ink + 60 CU |
| errand_weight_2 | Land 6 Paperweights | 1 | 3 | 6 Ink |
| errand_inkdrop_12 | Land 12 Ink Drops | 2 | 5 | 8 Ink + 60 CU |
| errand_parcel_1 | Open a parcel | 1 | 4 | 6 Ink |
| errand_parcel_3 | Open 3 parcels | 2 | 9 | 8 Ink + 60 CU |
| errand_stamp_2 | Add 2 new Stamps to your album | 2 | 5 | 8 Ink + 60 CU |
| errand_gift_5 | Send 5 Postcards | 1 | 5 | 6 Ink |
| errand_gift_claim | Claim 3 Postcards | 1 | 6 | 6 Ink |
| errand_feed_1 | Feed a companion | 1 | 5 | 6 Ink |
| errand_feed_3 | Feed companions 3 times | 2 | 14 | 8 Ink + 60 CU |
| errand_mini_3 | Play a minigame 3 times | 1 | 6 | 6 Ink |
| errand_mile_2 | Claim 2 event milestones | 1 | 6 | 6 Ink |
| errand_mile_5 | Claim 5 event milestones | 2 | 10 | 8 Ink + 60 CU |
| errand_bookmark_1 | Collect Bookmark royalties | 1 | 10 | 6 Ink |
| errand_club_50 | Give 50 points to your Book Club | 1 | 10 | 6 Ink |
| errand_scrap_15 | Spend 15 Scraps | 2 | 16 | 8 Ink + 60 CU |
| errand_earn_600 | Earn a good pile of Foil | 1 | 3 | 6 Ink |
| errand_earn_3000 | Earn a great heap of Foil | 3 | 12 | 12 Ink + 120 CU |

**Ribbons (87)**

| Id | Name | Task | Reward |
|---|---|---|---|
| ribbon_press_1 | Heavy Roller I | Roll the Press 100 times | 10 Ink + 100 CU |
| ribbon_press_2 | Heavy Roller II | Roll the Press 2,000 times | 25 Ink + 300 CU |
| ribbon_press_3 | Heavy Roller III | Roll the Press 20,000 times | 50 Ink + Hatbox |
| ribbon_press_4 | Heavy Roller IV | Roll the Press 150,000 times | 100 Ink + Steamer Trunk |
| ribbon_triple_1 | Three Cheers I | Print 25 triples | 10 Ink + 100 CU |
| ribbon_triple_2 | Three Cheers II | Print 500 triples | 25 Ink + 300 CU |
| ribbon_triple_3 | Three Cheers III | Print 5,000 triples | 50 Ink + Hatbox |
| ribbon_sun_1 | Sunbather I | Land 50 Foil Suns | 10 Ink + 100 CU |
| ribbon_sun_2 | Sunbather II | Land 1,000 Foil Suns | 25 Ink + 300 CU |
| ribbon_sun_3 | Sunbather III | Land 10,000 Foil Suns | 50 Ink + Hatbox |
| ribbon_prank_1 | Serial Doodler I | Launch 10 Pranks | 10 Ink + 100 CU |
| ribbon_prank_2 | Serial Doodler II | Launch 200 Pranks | 25 Ink + 300 CU |
| ribbon_prank_3 | Serial Doodler III | Launch 2,000 Pranks | 50 Ink + Hatbox + cosmetic doodle_rubber_duck |
| ribbon_flop_1 | Master of Mischief I | Flop 5 pop-ups | 10 Ink + 100 CU |
| ribbon_flop_2 | Master of Mischief II | Flop 150 pop-ups | 25 Ink + 300 CU |
| ribbon_flop_3 | Master of Mischief III | Flop 1,500 pop-ups | 50 Ink + Hatbox + cosmetic doodle_bow_tie |
| ribbon_revenge_1 | Return to Sender I | Return 1 Pranks | 10 Ink + 100 CU |
| ribbon_revenge_2 | Return to Sender II | Return 25 Pranks | 25 Ink + 300 CU |
| ribbon_revenge_3 | Return to Sender III | Return 250 Pranks | 50 Ink + Hatbox |
| ribbon_caper_1 | Cat Burgled I | Finish 5 Flap Capers | 10 Ink + 100 CU |
| ribbon_caper_2 | Cat Burgled II | Finish 100 Flap Capers | 25 Ink + 300 CU |
| ribbon_caper_3 | Cat Burgled III | Finish 1,000 Flap Capers | 50 Ink + Hatbox |
| ribbon_clean_1 | Velvet Shoes I | Finish 5 Capers without waking the cat | 10 Ink + 100 CU |
| ribbon_clean_2 | Velvet Shoes II | Finish 50 Capers without waking the cat | 25 Ink + 300 CU |
| ribbon_clean_3 | Velvet Shoes III | Finish 600 Capers without waking the cat | 50 Ink + Hatbox + cosmetic portrait_cat |
| ribbon_lode_1 | Mother Lode I | Find the Mother Lode 3 times | 10 Ink + 100 CU |
| ribbon_lode_2 | Mother Lode II | Find the Mother Lode 75 times | 25 Ink + 300 CU |
| ribbon_lode_3 | Mother Lode III | Find the Mother Lode 750 times | 50 Ink + Hatbox |
| ribbon_build_1 | Paper Engineer I | Build 20 pop-up levels | 10 Ink + 100 CU |
| ribbon_build_2 | Paper Engineer II | Build 500 pop-up levels | 25 Ink + 300 CU |
| ribbon_build_3 | Paper Engineer III | Build 3,000 pop-up levels | 50 Ink + Hatbox |
| ribbon_crisp_1 | Crisp Operator I | Make 10 crisp pulls | 10 Ink + 100 CU |
| ribbon_crisp_2 | Crisp Operator II | Make 200 crisp pulls | 25 Ink + 300 CU |
| ribbon_crisp_3 | Crisp Operator III | Make 1,500 crisp pulls | 50 Ink + Hatbox |
| ribbon_page_1 | Page Turner I | Complete 3 pages | 10 Ink + 100 CU |
| ribbon_page_2 | Page Turner II | Complete 25 pages | 25 Ink + 300 CU |
| ribbon_page_3 | Page Turner III | Complete 100 pages | 50 Ink + Hatbox |
| ribbon_page_4 | Page Turner IV | Complete 300 pages | 100 Ink + Steamer Trunk |
| ribbon_foldling_1 | Flock Keeper I | Finish 5 Foldlings | 10 Ink + 100 CU |
| ribbon_foldling_2 | Flock Keeper II | Finish 100 Foldlings | 25 Ink + 300 CU |
| ribbon_foldling_3 | Flock Keeper III | Finish 1,000 Foldlings | 50 Ink + Hatbox |
| ribbon_topsy_1 | Head Over Heels I | Finish 1 Topsy Pages | 10 Ink + 100 CU |
| ribbon_topsy_2 | Head Over Heels II | Finish 20 Topsy Pages | 25 Ink + 300 CU |
| ribbon_topsy_3 | Head Over Heels III | Finish 200 Topsy Pages | 50 Ink + Hatbox |
| ribbon_block_1 | Weatherproof I | Block 3 Pranks with a Paperweight | 10 Ink + 100 CU |
| ribbon_block_2 | Weatherproof II | Block 50 Pranks with a Paperweight | 25 Ink + 300 CU |
| ribbon_block_3 | Weatherproof III | Block 400 Pranks with a Paperweight | 50 Ink + Hatbox + cosmetic doodle_tiny_umbrella |
| ribbon_smooth_1 | No Hard Feelings I | Smooth 3 pop-ups | 10 Ink + 100 CU |
| ribbon_smooth_2 | No Hard Feelings II | Smooth 40 pop-ups | 25 Ink + 300 CU |
| ribbon_parcel_1 | Unboxer I | Open 10 parcels | 10 Ink + 100 CU |
| ribbon_parcel_2 | Unboxer II | Open 200 parcels | 25 Ink + 300 CU |
| ribbon_parcel_3 | Unboxer III | Open 2,000 parcels | 50 Ink + Hatbox |
| ribbon_stamp_1 | Philatelist I | Add 20 new Stamps | 10 Ink + 100 CU |
| ribbon_stamp_2 | Philatelist II | Add 108 new Stamps | 25 Ink + 300 CU |
| ribbon_stamp_3 | Philatelist III | Add 216 new Stamps | 50 Ink + Hatbox |
| ribbon_set_1 | Complete the Set I | Complete 1 Stamp sets | 10 Ink + 100 CU |
| ribbon_set_2 | Complete the Set II | Complete 12 Stamp sets | 25 Ink + 300 CU |
| ribbon_set_3 | Complete the Set III | Complete 24 Stamp sets | 50 Ink + Hatbox |
| ribbon_scraps_1 | Waste Not I | Spend 50 Scraps | 10 Ink + 100 CU |
| ribbon_scraps_2 | Waste Not II | Spend 1,000 Scraps | 25 Ink + 300 CU |
| ribbon_gift_1 | Dear Friend I | Send 25 Postcards | 10 Ink + 100 CU |
| ribbon_gift_2 | Dear Friend II | Send 500 Postcards | 25 Ink + 300 CU |
| ribbon_gift_3 | Dear Friend III | Send 5,000 Postcards | 50 Ink + Hatbox |
| ribbon_swap_1 | Fair Trade I | Complete 3 Stamp Swaps | 10 Ink + 100 CU |
| ribbon_swap_2 | Fair Trade II | Complete 50 Stamp Swaps | 25 Ink + 300 CU |
| ribbon_feed_1 | Snack Provider I | Feed companions 5 times | 10 Ink + 100 CU |
| ribbon_feed_2 | Snack Provider II | Feed companions 100 times | 25 Ink + 300 CU |
| ribbon_feed_3 | Snack Provider III | Feed companions 800 times | 50 Ink + Hatbox |
| ribbon_mini_1 | Side Quest I | Play 10 minigame rounds | 10 Ink + 100 CU |
| ribbon_mini_2 | Side Quest II | Play 200 minigame rounds | 25 Ink + 300 CU |
| ribbon_mini_3 | Side Quest III | Play 2,000 minigame rounds | 50 Ink + Hatbox |
| ribbon_mile_1 | Milestone Collector I | Claim 10 event milestones | 10 Ink + 100 CU |
| ribbon_mile_2 | Milestone Collector II | Claim 250 event milestones | 25 Ink + 300 CU |
| ribbon_mile_3 | Milestone Collector III | Claim 2,500 event milestones | 50 Ink + Hatbox |
| ribbon_login_1 | Regular Reader I | Open the Atlas on 7 different days | 10 Ink + 100 CU |
| ribbon_login_2 | Regular Reader II | Open the Atlas on 60 different days | 25 Ink + 300 CU |
| ribbon_login_3 | Regular Reader III | Open the Atlas on 365 different days | 50 Ink + Hatbox |
| ribbon_errand_1 | Reliable I | Finish 10 errands | 10 Ink + 100 CU |
| ribbon_errand_2 | Reliable II | Finish 200 errands | 25 Ink + 300 CU |
| ribbon_errand_3 | Reliable III | Finish 1,500 errands | 50 Ink + Hatbox |
| ribbon_club_1 | Team Player I | Give 500 points to your Book Club | 10 Ink + 100 CU |
| ribbon_club_2 | Team Player II | Give 10,000 points to your Book Club | 25 Ink + 300 CU |
| ribbon_club_3 | Team Player III | Give 100,000 points to your Book Club | 50 Ink + Hatbox |
| ribbon_bookmark_1 | Royalties I | Collect Bookmark royalties 5 times | 10 Ink + 100 CU |
| ribbon_bookmark_2 | Royalties II | Collect Bookmark royalties 150 times | 25 Ink + 300 CU |
| ribbon_doodle_1 | Doodle Keeper I | Keep 3 doodles left by rivals | 10 Ink + 100 CU |
| ribbon_doodle_2 | Doodle Keeper II | Keep 30 doodles left by rivals | 25 Ink + 300 CU |
