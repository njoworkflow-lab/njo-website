# 02 — The 12 references: why each was chosen, what we copied, where it lives, what's missing

Jelly picked these himself: "literally brother i want them all together not one thing because each one has a different accent." He wants a **replica of each accent**, not inspiration. On 13 Dec he went through them one by one; his words are quoted under each reference. The frame-by-frame study of every site is in `_private/03_references/frame_by_frame_study/PLAN_v4.md` (also in this repo as `docs/PLAN_v4.md`). Screenshots are in `_private/03_references/reference_site_screenshots/` and side-by-side sheets in `_private/03_references/reference_vs_njo*.jpg`.

**Before changing any chapter, open its reference site and compare.**

---

### 1. Leonardo.ai — https://leonardo.ai/
- **Its accent:** a warped type tunnel; a 3D field of images flying at you that lands full-bleed; a numbers wall on a concave cylinder with rolling counters ("76 industries empowered, 235 countries…"); giant curved words ribboning around media cards.
- **Jelly:** "360 numbers", text treatment (screenshot `r5_13dec_30_percent/05_leonardo_numbers_reference.png`).
- **In the site:** chapter 1 **Hero** (`#hero`): the type tunnel "New Journey / Onward / Yours to Grow / Your brand / Your market", then a field of 24 real NJO video tiles flying at you. Chapter 3 **Numbers** (`#numbers`): a concave cylinder of rolling numbers (10 years, 22 countries, 700+ projects, 55+ industries, ×200 record ROI).
- **Gaps:** the curved word ribbons around media cards are not built yet.

### 2. The Neue Academy — https://www.theneue.academy/
- **Its accent:** lined blue paper with live doodles; an app window rises from below; a vertical **paper rip** opens to a giant headline; manila folder-tab section tops; bento cards; a **clay globe** rising with pinned name tags ("Join 200+ builders"); torn-collage call to action; giant wordmark footer.
- **Jelly:** "the blue Neue part should be NJO pink, white and black with animated hints" (round 4); "JOIN 200+, morphing between parts" (round 5).
- **In the site:** chapter 9 **How we work** (`#how` scene `nrip` + `#howBoard`): the paper rip, folder tabs, app window and bento in NJO colours, with the octopus project manager ("eight arms, all on your project"). Chapter 3 **Numbers**: a d3 clay globe with seven office tags that repel each other, joined by leader lines.
- **Gaps:** the torn-collage CTA. Doodles could be livelier.

### 3. LISA by Locomotive — https://lisa.locomotive.ca/en (and locomotive.ca)
- **Its accent:** the whole page is a conversation. Scrolling or clicking advances the lines, there are choice chips, and a CRT-headed character reacts with logo, blinking eyes and slot-machine word lists. The brief form *is* the chat. Locomotive's main site adds a pixel-mosaic face video banner, an ASCII scramble preloader and a footer that sets the address as a rebus.
- **Jelly:** "interactive scenarios, banner video frames → new video, footer."
- **In the site:** chapter 14 **USHA** (`#ushaOpen` + `#usha`): a LISA-style conversation with USHA (ember eyes overlay, typed lines, question chips). The intro has an ASCII scramble of "NEW JOURNEY ONWARD". The footer address is a rebus in three lines.
- **Gaps:** video-frame banner morphing into a new video.

### 4. Garcy Studio — https://www.garcy.studio/projects/
- **Its accent:** an infinite WebGL grid with barrel/fisheye distortion; moody real photography of work in context; the hovered tile lights up; mono captions; Back/Continue pills.
- **Jelly:** Garcy part should be "a 360/VR world of cases with a skip button" (round 4); "light/shadow realism, distortion, text animation" (round 5).
- **In the site:** chapter 5 **Work wall** (`#wall`): a WebGL barrel-distorted wall of 130 frames from real NJO videos (atlas `a/v4/wall_atlas.jpg`, captions in `a/v4/wall_meta.json`). It pulls back from a single tile, you can drag it, and a "SKIP THE ROOM" ring button skips it.
- **Gaps:** more real-light realism on tiles; text animation on hover.

