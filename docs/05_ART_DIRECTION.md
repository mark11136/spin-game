# Pop Atlas — Art Direction

Data: `content/art_manifest.json`, `content/procedural_art.json`, `content/vocab.json`. Reference renderer: `node tools/procedural-reference.mjs` writes `docs/reference/procedural_sheet.html`.

**One-line promise:** if you could touch the screen, you would expect to feel paper.

## 1. The style in one paragraph

Everything in Pop Atlas is made of **layered cut paper**. Shapes are flat pieces of matte cardstock with crisp scissor-cut edges. Depth comes only from stacking and from one short shadow per layer. There are no drawn outlines, no gloss and no glow; light things are pieces of pale paper, shiny things are gold foil paper. The style was chosen because image models reproduce it reliably and because flat vector shapes with offset shadows look like the same family. AI art and procedural art can therefore appear side by side.

## 2. Rules

| Topic | Rule |
|---|---|
| Shape | Simple geometry first: circles, triangles, rectangles, soft arcs. Slightly rounded, slightly uneven. One big idea per object |
| Silhouette | Must read at 64 px in a single color |
| Light | From the upper left, always. Shadow down and to the right at about 125° |
| Shadow | One per layer, short (3% of the object's width), soft in AI art, hard in procedural art, Ink violet at 20–25% |
| Edge | A lighter line on upper left edges suggests paper thickness |
| Outline | None in the world. Logo, emblem and symbols in high contrast mode have an Ink outline |
| Texture | Very fine paper grain; material patterns at 12–35% opacity |
| Color | Each page uses its 7-color palette and tints of it. Accent covers at most 10% of the page |
| Camera, landmarks | Three-quarter front view from slightly above (about 15°), no visible vanishing points |
| Camera, symbols and UI | Straight front view |
| Characters | Paper animals, large heads, round hands, no humans |
| Text in images | Never, except in the logo |

## 3. Style suffix and negative guidance

**styleSuffix** (added to every prompt by the pipeline)

> Style: layered cut-paper diorama. Every shape is a flat piece of matte cardstock with crisp scissor-cut edges, stacked in three to six visible layers, each layer casting one short, soft shadow down and to the right. Gentle light from the upper left, subtle paper grain, slightly rounded friendly proportions, small accents of gold foil paper. Clean, bold, readable silhouette, limited harmonious palette, warm storybook mood.

**Negative guidance**

> Avoid: text, letters, numbers, logos, watermarks, signatures, drawn ink outlines, glossy plastic, 3D clay look, photorealism, heavy gradients, neon glow unless requested, busy details, cropped edges, human figures, weapons.

## 4. Prompt templates

`{prompt}` is the subject text from the content files. Final prompt = template + styleSuffix + negative guidance, plus "Main colors: …" when a palette hint exists.

- **landmark:** One single building or object for a mobile game: {prompt}. Three-quarter front view from slightly above, whole object visible, centered, standing on nothing, with 8% empty margin on every side. Isolated on a fully transparent background, no ground, no cast shadow on the ground.
- **background:** Background scene for a portrait mobile game, without any main building: {prompt}. Built from clearly separated horizontal paper layers: sky, far layer, middle layer, near ground. The lower half is calm, open and nearly flat, so that game objects can stand there. No characters, no text. Full-bleed, 2:3 portrait.
- **symbol:** One single game symbol icon: {prompt}. Front view, very bold simple silhouette that is readable at 48 pixels, centered, filling 84% of the canvas. Isolated on a fully transparent background.
- **card:** Small illustrated scene for a collectible postage picture: {prompt}. One clear focal subject, simple background in two or three tones, square composition, the important parts inside the central 80%. No frame, no border, no text.
- **chest:** One single game object: {prompt}. Three-quarter front view from slightly above, centered, whole object visible. Isolated on a fully transparent background.
- **character:** Game character: {prompt}. Full body, centered, whole figure visible. Isolated on a fully transparent background.
- **ui:** User interface asset for a mobile game: {prompt}. Flat front view, no perspective. Isolated on a fully transparent background.
- **event_banner:** Wide banner scene for a mobile game event: {prompt}. Main subject in the right two thirds, calm area on the left third for a title, no text.
- **icon:** One single round-friendly game icon: {prompt}. Bold simple silhouette readable at 48 pixels, centered, filling 80% of the canvas. Isolated on a fully transparent background.
- **scene:** One storyboard frame of a paper theater for a mobile game story: {prompt} Portrait composition, one clear moment, calm area in the lower fifth for a caption, no text.

**Pipeline notes**
- Attach the three style anchors and, for characters, the matching sheet as image references whenever the tool allows it.
- Landmarks: generate at 1024 × 1024, trim to the visible pixels, put the base line on the lower edge, scale to 512 px height maximum, WebP quality 82.
- Backgrounds: 1024 × 1536, delivered at 780 × 1170, WebP quality 76. The engine cuts them into 3 parallax plates with soft horizontal masks at 38% and 58% of the height, moving 2, 5 and 9 pt.
- Budget for 1.0: about 35 KB per landmark, 90 KB per background, 30 KB per Stamp. If all 2,437 assets existed, art would take about 105 MB, which leaves room inside the 150 MB limit. Keep P2 art out of the first download if the total passes 140 MB.
- Automatic checks: correct size, alpha channel present when required, no opaque pixels on the border of transparent images, average color within ΔE 30 of the palette hint, no text found by OCR. Failures are generated again up to 3 times, then the procedural version stays.

## 5. Procedural art: principles

Every page must look finished without a single AI image. The recipe is data: `procedural_art.json` holds 132 motif drawings, 32 silhouettes, 40 materials and 26 biome layouts. A landmark is **silhouette + footprint + motifs + materials + palette + slot**, so 32 silhouettes give 1,500 distinct buildings.

### 5.1 Drawing a landmark

1. Take the silhouette. Its operations are drawn in order in a box 100 units wide; y = 0 is the ground and y grows upward. Shapes: `rect` (x y width height (x y is the lower left corner)), `poly` (x y pairs), `circle` (cx cy r), `dome` (cx y rx ry: upper half ellipse standing on y), `arch` (x y width height: rectangle with a round top).
2. Scale: `slot.scale × footprintScale × 0.34 × page width ÷ 100`. Footprint: small 0.72, medium 0.94, large 1.28.
3. Color roles:

| Role | Color |
|---|---|
| body | primary, mixed 35% with the tint of materials[0] |
| shade | body darkened 14% |
| roof | secondary, mixed 25% with the tint of materials[1] if present |
| trim | secondary lightened 30% |
| accent | accent |
| door | ink at 85% |
| window | skyBottom lightened 35%; glows with accent at night palettes |
| leaf | primary mixed 50% with leafy tint #5E9E5B |
| leaf2 | leaf lightened 12% |
| glass | #DCEBF0 at 75% over primary |
| water | #7CC6E8 mixed 40% with skyTop |
| ring | no fill, stroke secondary, 7 units wide, plus 8 spokes 2.5 units wide |
| blade | trim color |
| wheel | ink, with a trim circle of half radius |
| eye | ink with a white highlight |

4. Variety between neighbors: in slots 2 and 4, primary and secondary swap. The body is lightened or darkened by slot: 0, +12%, −10%, +6%, −5%.
5. Under every body, roof, leaf and glass shape draw the same shape in Ink at 20%, moved by (3, 4) units.
6. Put the pattern of `materials[0]` on body shapes and of `materials[1]` on roof shapes, in Ink at the opacity given in the data.
7. Draw a pale round badge at the emblem point with `motifs[0]` in the accent color. The silhouette `statue` has no badge: the motif itself is the statue.
8. `motifs[1]` appears three times along the base. `motifs[2]` hangs on one side, chosen by a hash of the building id.
9. Era trim, one small addition per page: prehistoric: bone clusters and rough edges; ancient: zigzag band and column fluting; medieval: pennants and arched windows; age_of_sail: rope border and porthole windows; industrial: rivets and small pipes; retro: neon outline and rounded corners; modern: clean band and awning stripe; near_future: solar petals and glowing seams; far_future: hover gap below the base and ring halo; timeless: scalloped edge and star pins.

### 5.2 Materials

| Material | Tint | Pattern | Size | Opacity | Edge |
|---|---|---|---|---|---|
| cardstock | page color | none | 0 | 0 | straight |
| corrugated | #B98B5E | vlines | 5 | 0.22 | straight |
| kraft | #B58A5C | speckle | 6 | 0.14 | straight |
| newsprint | #CFCBC0 | hlines | 5 | 0.22 | straight |
| tissue | page color | none | 0 | 0 | wavy |
| vellum | #DCEBF0 | none | 0 | 0 | straight |
| foil | #F2C14E | shine | 18 | 0.35 | straight |
| felt | page color | speckle | 3 | 0.12 | fuzzy |
| wood | #A9713F | hlines | 9 | 0.2 | straight |
| brick | #B5533C | bricks | 10 | 0.25 | straight |
| stone | #A7A59D | blocks | 14 | 0.2 | straight |
| marble | #EDE9E1 | veins | 20 | 0.22 | straight |
| clay | #C9744A | none | 0 | 0 | straight |
| tile | page color | grid | 8 | 0.25 | straight |
| thatch | #D7A94B | vlines | 4 | 0.3 | fringe |
| bamboo | #A9B665 | segments | 10 | 0.28 | straight |
| canvas | #E9DCC2 | grid | 4 | 0.12 | straight |
| rope | #C79A5B | diagonal | 5 | 0.3 | straight |
| copper | #C36F41 | rivets | 12 | 0.3 | straight |
| brass | #D9A441 | rivets | 12 | 0.3 | straight |
| iron | #5B6270 | rivets | 12 | 0.3 | straight |
| chrome | #B9C6D3 | shine | 14 | 0.4 | straight |
| glass | #BFE3EA | grid | 14 | 0.3 | straight |
| ice | #CDEBF6 | facets | 16 | 0.28 | straight |
| snow | #F7FBFF | none | 0 | 0 | scallop |
| sand | #E3C58B | speckle | 4 | 0.18 | straight |
| moss | #7FA05A | speckle | 5 | 0.22 | scallop |
| leafy | #5E9E5B | scales | 8 | 0.22 | scallop |
| bark | #7A5539 | vlines | 7 | 0.28 | straight |
| coral_paper | #F58F84 | branches | 14 | 0.25 | wavy |
| shell | #F4D5C2 | fan | 14 | 0.25 | straight |
| bone | #EFE6D0 | none | 0 | 0 | straight |
| crystal_paper | #C9B6F2 | facets | 14 | 0.3 | straight |
| candy | #FF8FB1 | diagonal | 9 | 0.35 | straight |
| biscuit | #D9A05B | speckle | 6 | 0.22 | scallop |
| fabric | page color | dots | 9 | 0.28 | straight |
| plastic | page color | shine | 22 | 0.25 | straight |
| neon | page color | glow | 3 | 0.8 | straight |
| circuitry | #2F6F5E | traces | 12 | 0.35 | straight |
| cloudpuff | #FFFFFF | none | 0 | 0 | scallop |

### 5.3 Backgrounds

1. Sky: vertical gradient from skyTop to skyBottom, ending at 75% of the height.
2. Sky decoration from the biome: clouds, mist, sun, stars, snow, bubbles, embers, glints or soft circles. Dark skies (average brightness under 30%) always get 26 small dots.
3. Far layer at 38% of the height: color = skyBottom mixed with 35% ground.
4. Middle layer at 47%: 62% ground. Five props from the biome's motifs stand on it, 28% darker.
5. Near layer at 57%: ground color. In front, two wide soft curves in slightly different ground tones; six props at the bottom, 22% darker.
6. Every layer throws a 5 pt Ink shadow at 10% upward behind its edge.
7. All random numbers come from a generator seeded with `index × 101`, so a page always looks the same.

| Biome | Far | Middle | Near | Ground | Props | Sky |
|---|---|---|---|---|---|---|
| coast | hills | waves | dunes | sand | shell, sail, bird | clouds |
| island | waves | hills | palms | sand | palm, shell, wave | clouds |
| harbor | skyline | waves | planks | planks | anchor, sail, barrel | clouds |
| reef | coralbed | coralbed | dunes | sand | coral, fish, starfish | bubbles |
| deep_sea | peaks | coralbed | dunes | sand | jellyfish, fish, octopus | bubbles |
| river | hills | trees | waves | grass | leaf, fish, raindrop | clouds |
| wetland | trees | reeds | reeds | mud | frog, flower, leaf | mist |
| jungle | trees | vines | leaves | grass | palm, leaf, flower | mist |
| forest | trees | trees | bushes | grass | tree, mushroom, pinecone | mist |
| grassland | hills | hills | bushes | grass | flower, bee, leaf | clouds |
| farmland | hills | furrows | bushes | soil | basket, fruit, leaf | clouds |
| garden | hedges | trees | bushes | grass | flower, butterfly, leaf | clouds |
| desert | dunes | dunes | mesas | sand | cactus, stone_ring, sun | sun |
| canyon | mesas | mesas | dunes | rock | cactus, crystal, bird | sun |
| mountain | peaks | peaks | hills | rock | tree, bird, flag | clouds |
| tundra | peaks | hills | dunes | snow | tree, snowflake, footprint | snow |
| volcano | peaks | mesas | dunes | rock | flame, crystal, cloud | embers |
| cavern | stalactites | mesas | crystals | rock | crystal, mushroom, bat | glints |
| underground | strata | strata | mesas | soil | fossil, lantern, gem | glints |
| sky | cloudbank | cloudbank | cloudbank | cloud | bird, kite, cloud | clouds |
| space | stars | craters | craters | moon | planet, comet, star | stars |
| city | skyline | skyline | lamps | pavement | lamp, window, flag | clouds |
| village | hills | rooftops | bushes | cobble | tree, lamp, bird | clouds |
| interior | wallpaper | shelves | rug | floor | lamp, window, book | none |
| microworld | bokeh | blades | blades | cloth | button, leaf, bee | bokeh |
| dreamscape | cloudbank | arches | spirals | cloud | moon, star, door | stars |

**Layer shapes:** hills, cloudbank, bushes, hedges, palms and leaves are rows of arcs with different widths; trees are rows of triangles; peaks are large triangles with white tips; dunes, waves, furrows, planks, rug and craters are long flat curves with their own line details; mesas, skyline, rooftops, shelves, strata, crystals and lamps are rows of blocks; reeds, blades, vines, coral, stalactites, spirals and arches are narrow upright shapes; wallpaper is vertical stripes behind a floor line. Exact code is in the reference renderer.

### 5.4 Placement on the page

| Slot | x | y (ground line) | Scale | Layer |
|---|---|---|---|---|
| 1 | 20% | 43% | 0.8 | back |
| 2 | 80% | 43% | 0.8 | back |
| 3 | 50% | 55.00000000000001% | 1.02 | middle |
| 4 | 22% | 73% | 0.94 | front |
| 5 | 78% | 73% | 0.94 | front |

y is measured in the 390 × 560 page picture. An Ink ellipse at 22% lies under every pop-up.

## 6. Construction stages and damage

| Level | Procedural | With an AI image |
|---|---|---|
| 0 Flat | Dashed outline of the silhouette lying on the ground at 25% ink, squashed to 12% height. | The same, using the image's alpha outline |
| 1 Crease | Full silhouette in plain cream cardstock with dashed fold lines, standing at 55% height, no motifs. | Cream silhouette mask of the image at 55% height |
| 2 Cut | Full height, body in cream, roof in final color, scaffold of 3 wooden strips in front, no emblem. | Lower 60% of the image above a cream silhouette, wooden strips in front |
| 3 Pop | All final colors and patterns, emblem motif, windows dark. | The image as it is |
| 4 Gild | Stage 3 plus lit windows, gold foil edge 2.5 units wide, small motifs along the trim, idle animation. | The image with a gold rim (2.5 units, made from the alpha outline) and sparkles |

**Flopped:** the pop-up folds forward: vertical scale 0.3, then a skew of -24 degrees with the ground line fixed. 3 crease lines, a beige tape cross, 12% Ink tint, and the rival's doodle standing upright on top at 1.4 times the emblem size.

**Small motion at Gild:** flags wave, wheels and sails turn at 6–10 s per turn, balloons bob 3 pt, windows flicker one at a time, water arcs move. One moving part per pop-up.

## 7. Quality check for the 300 pages

- The reference sheet shows 22 sample pages plus the construction stages and a flopped pop-up. It was inspected by eye: all samples are distinct and clearly one family.
- Automatic rules in the content validator: neighboring pages differ in biome; primary, secondary, accent and ground have a minimum color distance; Ink is dark enough; each page uses at least 4 different silhouettes.
- Codex renders all 300 pages into contact sheets during the screenshot tour and fixes any page where a pop-up is hard to separate from the ground by raising the cream badge and shadow opacity, never by changing the palette.

## 8. Asset list summary

| Priority | Meaning | Count |
|---|---|---|
| P0 | Must exist for 1.0 | 169 |
| P1 | Hero pages and the first album | 396 |
| P2 | Everything else, improves over time | 1,872 |

| Category | Count | Size | Transparent | Source |
|---|---|---|---|---|
| style_reference | 3 | 1024 × 1536, 1536 × 1024 | no / yes | chatgpt |
| brand | 5 | 1536 × 1024, 1024 × 1024, 1024 × 1536 | yes / no | chatgpt |
| character | 9 | 1536 × 1024 | yes | chatgpt |
| ui | 79 | 1024 × 1024, 512 × 512 | yes | chatgpt, procedural |
| symbol | 10 | 1024 × 1024 | yes | chatgpt |
| chest | 10 | 1024 × 1024 | yes | chatgpt, api |
| icon | 59 | 1024 × 1024 | yes | chatgpt, api |
| event_banner | 83 | 1536 × 1024 | no | api |
| background | 309 | 1024 × 1536 | no | api |
| landmark | 1,500 | 1024 × 1024 | yes | api |
| card | 216 | 1024 × 1024 | no | api |
| scene | 154 | 1024 × 1536 | no | api |

"Must exist" for P0 is satisfied by an approved image or, until then, by the listed fallback at finished quality. The 35 masters are created by hand in ChatGPT (`docs/09_ART_PROMPTS_CHATGPT.md`).
