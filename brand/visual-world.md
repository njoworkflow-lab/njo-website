# NJO Business Solutions: the visual world

The look as the brand kit defines it. Source: the owner's brand kit knowledge base, version 1.0, November 2026 (section numbers as §). Facts about the company are in `identity.md`. The kit's own files (logo, colours, vectors, illustrations) belong in `brand/kit/`.

In one line: **collage on a strict grid.** A clean typographic grid carries a few "glued-on" collage objects (§6).

---

## 1. Palette (§4)

| Name | HEX | RGB | Role |
|---|---|---|---|
| Ink | `#1C1719` | 28 23 25 | Main dark background; headlines on light |
| NJO Pink | `#EF3067` | 239 48 103 | The single accent: plaques, key numbers, eyebrows, call to action |
| Paper | `#F2EEEC` | 242 238 236 | Main light background |
| Cream | `#F4EFEC` | 244 239 236 | Headlines on Ink; cover plaques |
| Card White | `#FAF7F5` | 250 247 245 | Logo cards, photo frames, sticker borders |
| Blush | `#F7C9D4` | 247 201 212 | Status chips, secondary plaques, handwritten notes on Ink |
| Deep Wine | `#7A1032` | 122 16 50 | Rare deep accent; shadows in the pink recolour |
| Mist | `#CFC4C8` | 207 196 200 | Body text on Ink |
| Smoke | `#B8ACB1` | 184 172 177 | Labels and captions on Ink |
| Ash | `#8C7F85` | 140 127 133 | Footnotes, sources |
| Hairline | `#3A3236` | 58 50 54 | Dividers, card borders on Ink |
| Graphite | `#5A4F54` | 90 79 84 | Body text on Paper |

CSS variable names in the kit: `--njo-ink`, `--njo-pink`, `--njo-paper`, `--njo-cream`, `--njo-card`, `--njo-blush`, `--njo-deep`, `--njo-muted-dark` (Mist), `--njo-grey-dark` (Smoke), `--njo-foot` (Ash), `--njo-line-dark` (Hairline), `--njo-muted-light` (Graphite).

**Proportions on a typical page:** Ink 50–60% · Paper/Cream 25–35% · Pink 8–12% · Blush/Card ≤ 5%.

Pink marks only the most important thing on a page: the hero number, the plaque, the eyebrow label, a call to action. If everything is pink, nothing is.

**Contrast**
- Cream or white on Ink: excellent, for body and headlines.
- Ink on Paper, Blush or Card: excellent.
- White on Pink: at 44 px and larger, bold.
- Pink on Ink: fine for headlines, numbers and labels at 24 px bold and larger; not for long body text.

**Print.** The kit's CMYK values are mathematical conversions. For print, ask for a proof and pick the nearest Pantone from a physical swatch book. Pink is the colour most likely to shift.

## 2. Typefaces (§5)

Three typefaces, strict roles. All three contain Cyrillic.

| Role | Typeface | Weights | Style | Used for |
|---|---|---|---|---|
| Display | **Oswald** | 500, 600, 700 | UPPERCASE, line-height 1.0–1.1 | Headlines, plaques, big numbers, eyebrow labels, stats, chips, buttons |
| Text | **Manrope** | 400, 600, 800 | Sentence case, line-height 1.4–1.45 | Body, captions, stat labels, footnotes, status chips (800) |
| Accent | **Denistina** | Regular | Handwritten | One short note per layout: jokes, asides, signatures |

- Fallbacks: Arial Narrow → Arial → sans-serif.
- Web source for the two open fonts, as the kit gives it: `https://fonts.googleapis.com/css2?family=Oswald:wght@400..700&family=Manrope:wght@400..800&display=swap`
- Licences: Oswald and Manrope are under the SIL Open Font License 1.1. Denistina is a third-party script font whose licence must be verified (see `identity.md`, Rights notes).
- Headlines speak in two voices: line 1 in Cream or Ink, line 2 on the Pink plaque.
- Minimum text size on a 1920 × 1080 slide: 24 px. On 1080-wide social cards: body ≥ 30 px, headlines 84–110 px.

**Type scale on a 1920 × 1080 slide**