### 5. Burocratik — https://www.burocratik.com/
- **Its accent:** a chrome 3D intro object; headlines with inline 3D sticker icons; giant numbers with stickers overlapping the type ("18 f*n years", "313"); numbered principle rows; a persistent bottom pill whose copy changes per section.
- **Jelly:** "big/small type with stickers."
- **In the site:** chapter 11 **Principles** (`#why`): giant type with sticker icons and numbered rows. The **chapter pill** at the bottom changes copy per chapter, site-wide (`PILL` in `src/js/v4_new.js`).
- **Gaps:** the chrome 3D intro object.

### 6. Neutomni — https://neutomni.com/
- **Its accent:** red process blocks rise like a bar chart, scalloped tops level out, and a line-drawn circle travels block to block. A sticky "Selected work" list has sliding mockups. A blue gradient zooms out to reveal it was a window on an XP desktop with icons, folders and files. The desktop shrinks into a physical retro CRT that flies off. Physics wordmark footer.
- **Jelly (round 5, verbatim):** "red blocks, first-Mac computer with folders, chat with NJO, chat with USHA with a face, project folders, a game, the computer exit."
- **In the site:** chapter 13 **NJO·OS** (`#os`): a first-Mac style desktop with draggable windows and apps (Cases, Clients, Chat with NJO, USHA, a fishing game, Readme, Trash), wallpaper and a sticky note. On exit the desktop shrinks into a pink retro Mac whose screen shows USHA's ember eyes. Chapter 15 **Free demo** (`#contact`) uses the red blocks ("First talk → Strategy draft → Demo production → $0 your decision") and a physics wordmark.
- **Gaps:** the line-drawn circle travelling block to block could be closer to the original.

### 7. Grids03 by Obys — https://grids03.obys.agency/ ("good for cases i think")
- **Its accent:** a pixel-block wordmark; a black square falls and kicks the letters, which fly off with physics; a word marquee (GRIDS → ARE → JUST → TOOLS → POWERFUL); the square tumbles and grows into a bar; a table of contents with times; the page explains its own grid with huge corner captions; B&W images in blinds.
- **Jelly:** "composition, GRIDS letters flying, squares continuing"; cases must be **by industry** with inside case pages.
- **In the site:** chapter 4 **Cases** (`#casebook` + `#cases` scene `kick` + `#index`). A square kicks the block letters of CASES / RECEIPTS, rolls past the widest word, drops, flattens and stretches into a bar. Then a table of contents by industry (four industries) with case rows and logos. Clicking opens a case page (viewer with stats, logo and the big number).
- **Gaps:** grid self-explaining corner captions; B&W blinds.

### 8. Format by Obys — https://format.obys.agency/ ("i like the morph and transitions")
- **Its accent:** the formats morph poster → banner → circle (dial) → pill → triangle. Text conforms to each shape. You dive into the circle until the inner circle fills the screen, then the next shape.
- **Jelly:** "The Format part is too short; numbers need animation and morphing" (round 4); "much more animation and more interesting morphing shapes that go inside each other… woow effect" (round 5).
- **In the site:** chapter 10 **Formats** (`#formats`, 900vh): three NJO formats (circle: one project, calm; triangle: turnkey, everything on us; rectangle: your own department). 72-point shapes morph into each other, text runs around each shape, and you dive through a portal into the next shape.
- **Gaps:** Jelly still wanted more "shapes inside each other". Worth another pass against format.obys.agency.

### 9. Grail — https://grail-app.com/
- **Its accent:** playful collage objects (the duck), light editorial type and soft 3D objects.
- **In the site:** used for object styling and the collage character set (`_private/04_generated_concept_art/up/grail_duck.png`). It's the least literal of the twelve.
- **Gaps:** Jelly never commented on it specifically. If a section feels flat, Grail's object collage is the next thing to borrow.

