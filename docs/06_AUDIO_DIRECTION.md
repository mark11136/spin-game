# Pop Atlas — Audio Direction

Data: `content/audio_manifest.json`. Everything can be synthesised at runtime, so version 1.0 ships complete without a single audio file.

**One-line promise:** you can hear that it is made of paper.

## 1. Sound identity

1. **Paper first.** Short bandpassed noise is our signature: rustle, crease, snap, slide. Every gesture has some.
2. **Wood, glass and brass second.** The press is iron and wood, Paperweights are glass, success is toy brass and bells.
3. **No casino language.** No coin cascades, no siren wins, no near-miss stings. Foil sounds like thin metal leaf, light and dry.
4. **The Pop Atlas motif** is four notes: 5 – 1 – 2 – 3 of the scale. It appears in the logo sound, page completion, chapter finale and album completion.
5. **In tune.** Win, build and page sounds are written in C major or A minor pentatonic and are transposed at runtime to the key of the current page mood.
6. **Soft ceiling.** Sounds repeated often (tap, counter, Foil landing) sit at least 10 dB under win sounds and vary by up to one semitone.

## 2. Mixer

| Bus | Default volume | Notes |
|---|---|---|
| Music | 55% | Own switch in Settings |
| Ambience | 35% | Follows the music switch |
| SFX | 80% | Own switch |
| UI | 60% | Follows the SFX switch |

Music ducks by 6 dB for 700 ms under big wins and page sounds. At most 24 voices; the oldest quiet voice is stopped first. Audio is created after the first touch, pauses in the background, and respects the silent switch on iOS. The game never stops the player's own music: if other audio is playing at launch, our music starts muted.

## 3. Music moods

The main screen layers `music_press` at 40% under the mood of the page. Moods change with a 1.2 s crossfade at the page turn.

| Mood | Tempo | Meter | Key and scale | Loop | Instruments | Fallback chords | Fallback patches |
|---|---|---|---|---|---|---|---|
| `sunny_stroll` | 104 BPM | 4/4 | C major | 16 bars, 36.9 s | ukulele strum, whistling, soft kick, shaker | I – V – vi – IV | pluck_bright, whistle, brush |
| `harbor_shanty` | 96 BPM | 6/8 | D mixolydian | 16 bars, 30 s | concertina, hand drum, fiddle pizzicato, wooden knocks | I – bVII – IV – I | reed, drum_hand, pluck_dark |
| `market_bustle` | 116 BPM | 4/4 | A dorian | 16 bars, 33.1 s | plucked lute, frame drum, finger cymbals, clarinet | i – IV – i – VII | pluck_dark, drum_hand, reed |
| `jungle_groove` | 108 BPM | 4/4 | G mixolydian | 16 bars, 35.6 s | marimba, log drum, shaker, bird-like flute | I – bVII – I – IV | marimba, log_drum, flute |
| `desert_caravan` | 88 BPM | 4/4 | E phrygian dominant | 16 bars, 43.6 s | low plucked strings, soft frame drum, breathy flute | I – bII – I – bvii | pluck_dark, drum_hand, flute |
| `mountain_echo` | 76 BPM | 3/4 | F lydian | 16 bars, 37.9 s | wood flute, distant horn, harp | I – II – I – V | flute, horn, harp |
| `frost_chimes` | 84 BPM | 4/4 | B minor | 16 bars, 45.7 s | celesta, soft strings, bowed glass shimmer | i – VI – III – VII | bell, pad_soft, glass |
| `deep_blue` | 70 BPM | 4/4 | Eb lydian | 16 bars, 54.9 s | vibraphone, slow pads, bubbles | I – II – vi – I | vibe, pad_soft, bubble |
| `sky_drift` | 80 BPM | 6/8 | A major | 16 bars, 36 s | harp, airy strings, soft bells | I – iii – IV – V | harp, pad_soft, bell |
| `cosmic_pulse` | 112 BPM | 4/4 | D minor | 16 bars, 34.3 s | warm arpeggio synth, round bass, glassy lead | i – VI – III – VII | arp, bass_round, glass |
| `clockwork_waltz` | 132 BPM | 3/4 | G minor | 24 bars, 32.7 s | pizzicato, glockenspiel, ticking, bassoon | i – iv – V – i | pluck_bright, bell, tick |
| `spooky_tiptoe` | 92 BPM | 4/4 | C harmonic minor | 16 bars, 41.7 s | bassoon, pizzicato, music saw, finger snaps | i – V – i – bVI | reed, pluck_dark, saw_sing |
| `royal_parade` | 100 BPM | 4/4 | Bb major | 16 bars, 38.4 s | light brass, snare, flute, glockenspiel | I – IV – V – I | horn, snare_soft, flute |
| `cozy_hearth` | 78 BPM | 4/4 | F major | 16 bars, 49.2 s | soft guitar, brushed drum, upright bass, clarinet | I – vi – ii – V | pluck_dark, brush, reed |
| `dream_lullaby` | 66 BPM | 3/4 | Ab major | 16 bars, 43.6 s | music box, reversed pads, soft choir vowels | I – vi – IV – iv | bell, pad_soft, choir |
| `toybox_romp` | 128 BPM | 2/4 | C major | 24 bars, 22.5 s | toy piano, kazoo, claps, slide whistle | I – IV – I – V | toy_piano, kazoo, clap |
| `retro_arcade` | 124 BPM | 4/4 | E minor | 16 bars, 31 s | square-wave lead, bouncy bass, tight drums | i – VII – VI – VII | square_lead, bass_round, kit_tight |
| `ember_drums` | 102 BPM | 4/4 | D minor pentatonic | 16 bars, 37.6 s | toms, low flute, hand claps, seed shakers | i – i – bVII – i | tom, flute_low, shaker |