| Element | Font | Size | Notes |
|---|---|---|---|
| Cover hero number | Oswald 700 | 400 px | Letter-spacing −3 px; filled copy plus outline copy |
| H1 / section title | Oswald 700 | 104–150 px | UPPERCASE |
| H2 / slide headline | Oswald 700 | 72–88 px | UPPERCASE; long Russian lines 44–57 px |
| Plaque (second half of headline) | Oswald 700 | Same as H2 | White on Pink, rotated −2° |
| Big case number | Oswald 700 | 122–230 px | Pink fill + Ink 3 px outline copy offset 11 px |
| Stat value | Oswald 700 | 54 px | Cream on Ink, Pink superscript footnote mark |
| Eyebrow label | Oswald 500 | 26 px | Letter-spacing 4 px, 2 px outline, Pink |
| Lead / body | Manrope 400 | 26–28 px | Mist on Ink, Graphite on Paper |
| Label / caption | Manrope 600 | 24 px | Smoke on Ink |
| Footnote | Manrope 400 | 24 px | Ash |
| Handwritten note | Denistina | 44–55 px | Blush on Ink, Pink on Paper, rotated −3° |

**Typesetting in Russian:** numbers as `1 000 000`, `0,5%`, ranges with an en dash (`×75–100`); `$` before the number, `₽` after it; «ёлочки» quotes in Russian and “ ” in English; a real dash, not a hyphen; no one-letter prepositions left at a line end.

## 3. Graphic language (§6, §7)

Each component has a vector version in the kit.

| Component | What it is |
|---|---|
| **Diagonal split background** | Ink 0–56%, a Pink band 56–60%, Paper 60–100%, at 105° for case slides; 112° with a 60/64% band for covers; 160° for near-horizontal splits |
| **Vertical split (strict)** | 90°: Ink 0–58%, a thin Pink line, then Paper |
| **Eyebrow pill** | Small outlined label above a headline: Oswald 500, 26 px, letter-spacing 4 px, uppercase, 2 px outline, Pink |
| **Pink plaque** | The second half of a headline: Oswald 700 uppercase, white on Pink, rotated −2° |
| **Status chip** | Manrope 800, 24 px, Ink on Blush, rotated −2°; says that work is ongoing and for how many years |
| **Logo card with tape** | Card White card 250 × 104, soft Ink shadow, rotated −5°; a Pink tape strip (82% opacity, rotated −13°) overlaps its top edge |
| **Photo frame card** | Card White frame, 16 px padding, soft Ink shadow, rotated ±3° |
| **Big number with offset outline** | Two copies: a back copy with a 3 px Ink stroke offset +11/+11 px, a front copy filled Pink |
| **Stat block** | Value in Oswald 54 Cream with a Pink superscript; label in Manrope 24 Smoke |
| **Link chip** | Oswald 26 with a 2 px Cream outline, ending in "↗"; a labelled link, never a bare URL |
| **Doodle overlay** | A full-frame line scribble, 35% opacity on Ink, 50% on Paper; always the first layer |
| **Die-cut sticker** | An object with a Card White outline (1.2% of its size) and an Ink shadow at 45% |

Rotation for collage objects: −5° to +5° (the tape at −13° is the only exception). In strict mode: 0°.

**Stamps, bursts, brushes, backgrounds**

| Group | In the kit | Use |
|---|---|---|
| Doodles | Grey and pink scribble overlays | Background texture on every creative slide |
| Brushes | Ink and Pink brush strokes | Underline a word, divide, highlight behind text |
| Bursts and badges | Three comic bursts (БАЦ!, ВАУ!, ОГО!: "Bam!", "Wow!", "Whoa!"), a money ring badge, an NJO ring badge | Social posts and reel covers; creative mode only |
| Stamps | Approved (two versions), cancelled, hooked, round port, round visa | Results ("approved"); journeys and export (visa, port); clients ("hooked"); myths ("cancelled") |
| Backgrounds | World map, two route-line sets, stripes, water, nebula | Geography slides, routes, covers |

Stamps are double-ringed with ring text, then distressed and slightly rotated. Bursts are jittered star shapes with an Ink offset shadow, a thick Ink outline, halftone dots and stepped Pink shadow on the text.

**Do not:** decorative gradients, glows, neon, 3D text; more than one accent colour per slide; a white logo on a white card.

## 4. Illustration system: "Classic meets absurd" (§8, §9)

Every illustration is a **metaphor for a business idea**, cut out cleanly and placed on the grid like a sticker.

### 4.1 Families

| Family | Look | Role |
|---|---|---|
| **A · Classical statues** | Pastel 3D marble (lilac, mint, pink) in a modern context: laptop, sunglasses, red leather jacket | Timeless strategy plus today's tools; personality and irony |
| **B · Engraved sketch, sepia** | Fine pen engraving, cross-hatching, warm sepia on transparent | Heroes and story: fish captain, octopus, map, robot |
| **C · Brand pink engravings** | The same engravings, recoloured Deep Wine → Pink → Blush → Cream | Pink covers and social; brand-coloured heroes |
| **D · 3D objects and props** | Soft 3D, pastel or natural colour, soft shadows | Chess = strategy, pigeon = delivery, flamingo = fun, hooks = loyal clients |
| **E · Die-cut stickers** | Any of the above with a white outline and a shadow | On photos, on colour, on carousels |