### 10. The Monolith Project — https://themonolithproject.net/
- **Its accent:** one continuous camera. Object hand-offs carry you between eras (a bone thrown → the camera follows → the next era; a computer → a phone screen → pull back to reveal who holds it). Act cards burn in and out like charred paper. Small-caps corner narration, a bottom HUD with act name and progress line, a red spark as the guide.
- **Jelly:** "continuous morphing film."
- **In the site:** this is the **spine of the whole site**. Every chapter exit is an object that becomes the next entrance. The "Act I · The Numbers" card burns in and out (canvas burn). There's corner narration ("Fig. 01 · The Captain Sets Sail") and a progress HUD with chapter names.
- **Gaps:** the four seams where v4.1's slide-overs were replaced need designed object hand-offs (see `09-OPEN-ISSUES.md`).

### 11. Lama Lama — https://lamalama.com/
- **Its accent:** a dot-matrix (LED halftone) video banner of organic blobs where the cursor reveals colour; a pixel smiley in the top pill with rotating copy; a picture-in-picture team video; work rows with tag chips and an image strip; a white logo marquee; a HUD footer.
- **Jelly:** "whole video banner, interactive non-solid background, happy clients slider."
- **In the site:** chapter 12 **Team** (`#team`): a dot-matrix banner drawn from `a/v4/dots.mp4` that reacts to the cursor, a picture-in-picture video card ("This is us", `a/v4/pip.mp4`), team numbers and a logo marquee.
- **Gaps:** the happy-clients slider.

### 12. Shopify Editions Winter 2026 — https://www.shopify.com/editions/winter2026
- **Its accent:** painted 3D scenes (figures with modern props over painted backgrounds). A painting turns to engraving linework plus star particles, then the next portrait. A huge white chapter word sits over the painting. A torn-paper rip leads into a cream editorial page with swash-script headlines and floating product cards, then torn paper back into the next painting. A fixed left chapter index with counts.
- **Jelly (verbatim):** "study every scenes and i want that scenes as is… swaping not redesign and attach the scene and the screenshot and write this in your prompt."
- **In the site:** chapter 2 **Edition** (`#edition`, 820vh). A living painting (`a/v4/paint_hero.webp`: the Captain and figures with NJO props) becomes an engraving with stars (`paint_engr.webp`), with a left chapter index, then the dive into the captain's eye (73-frame sequence `a/v4/dive/`). Painted scenes recur: `paint_cases`, `paint_hall`, `paint_os`, `paint_usha`.
- **Gaps:** the scenes are AI paintings in the Shopify style. Jelly's instruction was to swap content scene by scene, not redesign. Any new painted scene must be generated **with the Shopify screenshot attached as the reference** and compared side by side.

---

## How the references map onto the story

```
Intro    ASCII scramble (Locomotive) + "click the float" (Monolith red spark → NJO float)
1 Hero   Leonardo tunnel + flying image field
2 Edit.  Shopify painting → engraving + stars → Monolith object dive into the eye
3 Num.   Monolith burn act card → Leonardo cylinder → Neue clay globe
4 Cases  Grids kick + Grids TOC by industry + case pages
5 Wall   Garcy WebGL barrel room (skip button)
6 Clients  statue's laptop opens a world → it's a toy box on a record (Jelly's own idea)
7 Passports  one passport per idea/industry with logo stamps (Jelly's idea, Shopify editorial pages)
8 Tools  seven tools on a rotating ring (Leonardo/Shopify cards)
9 How    Neue paper rip + folder tabs + bento
10 Formats  Format morphing shapes and portal dive
11 Principles  Burocratik stickers over giant type
12 Team  Lama Lama dot matrix + PiP
13 NJO·OS  Neutomni desktop → shrinks into a pink retro Mac
14 USHA  LISA conversation, USHA's ember eyes
15 Demo  Neutomni red blocks + Locomotive rebus footer + physics wordmark
```