**Special music**

| Id | Used for | Tempo | Loop | Instruments |
|---|---|---|---|---|
| `music_press` | Main reel screen base groove, layered under the page mood at 40% | 104 BPM | 36.9 s | press rattle turned into rhythm, warm bass, light claps |
| `music_caper` | Flap Caper | 90 BPM | 42.7 s | tiptoe pizzicato, soft snore on every fourth bar |
| `music_topsy` | Topsy Page | 140 BPM | 27.4 s | the page mood played backwards with slide whistle and tuba |
| `music_minigame` | All minigames | 126 BPM | 30.5 s | bright ukulele, claps, glockenspiel |
| `music_map` | Atlas Index and menus | 72 BPM | 53.3 s | harp, soft paper rustle, distant music box |
| `music_finale` | Page 300 and chapter finales | 92 BPM | 41.7 s | full small orchestra, whistling theme |

### Generative fallback recipe

1. Build the scale from key and scale name. Read the chord list; each chord lasts 2 bars.
2. Voice 1 (chords): first patch, broken chord in the meter's natural pattern, 3 notes, velocity 0.5–0.7.
3. Voice 2 (bass): root on beat 1, fifth on the middle beat, one octave below.
4. Voice 3 (melody): random walk seeded by the theme index; steps of 1 or 2 scale degrees, chord tone on beat 1, rests 35%. Write 4 bars, repeat them with a changed last bar, then 4 new bars, then the first 4 again (A A' B A).
5. Percussion: the last patch in the list on off-beats, density from the data.
6. Once per loop, play the Pop Atlas motif with the melody patch in bars 15–16.

Because the seed is the theme index, two pages with the same mood still have different melodies.

### Patches

| Patch | Wave | Attack / decay / sustain / release | Lowpass | Note |
|---|---|---|---|---|
| pluck_bright | triangle | 2 / 180 / 0 / 60 | 5200 Hz | ukulele-like |
| pluck_dark | triangle | 3 / 320 / 0 / 90 | 2200 Hz | lute or guitar |
| whistle | sine | 40 / 80 / 0.7 / 120 | 6000 Hz | vibrato 5 Hz, 0.3 semitones |
| reed | sawtooth | 30 / 90 / 0.6 / 110 | 1800 Hz | clarinet, concertina, bassoon |
| flute | sine | 45 / 90 / 0.65 / 140 | 4200 Hz | add 4% noise |
| flute_low | sine | 60 / 120 / 0.6 / 180 | 1600 Hz | one octave lower, 6% noise |
| horn | sawtooth | 60 / 160 / 0.55 / 200 | 1300 Hz | distant brass |
| harp | triangle | 2 / 600 / 0 / 300 | 4200 Hz | long pluck |
| bell | sine | 1 / 700 / 0 / 400 | 9000 Hz | add partial at 2.76 x at 30% |
| glass | sine | 90 / 300 / 0.4 / 600 | 7000 Hz | slow tremolo |
| vibe | sine | 3 / 900 / 0 / 400 | 5200 Hz | tremolo 4 Hz |
| marimba | sine | 1 / 200 / 0 / 60 | 3800 Hz | add partial at 4 x at 20%, 40 ms |
| toy_piano | triangle | 1 / 240 / 0 / 60 | 7800 Hz | detune 6 cents |
| kazoo | sawtooth | 20 / 60 / 0.7 / 70 | 2600 Hz | vibrato 6 Hz |
| saw_sing | sine | 160 / 160 / 0.8 / 260 | 4800 Hz | glide 90 ms between notes |
| square_lead | square | 4 / 90 / 0.45 / 60 | 3600 Hz | pulse width 35% |
| arp | triangle | 3 / 130 / 0.1 / 90 | 3400 Hz | sixteenth notes over chord tones |
| bass_round | sine | 6 / 180 / 0.6 / 80 | 700 Hz | add triangle at 25% |
| pad_soft | triangle | 600 / 400 / 0.7 / 1200 | 1400 Hz | two voices, 8 cents apart |
| choir | sine | 400 / 300 / 0.7 / 900 | 2000 Hz | formant bands at 600 and 1100 Hz |
| bubble | sine | 2 / 70 / 0 / 30 | 3000 Hz | pitch sweep up one octave, random times |
| tick | noise | 1 / 18 / 0 / 8 | 6000 Hz | bandpass 3 kHz |
| brush | noise | 6 / 90 / 0 / 40 | 5200 Hz | backbeat |
| snare_soft | noise | 1 / 110 / 0 / 50 | 4200 Hz | add sine 180 Hz |
| drum_hand | sine | 1 / 150 / 0 / 60 | 900 Hz | sweep 190 to 90 Hz |
| log_drum | sine | 1 / 190 / 0 / 70 | 1400 Hz | sweep 260 to 180 Hz |
| tom | sine | 1 / 260 / 0 / 90 | 700 Hz | sweep 150 to 70 Hz |
| clap | noise | 1 / 90 / 0 / 40 | 3800 Hz | three bursts 12 ms apart |
| shaker | noise | 8 / 45 / 0 / 20 | 9000 Hz | highpass 5 kHz |
| kit_tight | noise | 1 / 60 / 0 / 30 | 5000 Hz | kick: sine 120 to 50 Hz, 90 ms |

## 4. Ambience beds

| Id | Bed | Random details |
|---|---|---|
| `waves` | lowpass noise 500 Hz, gain swell every 7 s | shell-like wash every 12–20 s |
| `harbor_bells` | lowpass noise 400 Hz, slow | bell 440 Hz every 9–16 s; rope creak sawtooth 90 Hz every 11–19 s |
| `rain_soft` | bandpass noise 2.4 kHz at low gain | single drops, sine 1.2–2 kHz, 30 ms, 6 per second |
| `wind_high` | bandpass noise 700 Hz, center moves 400–1100 Hz over 9 s | thin whistle sine 1.1 kHz every 15–25 s |
| `jungle_life` | highpass noise 5 kHz pulsed at 9 Hz | bird sweeps sine 1.8–3 kHz every 3–7 s; frog square 180 Hz every 6–12 s |
| `forest_birds` | lowpass noise 900 Hz, very quiet | two-note chirps sine 2.4 and 3.1 kHz every 4–9 s |
| `night_crickets` | sine 4.2 kHz pulsed at 14 Hz, 0.4 s on and 0.5 s off | owl, sine 380 to 340 Hz, two notes every 18–30 s |
| `desert_wind` | bandpass noise 450 Hz, swell 11 s | sand hiss highpass 6 kHz, 1 s, every 10–18 s |
| `cave_drips` | lowpass noise 160 Hz | drop sine 1.1 to 1.6 kHz with 3 echoes of 260 ms every 3–8 s |
| `underwater_hum` | sine 70 Hz with noise below 250 Hz | bubble runs, 5 sines rising, every 5–11 s |
| `city_murmur` | bandpass noise 300 Hz | soft horn triangle 330 Hz every 20–35 s |
| `market_chatter` | bandpass noise 500–1200 Hz modulated at 4 Hz | clink sine 2.8 kHz every 3–8 s |
| `machinery_hum` | square 55 Hz lowpass 200 Hz | piston noise burst every 1.2 s; steam hiss every 8–14 s |
| `fireplace` | lowpass noise 500 Hz | crackle, noise clicks 3 ms, 5 per second at random |
| `snow_hush` | lowpass noise 300 Hz, very quiet | far bell sine 1.6 kHz every 14–24 s |
| `lava_rumble` | lowpass noise 120 Hz | bubble, sine 110 to 190 Hz, 140 ms, every 2–5 s |
| `space_hum` | two sines 82 and 82.6 Hz | blip sine 1.3 kHz, 50 ms, every 7–15 s |
| `festival_crowd` | bandpass noise 700 Hz modulated at 3 Hz | cheer swell every 14–22 s; far melody of the page mood at 15% |
| `meadow_breeze` | bandpass noise 800 Hz, swell 8 s | bee, sawtooth 210 Hz lowpass 900 Hz, panned, every 12–20 s |
| `music_box_room` | noise floor at very low gain | one bell note of the page scale every 6–12 s |
| `river_flow` | bandpass noise 1.2 kHz with light 6 Hz wobble | plop sine 500 to 900 Hz every 4–9 s |

## 5. Sound effects (140)

Recipe notation: wave, frequency sweep, attack/hold/decay in ms, gain. Full machine-readable layers are in the manifest. Every layer is an oscillator or filtered noise with an exponential decay.

| Id | Group | Plays when | Recipe |
|---|---|---|---|
| `sfx_ui_tap` | UI | Any button press | noise 3200 1/4/24 .25 bp 2600 + sine 620>520 1/8/40 .2 |
| `sfx_ui_back` | UI | Back or close | sine 520>360 1/10/60 .22 + noise 1800 1/4/30 .12 bp 1500 |
| `sfx_ui_toggle` | UI | Switch toggled | triangle 500>760 1/14/50 .25 |
| `sfx_ui_tab` | UI | Tab changed | noise 2400 2/10/50 .2 bp 2000 |
| `sfx_ui_open_panel` | UI | Panel or sheet slides in | noise 900>2600 20/40/140 .28 bp 1400 + triangle 300>420 5/20/90 .12 |
| `sfx_ui_close_panel` | UI | Panel or sheet slides out | noise 2600>800 10/30/120 .24 bp 1300 |
| `sfx_ui_scroll_tick` | UI | Dial or list snaps to a step | noise 4200 1/2/14 .18 hp 3000 |
| `sfx_ui_denied` | UI | Not enough of something, locked item | triangle 220>180 2/50/90 .25 + triangle 220>170 2/50/90 .25 @130 |
| `sfx_ui_toast` | UI | Toast appears | sine 660>880 4/30/90 .18 |
| `sfx_ui_type` | UI | Speech bubble text, per 3 letters | triangle 420>440 1/8/22 .1 |
| `sfx_ui_badge` | UI | Red dot or badge appears | sine 900>1200 2/16/70 .2 |
| `sfx_ui_counter_tick` | UI | Counter rolling up, per step | sine 1400>1500 1/3/16 .1 |
| `sfx_ui_counter_end` | UI | Counter reaches its value | triangle 1050>1400 2/30/160 .24 |
| `sfx_ui_slider` | UI | Slider moved | noise 3000 1/3/18 .12 bp 2500 |
| `sfx_ui_confirm` | UI | Positive confirmation | triangle 523 2/60/90 .22 + triangle 784 2/80/160 .22 @90 |
| `sfx_press_down` | Press | Press button pushed | square 90>60 2/30/90 .35 lp 400 + noise 700 1/20/80 .3 bp 500 |
| `sfx_press_drum_loop` | Press | Drums rolling, loops | noise 500 10/80/20 .22 bp 600 x 8,110 + triangle 110>120 5/60/20 .12 x 8,110 |
| `sfx_press_stop_1` | Press | First drum stops | noise 1200 1/10/60 .4 bp 900 + square 180>140 1/14/60 .22 lp 900 |
| `sfx_press_stop_2` | Press | Second drum stops | noise 1300 1/10/60 .42 bp 1000 + square 200>150 1/14/60 .24 lp 900 |
| `sfx_press_stop_3` | Press | Third drum stops | noise 1500 1/12/80 .46 bp 1100 + square 230>160 1/18/80 .28 lp 1000 |
| `sfx_press_anticipation` | Press | Third drum keeps rolling after a pair | triangle 300>900 40/600/120 .22 vib 12,.6 + noise 1600 1/6/20 .2 bp 1800 x 12,70 |
| `sfx_press_anticipation_crumple` | Press | Two Crumples, third drum rolling | triangle 200>1000 60/1000/160 .24 vib 9,1 + square 80>110 40/900/120 .1 lp 300 |
| `sfx_press_small` | Press | Small mixed result | sine 1250>1450 1/12/60 .22 + sine 1650 1/12/70 .16 @50 |
| `sfx_press_auto_on` | Press | Auto Press starts | triangle 330>660 10/60/90 .22 + noise 900 5/30/60 .14 bp 900 |
| `sfx_press_auto_off` | Press | Auto Press stops | triangle 660>330 5/50/90 .22 |
| `sfx_press_pressure_up` | Press | Pressure dial up, pitch rises per step | noise 2000 1/6/30 .26 bp 2200 + triangle 440>520 2/20/60 .2 |
| `sfx_press_pressure_down` | Press | Pressure dial down | noise 1600 1/6/30 .24 bp 1600 + triangle 420>340 2/20/60 .2 |
| `sfx_press_empty` | Press | Button pushed with no Ink | noise 500 2/30/90 .28 bp 400 + sine 180>120 2/30/120 .2 |
| `sfx_ink_drop` | Ink | A drop falls into the bottle | sine 900>1500 1/8/70 .28 + sine 500>320 1/10/90 .16 @40 |
| `sfx_ink_gain` | Ink | Ink reward arrives | sine 700>1300 1/10/70 .24 x 5,60 |
| `sfx_ink_full` | Ink | Bottle becomes full | sine 520>780 4/60/160 .22 + sine 1040 4/60/220 .16 @120 |
| `sfx_ink_shake` | Ink | Shaking the bottle, loops | noise 900 8/40/50 .24 bp 800 x 6,90 + sine 400>700 2/20/40 .12 x 6,90 |
| `sfx_win_small` | Win | Win tier small | triangle 784 2/40/100 .24 + triangle 988 2/50/140 .22 @80 |
| `sfx_win_medium` | Win | Win tier medium | triangle 659 2/50/100 .25 + triangle 784 2/50/100 .25 @90 + triangle 1047 2/80/220 .26 @180 |
| `sfx_win_big` | Win | Win tier big | square 523 3/60/90 .16 lp 3000 + square 659 3/60/90 .16 @100 lp 3000 + square 784 3/60/90 .16 @200 lp 3000 + square 1047 3/180/380 .2 @300 lp 4000 + noise 6000 5/100/500 .12 @300 hp 5000 |
| `sfx_win_epic` | Win | Win tier epic | square 392 3/90/100 .16 lp 2800 + square 523 3/90/100 .16 @130 lp 2800 + square 659 3/90/100 .16 @260 lp 2800 + square 784 3/90/100 .17 @390 lp 3000 + square 1047 4/380/800 .22 @520 lp 4200 + triangle 262>523 5/400/500 .18 @520 + noise 7000 5/200/900 .14 @520 hp 5000 |
| `sfx_foil_fountain` | Win | Foil pieces flying, loops | sine 2100>2600 1/4/30 .1 x 10,45 + noise 7000 1/4/20 .08 hp 6000 x 10,45 |
| `sfx_foil_land` | Win | One Foil piece reaches the counter | sine 1700>2100 1/6/36 .14 |
| `sfx_confetti_pop` | Win | Confetti burst | noise 1800 1/14/160 .34 bp 1500 + noise 6000 1/10/240 .14 hp 5000 @20 |
| `sfx_triple_dot` | Win | Three Foil Dots | triangle 880 1/30/90 .22 x 3,70 |
| `sfx_triple_leaf` | Win | Three Foil Leaves | triangle 988>1047 2/40/110 .22 x 3,80 + noise 5000 4/60/160 .08 hp 4000 |
| `sfx_triple_sun` | Win | Three Foil Suns | triangle 523>1047 5/160/240 .26 + sine 1568 5/120/360 .16 @160 |
| `sfx_build_tab_out` | Build | Pull-tab slides out | noise 1400>2200 4/30/70 .24 bp 1700 |
| `sfx_build_pull_loop` | Build | Tab being pulled, pitch follows position | noise 800>1600 10/60/20 .2 bp 1200 x 4,80 + triangle 180>320 10/60/20 .1 x 4,80 |
| `sfx_build_gold_zone` | Build | Finger enters the gold zone | sine 1318 1/20/80 .18 |
| `sfx_build_pop` | Build | Pop-up springs up | triangle 160>640 2/40/140 .34 + noise 1200 1/16/90 .26 bp 1000 |
| `sfx_build_crisp` | Build | Crisp pull | triangle 196>880 2/40/150 .34 + sine 1760 2/30/240 .2 @80 + noise 5000 1/10/120 .14 hp 4000 @40 |
| `sfx_build_level_1` | Build | Crease level done | noise 2200 2/20/90 .26 bp 2000 + triangle 392 2/40/110 .18 |
| `sfx_build_level_2` | Build | Cut level done | noise 3000 2/12/60 .3 bp 3000 x 2,90 + triangle 494 2/40/120 .18 @60 |
| `sfx_build_level_3` | Build | Pop level done | triangle 294>587 2/50/160 .28 + triangle 587 2/50/200 .2 @110 |
| `sfx_build_level_4` | Build | Gild level done | triangle 587 2/60/120 .24 + triangle 740 2/60/120 .24 @100 + triangle 880 2/60/120 .24 @200 + sine 1760 4/120/500 .2 @300 |
| `sfx_build_star` | Build | Star flies to the counter | sine 1047>2093 4/50/160 .2 |
| `sfx_build_smooth` | Build | Flopped pop-up smoothed out | noise 2600>900 10/120/160 .26 bp 1600 + triangle 300>520 10/80/140 .18 @140 |
| `sfx_page_grand_pop` | Page | Grand Pop: the page folds and springs up | noise 600>200 10/160/120 .3 lp 900 + triangle 130>780 3/90/260 .36 @420 + noise 1500 1/30/300 .3 bp 1300 @420 + sine 1568 4/160/700 .18 @560 |
| `sfx_page_turn` | Page | Page turn with curl | noise 700>2600 40/380/220 .34 bp 1500 |
| `sfx_page_unlock` | Page | New page opens | triangle 440 4/80/140 .22 + triangle 554 4/80/140 .22 @120 + triangle 659 4/80/140 .22 @240 + triangle 880 4/160/420 .24 @360 |
| `sfx_page_chapter` | Page | Chapter finale fanfare | square 349 4/160/120 .16 lp 2600 + square 440 4/160/120 .16 @200 lp 2600 + square 523 4/160/120 .16 @400 lp 2600 + square 698 5/480/900 .22 @600 lp 3600 + triangle 175>349 6/500/600 .2 @600 |
| `sfx_page_scene_next` | Page | Next storyboard frame | noise 1000>1900 12/70/110 .26 bp 1400 |
| `sfx_prank_start` | Prank | Prank begins | triangle 392>587 3/50/90 .24 + noise 2400 4/40/110 .16 bp 2200 |
| `sfx_prank_doodle` | Prank | Doodle chosen | noise 3000 1/10/40 .24 bp 2800 + sine 700>900 1/12/50 .14 |
| `sfx_prank_fly` | Prank | Plane loops over the page | sine 900>1500 60/700/240 .18 vib 6,1.2 + noise 2200>3200 60/700/240 .1 bp 2600 |
| `sfx_prank_flop` | Prank | Pop-up folds down with a wheeze | sawtooth 420>110 20/320/220 .16 lp 1200 vib 14,.5 + noise 500 2/40/180 .34 lp 700 @460 |
| `sfx_prank_sticker` | Prank | Doodle lands | sine 480>900 1/10/60 .26 + noise 2600 1/8/40 .2 bp 2400 |
| `sfx_prank_block` | Prank | Plane bounces off a Paperweight | sine 1865 1/20/520 .26 + sine 2793 1/16/380 .14 + noise 5000 1/6/60 .16 hp 4000 |
| `sfx_prank_giggle` | Prank | Rival reacts | triangle 600>760 2/30/40 .18 x 4,85 vib 10,.5 |
| `sfx_weight_gain` | Defense | Paperweight gained | sine 1245 2/24/360 .22 + sine 830 2/24/300 .18 @50 |
| `sfx_weight_lost` | Defense | Paperweight used up | sine 1245>820 2/40/320 .2 + noise 400 4/50/160 .18 lp 600 |
| `sfx_caper_start` | Caper | Room goes dark, lamp on | sine 196>147 30/240/260 .22 + noise 1200 2/10/40 .16 bp 1000 @260 |
| `sfx_caper_cover` | Caper | Cover chosen | noise 1200>2000 8/60/90 .24 bp 1500 |
| `sfx_caper_lift` | Caper | Flap lifts | noise 1500>2600 6/40/80 .26 bp 2000 + triangle 330>440 4/30/60 .12 |
| `sfx_caper_foil` | Caper | Foil behind the flap | sine 1318>1568 2/24/110 .22 + sine 1976 2/20/130 .14 @60 |
| `sfx_caper_lode` | Caper | Mother Lode found | triangle 659 2/50/90 .24 + triangle 831 2/50/90 .24 @80 + triangle 988 2/50/90 .24 @160 + triangle 1319 3/160/480 .26 @240 + noise 7000 4/80/500 .1 hp 6000 @240 |
| `sfx_caper_creak` | Caper | Creaky flap | sawtooth 190>260 20/180/90 .18 bp 900 vib 18,.7 |
| `sfx_caper_snore` | Caper | Cat snores, loops | noise 220>320 160/340/360 .16 lp 500 |
| `sfx_caper_wake` | Caper | Cat wakes | sawtooth 420>760 30/160/180 .16 lp 2400 vib 7,.8 + noise 900 2/30/160 .24 bp 900 @340 |
| `sfx_caper_tiptoe` | Caper | Tiptoe Out | triangle 440 1/16/50 .18 + triangle 494 1/16/50 .18 @120 + triangle 554 1/16/50 .18 @240 + triangle 659 1/40/160 .2 @360 |
| `sfx_news_unfold` | News | Margin News unfolds | noise 1100>2400 10/130/160 .3 bp 1700 x 2,170 |
| `sfx_fold_add` | Foldling | One Fold added | noise 2600 2/12/50 .26 bp 2400 + triangle 523>587 2/20/70 .14 |
| `sfx_fold_complete` | Foldling | Foldling comes alive | triangle 587 2/40/80 .22 + triangle 740 2/40/80 .22 @80 + triangle 988 3/90/260 .24 @160 + noise 3000 4/40/120 .16 bp 2800 |
| `sfx_fold_crane` | Foldling | Crane flies | noise 900 10/60/70 .2 bp 1000 x 4,150 + sine 1175>1397 4/60/120 .14 @100 |
| `sfx_fold_frog` | Foldling | Frog hops | triangle 180>360 2/40/70 .28 x 3,220 |
| `sfx_fold_boat` | Foldling | Boat sails | noise 500>900 80/300/260 .2 lp 1000 + sine 294 10/200/260 .14 |
| `sfx_fold_dragon` | Foldling | Dragon roars, politely | sawtooth 110>220 60/380/320 .2 lp 900 vib 8,.8 + noise 700 60/380/320 .18 bp 700 |
| `sfx_topsy_flip` | Topsy | The Atlas turns over | sine 220>880 30/500/160 .24 vib 5,1 + noise 400>2000 30/600/200 .26 bp 1100 |
| `sfx_topsy_land` | Topsy | Upside-down world lands | square 70>50 2/60/260 .34 lp 300 + noise 500 1/30/220 .28 lp 700 |
| `sfx_topsy_press` | Topsy | Free press | triangle 660>440 2/40/90 .22 + noise 1400 2/16/60 .2 bp 1300 |
| `sfx_topsy_return` | Topsy | The world turns back | sine 880>220 30/460/180 .24 vib 5,1 + noise 2000>400 30/500/200 .22 bp 1100 |
| `sfx_crumple_grumble` | Topsy | Crumple speaks | sawtooth 170>140 6/50/40 .14 lp 900 x 3,90 |
| `sfx_parcel_shake` | Parcel | Parcel wobbles before opening | noise 700 6/40/50 .28 bp 700 x 4,110 |
| `sfx_parcel_open` | Parcel | Lid lifts | noise 900>2800 6/90/130 .32 bp 1700 + triangle 262>523 4/60/140 .2 @60 |
| `sfx_stamp_reveal` | Parcel | Stamp turns over | noise 2400 2/18/60 .24 bp 2400 + sine 988 2/24/120 .16 @30 |
| `sfx_stamp_new` | Parcel | New Stamp | sine 1319 2/30/120 .2 + sine 1760 2/40/240 .2 @80 |
| `sfx_stamp_rare` | Parcel | 4 or 5 star Stamp | triangle 784 3/60/100 .22 + triangle 988 3/60/100 .22 @90 + triangle 1175 3/60/100 .22 @180 + triangle 1568 4/200/600 .24 @270 |
| `sfx_stamp_duplicate` | Parcel | Duplicate becomes Scraps | noise 3400 2/14/50 .24 bp 3200 x 3,60 |
| `sfx_stamp_place` | Album | Stamp pressed into the album | noise 900 1/12/70 .32 lp 1200 + triangle 330 1/14/70 .16 |
| `sfx_set_complete` | Album | Set completed | triangle 523 3/60/90 .22 + triangle 659 3/60/90 .22 @90 + triangle 784 3/60/90 .22 @180 + triangle 1047 3/60/90 .22 @270 + triangle 1319 4/240/600 .24 @360 |
| `sfx_album_complete` | Album | Album completed | square 523 4/120/120 .16 lp 3000 + square 784 4/120/120 .16 @160 lp 3000 + square 1047 4/120/120 .16 @320 lp 3200 + square 1319 5/500/1100 .2 @480 lp 4200 + noise 7000 5/300/1000 .12 hp 6000 @480 |
| `sfx_scrap_spend` | Album | Scraps spent | noise 3000>1200 4/50/90 .26 bp 2200 + triangle 587 3/40/120 .16 @80 |
| `sfx_swap_done` | Album | Swap completed | noise 1600 4/40/70 .22 bp 1600 x 2,120 + triangle 659>784 3/50/140 .18 @220 |
| `sfx_companion_wake` | Companion | Companion wakes up | triangle 392>784 8/80/140 .24 + sine 1175 3/30/160 .14 @140 |
| `sfx_companion_munch` | Companion | Companion eats | noise 1300 1/14/34 .3 bp 1200 x 4,120 |
| `sfx_companion_blot` | Companion | Blot voice | sine 520>700 3/40/60 .2 x 2,110 vib 12,.6 |
| `sfx_companion_snip` | Companion | Snip voice | noise 4200 1/8/30 .28 hp 3000 x 2,90 + triangle 466>440 4/60/80 .14 @200 |
| `sfx_companion_marble` | Companion | Marble voice | sine 330>294 8/120/180 .2 + sine 988 2/20/260 .1 @40 |
| `sfx_companion_level` | Companion | Companion levels up | triangle 587 2/50/80 .22 + triangle 740 2/50/80 .22 @90 + triangle 880 3/120/320 .24 @180 |
| `sfx_companion_yawn` | Companion | Companion falls asleep | sine 520>260 60/260/220 .16 |
| `sfx_gift_send` | Social | Postcard sent | noise 1600>3000 6/70/120 .24 bp 2200 + sine 880>1175 4/40/100 .12 |
| `sfx_gift_claim` | Social | Postcard claimed | sine 988 2/24/90 .2 + sine 1319 2/30/140 .18 @70 |
| `sfx_club_point` | Social | Club goal bar grows | triangle 440>494 2/30/80 .16 |
| `sfx_club_tier` | Social | Club gift reached | triangle 523 3/70/100 .22 + triangle 784 3/120/320 .24 @120 + noise 900 5/120/300 .12 bp 900 |
| `sfx_cheer` | Social | Cheer sent | triangle 659 2/24/50 .18 + triangle 880 2/30/90 .18 @70 |
| `sfx_fortune_fold` | Daily | Fortune Folder opens or closes once | noise 1900 2/16/56 .28 bp 1800 |
| `sfx_fortune_reveal` | Daily | Fortune flap lifts | triangle 659>988 4/60/140 .22 + sine 1976 3/40/300 .12 @120 |
| `sfx_calendar_tear` | Daily | Calendar leaf torn off | noise 2600>3800 4/150/90 .3 bp 3000 |
| `sfx_errand_tick` | Daily | Errand completed | noise 2800 1/30/40 .22 bp 2600 + triangle 784 2/30/100 .18 @50 |
| `sfx_ribbon_pin` | Daily | Ribbon pinned | noise 1800 1/10/50 .28 bp 1600 + triangle 698>1047 3/50/180 .2 @40 |
| `sfx_royalties_collect` | Daily | Bookmark royalties collected | sine 1175>1568 2/20/80 .18 x 3,70 |
| `sfx_event_token` | Event | Event token collected | sine 1480>1760 1/12/60 .18 |
| `sfx_event_step` | Event | Milestone reached | triangle 587 2/50/80 .22 + triangle 880 3/90/260 .24 @90 |
| `sfx_event_start` | Event | Event card opens | noise 1300>2400 10/100/140 .26 bp 1700 + triangle 440>659 5/80/160 .18 @80 |
| `sfx_event_rank_up` | Event | Rank improved | triangle 494>988 4/90/160 .22 |
| `sfx_event_final` | Event | Whole ladder finished | triangle 523 3/70/90 .22 + triangle 659 3/70/90 .22 @100 + triangle 784 3/70/90 .22 @200 + triangle 1047 4/260/600 .26 @300 |
| `sfx_pass_shelf` | Event | Library shelf opens | noise 700 10/90/120 .24 bp 700 + triangle 392>523 4/60/160 .18 @100 |
| `sfx_mini_start` | Minigame | Minigame play starts | triangle 523 2/50/60 .2 + triangle 659 2/50/60 .2 @110 + triangle 784 2/90/180 .22 @220 |
| `sfx_mini_good` | Minigame | Good action | sine 1175>1568 2/20/90 .2 |
| `sfx_mini_miss` | Minigame | Missed action | triangle 260>200 3/70/120 .22 |
| `sfx_mini_result` | Minigame | Result card | triangle 659 2/60/80 .22 + triangle 988 3/140/320 .24 @100 |
| `sfx_mini_tick` | Minigame | Last 3 seconds tick | square 880 1/10/30 .14 lp 3000 |
| `sfx_mini_bubble` | Minigame | Bubble pops | sine 500>1300 1/8/40 .28 + noise 2600 1/4/20 .16 bp 2400 |
| `sfx_mini_merge` | Minigame | Buttons merge, pitch rises with level | triangle 440>660 2/30/90 .24 + noise 2200 1/8/40 .16 bp 2200 |
| `sfx_mini_marble` | Minigame | Marble hits a paddle | sine 1400>1200 1/6/44 .24 + noise 3000 1/4/20 .12 bp 2800 |
| `sfx_mini_splash` | Minigame | Line or fish splash | noise 900>2200 4/40/180 .28 bp 1400 + sine 600>900 2/14/80 .14 |
| `sfx_mini_stack` | Minigame | Layer lands | noise 600 1/20/90 .34 lp 900 + triangle 262>330 2/30/90 .16 |
| `sfx_mini_climb` | Minigame | Leaf step | triangle 392>523 2/30/70 .22 + noise 1800 2/14/60 .14 bp 1600 |
| `sfx_mini_snail` | Minigame | Snail slides | sine 280>420 20/160/120 .18 vib 5,.5 |
| `sfx_shop_open` | Shop | Shop bell | sine 2093 1/16/420 .2 + sine 2637 1/14/360 .14 @80 |
| `sfx_shop_buy` | Shop | TEST MODE purchase delivered | noise 1500 3/40/80 .24 bp 1500 + triangle 659 3/60/100 .22 @80 + triangle 988 4/120/320 .22 @180 |
| `sfx_tutorial_bubble` | Tutorial | Speech bubble opens | sine 560>760 3/24/80 .18 |
| `sfx_tutorial_point` | Tutorial | Pointing hand taps | noise 3000 1/6/30 .16 bp 2800 |
| `sfx_save_restored` | System | Save recovered notice | triangle 440 4/80/120 .18 + triangle 587 4/100/240 .18 @140 |

## 6. Generator rules

- One layer = source (sine, triangle, square, sawtooth or white noise) → optional filter → gain envelope → bus.
- Pitch moves exponentially from start to end over attack + hold + decay. For noise, the filter center moves instead.
- `@n` delays a layer by n ms. `x c,g` repeats it c times with g ms between starts; each repeat is 1 to 3% quieter.
- `vib r,d` is vibrato at r Hz with a depth of d semitones.
- Render each effect once to an AudioBuffer at start-up (about 140 short buffers, under 6 MB in total) and replay the buffers.
- `sfx_build_pull_loop`, `sfx_press_pressure_up` and `sfx_mini_merge` change playback rate with progress: rate = 1 + 0.5 × progress.

## 7. Optional prompts for AI music tools

Any file created this way must be licensed for commercial use, recorded in `THIRD_PARTY_LICENSES.md`, trimmed to a seamless loop and saved as `art/audio/<id>.ogg` and `.m4a`.

- `sunny_stroll`: Instrumental loop for a cozy mobile game, sky, kindness, morning walk. ukulele strum, whistling, soft kick, shaker. 104 BPM, C major, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `harbor_shanty`: Instrumental loop for a cozy mobile game, rolling sea song without words. concertina, hand drum, fiddle pizzicato, wooden knocks. 96 BPM, D mixolydian, 6/8. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `market_bustle`: Instrumental loop for a cozy mobile game, busy friendly market. plucked lute, frame drum, finger cymbals, clarinet. 116 BPM, A dorian, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `jungle_groove`: Instrumental loop for a cozy mobile game, lush and bouncy. marimba, log drum, shaker, bird-like flute. 108 BPM, G mixolydian, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `desert_caravan`: Instrumental loop for a cozy mobile game, slow walking sway. low plucked strings, soft frame drum, breathy flute. 88 BPM, E phrygian dominant, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `mountain_echo`: Instrumental loop for a cozy mobile game, wide and clear. wood flute, distant horn, harp. 76 BPM, F lydian, 3/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `frost_chimes`: Instrumental loop for a cozy mobile game, quiet sparkle. celesta, soft strings, bowed glass shimmer. 84 BPM, B minor, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `deep_blue`: Instrumental loop for a cozy mobile game, slow floating. vibraphone, slow pads, bubbles. 70 BPM, Eb lydian, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `sky_drift`: Instrumental loop for a cozy mobile game, weightless. harp, airy strings, soft bells. 80 BPM, A major, 6/8. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `cosmic_pulse`: Instrumental loop for a cozy mobile game, friendly space travel. warm arpeggio synth, round bass, glassy lead. 112 BPM, D minor, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `clockwork_waltz`: Instrumental loop for a cozy mobile game, tiny machine dance. pizzicato, glockenspiel, ticking, bassoon. 132 BPM, G minor, 3/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `spooky_tiptoe`: Instrumental loop for a cozy mobile game, sneaking, smiling. bassoon, pizzicato, music saw, finger snaps. 92 BPM, C harmonic minor, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `royal_parade`: Instrumental loop for a cozy mobile game, proud, small parade. light brass, snare, flute, glockenspiel. 100 BPM, Bb major, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `cozy_hearth`: Instrumental loop for a cozy mobile game, warm kitchen evening. soft guitar, brushed drum, upright bass, clarinet. 78 BPM, F major, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `dream_lullaby`: Instrumental loop for a cozy mobile game, half asleep. music box, reversed pads, soft choir vowels. 66 BPM, Ab major, 3/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `toybox_romp`: Instrumental loop for a cozy mobile game, silly and quick. toy piano, kazoo, claps, slide whistle. 128 BPM, C major, 2/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `retro_arcade`: Instrumental loop for a cozy mobile game, swinging neon. square-wave lead, bouncy bass, tight drums. 124 BPM, E minor, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `ember_drums`: Instrumental loop for a cozy mobile game, warm ground rhythm. toms, low flute, hand claps, seed shakers. 102 BPM, D minor pentatonic, 4/4. No vocals with words, no sudden endings, seamless loop, light mix with room for sound effects.
- `music_press`: Instrumental loop for a cozy mobile game: press rattle turned into rhythm, warm bass, light claps. 104 BPM, C major, 4/4, seamless loop, no lyrics.
- `music_caper`: Instrumental loop for a cozy mobile game: tiptoe pizzicato, soft snore on every fourth bar. 90 BPM, C major, 4/4, seamless loop, no lyrics.
- `music_topsy`: Instrumental loop for a cozy mobile game: the page mood played backwards with slide whistle and tuba. 140 BPM, C major, 4/4, seamless loop, no lyrics.
- `music_minigame`: Instrumental loop for a cozy mobile game: bright ukulele, claps, glockenspiel. 126 BPM, C major, 4/4, seamless loop, no lyrics.
- `music_map`: Instrumental loop for a cozy mobile game: harp, soft paper rustle, distant music box. 72 BPM, C major, 4/4, seamless loop, no lyrics.
- `music_finale`: Instrumental loop for a cozy mobile game: full small orchestra, whistling theme. 92 BPM, C major, 4/4, seamless loop, no lyrics.