The kit holds 41 cut-outs in families A–D and 15 die-cut stickers (§1).

### 4.2 What each object means

**A · Classical statues**

| Object (kit file) | Meaning | Best used for |
|---|---|---|
| Bust with a flower head (`bust_flower_head`) | Growth, ideas blooming | Creative, branding, product launch |
| White Spartan helmet (`helmet_spartan_white`) | Protection, discipline, the battle for the market | Competition, strategy |
| Alexander statue with a laptop (`statue_alexander_laptop`) | Classic wisdom plus modern tools | Approach, analytics, "we combine" |
| Bust with a laptop and bubblegum (`statue_bust_laptop_bubblegum`) | Old school learns new tricks; light irony | Digital, social media |
| Cupid with a heart (`statue_cupid_heart`) | Love for the brand, loyalty | Brand love, customer loyalty |
| David in a red jacket (`statue_david_red_jacket`) | Hero of the NJO identity; the Russia market (red jacket) | NJO in Russia, team, cover |
| Zeus in sunglasses (`statue_zeus_sunglasses`) | Relaxed confidence: "we have it under control" | Results, benefits |
| White ornamented vase (`vase_white_ornament`) | Craft, design, value | Packaging, design services |

**B · Engraved sketch, sepia**

| Object (kit file) | Meaning | Best used for |
|---|---|---|
| Fish captain portrait (`fish_head_portrait_sepia`) | The fish captain, close up | Close-up hero, avatars, quotes |
| Fish captain in a boat (`fish_in_boat_sepia_MAIN_CHARACTER`) | The main brand hero: business is a journey, NJO steers | Covers, "who we are", finale |
| Octopus in a boat (`octopus_in_boat_sepia`) | Many hands, one boat: the full-cycle team | Services, team |
| Octopus, light version (`octopus_light`) | A lighter octopus | Backgrounds, light slides |
| Octopus (`octopus_sepia`) | Many tasks at once | Full-cycle services |
| Robot sketch (`robot_sketch_NJO`) | Technology, automation, AI (NJO's own product) | Tech, analytics, AI products |
| Old treasure map (`treasure_map_old`) | Market research, the route to the goal | Strategy, research, geography |

**C · Brand pink engravings**

| Object (kit file) | Meaning | Best used for |
|---|---|---|
| Pink chess rook (`chess_rook_pink`) | A strategic move | Strategy, services section |
| Pink fish head (`fish_head_pink`) | Brand hero portrait | Pink covers, social |
| Pink fish in a boat, two versions (`fish_in_boat_pink`, `fish_in_boat_pink_v2`) | Brand hero | Pink covers, carousels |
| Pink flamingo float (`flamingo_float_pink`) | Lightness, holiday, fun | Creative, events |
| Pink paper boat (`paper_boat_pink`) | Journey, first step | Process, start |
| Pink thinker with a laptop (`statue_thinker_laptop_pink`) | Thinking with data | Analytics, approach |
| Pink Zeus (`statue_zeus_pink`) | Confidence, results | Results |
| Pink tentacle (`tentacle_pink`) | Reach, grip on the market | Distribution, reach; a decorative edge element |

**D · 3D objects and props**

| Object (kit file) | Meaning | Best used for |
|---|---|---|
| Bronze plaque (`bronze_plaque`) | Award, achievement | Results; text can be put on it |
| Pink bubbles (`bubbles_pink`) | Ideas, lightness | Decor next to text |
| Mint chess knight (`chess_knight_mint`) | A non-obvious move | Strategy, creative solutions |
| Mint chess pawn (`chess_pawn_mint`) | A small step that becomes big | Start, small business, process |
| Mint chess rook, with and without shadow (`chess_rook_mint`, `chess_rook_mint_clean`) | Strategy, stability | Strategy, services |
| Cloud (`cloud`) | Dreams, ideas, sky | Decor, covers |
| Fish on hooks (`fish_on_hooks`) | Clients who stay with NJO | Clients slide |
| Flamingo float (`flamingo_float`) | Fun, lightness, holiday | Creative, social, events |
| Goldfish (`goldfish`) | Wishes come true | Results, promises, finale |
| NJO hot-air balloon (`hot_air_balloon_NJO`) | NJO's journey upward, branded | Growth, covers |
| Red hot-air balloon (`hot_air_balloon_red`) | Growth, rising | Growth, scaling |
| Paper boat made of a map (`paper_boat_map`) | A journey on the map; export | Geography, international |
| Messenger pigeon (`pigeon_messenger`) | Message delivered; contacts | Contacts, finale, outreach |
| Pigeon tower, an Egyptian dovecote (`pigeon_tower`) | Communication hub | Communications, PR, Egypt |
| 3D poop emoji (`poop_emoji_3d`) | "What does not work": irony | Pains and mistakes; creative mode only |
| Strategy sketch board (`strategy_sketch_board`) | Strategy on paper | Strategy, workshop |

**E · Die-cut stickers.** Sticker versions exist of: cupid, fish on hooks, fish captain in a boat, flamingo, goldfish, helmet, paper boat, pawn, pigeon, rook, the Alexander, David and Zeus statues, the pigeon tower, the vase.

### 4.3 Placement rules

- One main object per layout (at most two, plus one small accent).
- Never cut the face. Crop only at the bottom edge, or keep the object fully in frame.
- The object's gaze or movement points into the layout, toward the headline or the number.
- Size: hero 60–85% of the layout height; an accent object 15–30%.
- On Ink: the sticker version, or families C and B. On Paper: A and D cut-outs also work without a border.
- Edges are clean; the sticker outline follows hair and body, with no straight cuts where the source image ended.
- A new illustration starts from a metaphor: object = business idea. It is added to the library with its meaning and use.

## 5. The hero character (§8)

**The fish captain rowing a boat.** Business is a journey, and NJO steers. He appears on covers, in "who we are", on the first card of a carousel and in the finale. One hero per layout.

## 6. Two modes (§12)

| | **Creative (default)** | **Strict B2B** |
|---|---|---|
| For | FMCG, retail, consumer brands, social media, events, agency self-promotion | Industry, science, biotech, government, investors, tenders |
| Background | Diagonal split at 105° or 112°, doodle overlay | Vertical split at 90°, no doodle |
| Rotation | Plaques −2°, cards −5°, photos ±3° | None (0°) |
| Illustrations | Yes: characters, stickers, props | None; logo grids and real photos of production and products |
| Handwritten notes | One per slide at most | None |
| Stamps, bursts | Allowed (social) | Not allowed |
| Copy | Numbers + light self-irony | Numbers + precise wording; confirmed results separated from plans and hypotheses |

Rhythm in decks (§11): alternate Ink and Paper slides; one idea per slide; section dividers are one big statement; the cover is a hook (a number); the finale is an action (contacts, next step).

## 7. Logo rules (§3)

- **Construction.** The logo is a **mark** (a square built from the letters N, J and O, cut into a block, with ®) plus a **wordmark**, "New / Journey / Onward", set in three lines in a heavy grotesque to the right of the mark. The wordmark is part of the artwork: never retype it.
- **Versions.** Full logo and mark in four colours: Ink (default on light backgrounds), white (on Ink, Pink and dark photos), pink (on Ink only, as an accent), black (one-colour print, stamps, documents). The mark alone is for favicons, avatars, stamps and small spaces. Avatar tiles: white mark on Pink, pink mark on Ink, ink mark on Paper. The kit also holds an older arrow symbol marked "legacy, web only".
- **Proportions.** Full logo ≈ 2.88 : 1. Mark ≈ 1.17 : 1.
- **Clear space.** One quarter of the mark's height on all sides.
- **Minimum size.** Full logo 120 px or 30 mm wide. Mark 32 px or 10 mm.
- **Position in the kit's layouts.** Top-left: on a 1920 × 1080 slide at x 128, y 52 in a 200 × 80 box; on 1080-wide social cards at x 72, y 64, about 190 px wide.
- **Backgrounds.** Ink logo on Paper, Cream or Card. White logo on Ink or Pink. On photos, always on a solid plate (Ink, Paper or Card).
- **Never.** Stretch, squash, rotate, recolour outside the palette, add shadows, glow or outlines, place on a busy photo without a plate, or rebuild from fonts.
- **Vectors.** The kit's SVGs were traced from a 1042 px master PNG. They are clean at any screen size and for normal print. If the logo designer's original vector file exists, it takes priority for very large print. `[CONFIRM: does the original vector file of the logo exist]`

---

## The website edition (owner's decision, 10 Dec 2026)

The website takes the story and the style of every part from the studied reference site (old-master painted scenes on a 3D stage driven by scroll, a melt between chapters, calm reading sheets) and places NJO's own elements inside: the logo, NJO Pink as the one loud colour, the fish captain, the statues and props of this kit, NJO's numbers, cases and videos. Every picture, 3D object, word and line of code is made new. Details: `control-room/DECISIONS.md` and `control-room/plans/reference-study.md`. The brand kit above keeps governing decks and social formats.
