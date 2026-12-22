# Reference page: measured motion

Page: Shopify Editions Winter '26. Window 1440 x 810 unless stated (phone: 390 x 844). Page height 51,924 px (desktop), 57,897 px (phone). 1 vh = 810 px.

**How it was measured.** Scroll was set in steps of 45 px with a 700 ms wait, then a screenshot and a DOM snapshot were taken at every step (A: 0-2600 = 58 steps; B: 9200-12700 = 78; C: 24600-29800 = 116; D: 29200-31900 = 61; phone D: 29900-32800 = 65). Frames and DOM files are in `/home/user/njo-inputs/reference-motion/frames` and `.../dom` (names `A-00900.jpg`, `A-00900.json`; phone files start with `mD`). The page uses a smoothed-scroll library, but my steps were set directly with the scroll position, so what is recorded is the settled state 700 ms after each step. All text is real page text (measured from the DOM, so those numbers are exact). The painted background is one full-screen WebGL canvas (1440 x 810, fixed, always opacity 1), so its motion was measured from the screenshots only (optical flow between consecutive frames with the text, the left column, the top 60 px and any sheet masked out; direct feature matching on a few pairs as a check).

Contact sheets (every third frame, 360 px wide, labelled with scroll position), in `/home/user/njo-inputs/reference-motion/sheets/`:
- `A-opening-melt-0-2600.jpg`
- `B-agentic-9200-12700.jpg`
- `C-marketing-24600-29800.jpg`
- `D-checkout-29200-31900.jpg`
- `M-checkout-phone-29900-32800.jpg`

---

## How one chapter moves (summary)

1. The chapter word and the tagline are ordinary page text. They move at exactly scroll speed (slope 1.000 in every chapter measured), never fixed, never faded: no opacity or transform animation at all.
2. The word's box is 1152 px wide, starts at x = 288 (20 % of the window), is 174 px high (193.7 px type) and travels 984 px of scroll from first touching the window bottom to fully leaving the top. It enters about 250-410 px of scroll BEFORE the chapter's own section box starts, i.e. during the melt out of the previous chapter.
3. The painted hero picture is not still: it starts zoomed in by about 1.1 to 1.5x and pulls back to 1.0 with an ease-out curve over the hero (about 400-800 px of scroll), anchored near the top centre of the window, so the lower part of the picture rises by about 0.1-0.2 px per px scrolled and the top barely moves.
4. Foreground items (card, bag, 3D book and cards, phone) move on paths of their own, different from the background (parallax); they are in the first frame of the chapter and never fade or pop in.
5. With the scroll still, the picture does not drift. Only small sparkles and the video face change (about 0.1 % of pixels differ between frames).
6. The pale sheet is a flat rectangle: x = 288 to 1440 (1152 px, 80 % of the window), square corners (0 px), straight top edge in Marketing and Checkout, torn edge only in Sidekick. It rises at exactly 1:1 with scroll, with no parallax and no dimming of the painting behind (the painting keeps its own motion until it is covered).
7. Inside the sheet: a 12-column grid, 14.4 px outer padding and 14.4 px column gap, cards of 554 px (6 columns) with square corners and no shadow, a darker band (rgb 220,220,208) for the dense list on the cream sheet (rgb 247,247,238).
8. The melt between chapters takes about 450-540 px of scroll (0.55-0.67 vh): colour drains to a grey line drawing with white sparks (lowest colour about 100-150 px past the middle), then colour returns as the next painting. The next chapter's word appears about 100-250 px after the melt has ended (in the opening it appears in the middle of the melt).
9. The fixed left column and top bar do not move or change size. The current chapter flips exactly when the chapter's section top reaches the window top. The left list turns grey and the bar text dark only where a sheet covers them (Sidekick sheet only).
10. After a 400 px jump the picture needs roughly 0.5-1.0 s to catch up to the new scroll position (frame rate of the test machine was about 4 frames a second, so this is a coarse figure).

---

## 1. The hero picture

### 1a. Zoom and shift over the hero (flow chain, compounded)

Scale is of the painted background relative to the end of the move (end = 1.000). The "shift" is the movement of the screen-centre point of the picture (negative = up), cumulative from that frame to the end.

| Chapter | Span measured (scroll) | Scale at span start | Scale at end | Share of chapter length | Centre shift over span | Anchor of the zoom |
|---|---|---|---|---|---|---|
| Sidekick (I) | 1215 - 2025 (810 px) | 1.53 | 1.00 | 810 / 8430 = 9.6 % | up 134 px, left 12 px | near top of window (about y = 0 to -300, x about 550-760) |
| Agentic (II) | 9605 - 10415 (810 px) | 1.33 | 1.00 | 810 / 2609 = 31 % | up 107 px, left 24 px | about y = 0 |
| Online (III) | 11900 - 12620 (720 px) | 1.31 | 1.00 | 720 / 5638 = 13 % | up 103 px, left 33 px | about y = 0 |
| Marketing (V) | 25500 - 26265 (765 px) | 1.18 | 1.00 | 765 / 3981 = 19 % | up 46 px, right 9 px | y = -4, x = 755 (pure zoom) |
| Checkout (VI) | 29470 - 29875 (405 px) | 1.105 | 1.00 | 405 / 2066 = 20 % | up 71 px, left 22 px | about y = 0 |
| Operations (VII) | 31540 - 31900 (360 px, partly measured) | 1.14 | 1.00 | - | up 28 px | about y = 0 |
| Opening | 0 - 675 | 1.04 | 1.00 (goes 1.00, 1.10 at 315, 0.98 at 585) | - | about 0 | none (wobble, not a zoom) |

Scale at selected scroll positions (relative to end):
- Marketing: 25545 = 1.167, 25680 = 1.118, 25815 = 1.084, 25950 = 1.054, 26085 = 1.028, 26220 = 1.006.
- Checkout: 29515 = 1.094, 29650 = 1.053, 29785 = 1.016.
- Agentic: 9650 = 1.329, 9785 = 1.270, 9920 = 1.190, 10055 = 1.122, 10190 = 1.065, 10325 = 1.022.
- Sidekick: 1260 = 1.484, 1395 = 1.346, 1530 = 1.229, 1665 = 1.133, 1800 = 1.067, 1935 = 1.014.

Rate: steady in the first half (Sidekick about 3 % per 45 px, Agentic 2 %, Online 2.8 %, Marketing 1.5 %, Checkout 1.2 %), then it tapers to 0 over the last third (Marketing 1.5 % at the start, 0.6 % at the end). So the curve is ease-out in scroll, not linear. The zoom stops at about the point where the word has left the window (Marketing 26092, Checkout about 29875).

Cross-check by direct feature matching: Checkout 29470 to 29650 gave scale 0.956 (flow chain: 0.947), centre shift (-18, -40) px (flow chain: (-13, -30)). The match for the full span was not usable (too few points outside the masks).

Check by eye on a pair of frames (Marketing 25500 and 26220): the distance between pole top and shepherd shrinks from about (250, 320) px to (200, 250) px, i.e. about 0.8, which agrees with the chain (1/1.18 = 0.85).

### 1b. Parallax (do parts move at different speeds?)

Measured as the residual of the optical flow after removing the single zoom-and-shift fit, per 45 px of scroll, in a 4 x 6 grid.

| Chapter, step | Typical residual (median, px per 45 px scroll) | Worst cells (px per 45 px scroll) | Reading |
|---|---|---|---|
| Marketing 25680 to 25725 | 1.5 (90th percentile 5.0) | one cell -4.5, -31.8 (billboard / pole region) | Background is one layer. Only the billboard and its pole region moves differently |
| Checkout 29605 to 29650 | 5.0 (p90 10.2) | right of the face +5 to +9.5 in x, +4.7 to +7 in y; left of face -3 | Several layers: the face and hair, the card and the leaves move differently |
| Agentic 9920 to 9965 | 8.5 (p90 23.9) | 3D book / cards cells up to -39 to -40 px in y | 3D objects fly on their own path; the library behind follows the single zoom |
| Sidekick 1485 to 1530 | 6.6 (p90 18.0) | cell near the sphere -30.5 in y, +13 in x at the right | Sphere, head and laptop layers differ |

So: Marketing's painted scene is one zoomed layer (the billboard video aside). Checkout, Sidekick and Agentic have separate layers for the foreground subject and the modern objects; the differences are 3 to 10 px per 45 px of scroll between layers (up to 40 px for flying 3D objects).

### 1c. Motion with the scroll still

Three screenshots at one resting position per chapter, 3 s after the scroll stopped. The screenshots took 1.4-1.7 s each on the test machine (not 0.5 s), so these are about 1.5 s apart.

| Position | Mean absolute pixel difference (0-255) between shots | Pixels differing by more than 12 | Largest single changes |
|---|---|---|---|
| Opening, 270 | 0.27-0.28 | 0.06 % | small blobs (bag edge area 77 x 94 px at 1096,645; shoe and cup area) |
| Agentic, 10010 | 0.12-0.13 | 0.05-0.06 % | 56 x 68 px blobs on the floating cards |
| Marketing, 25800 | 0.21-0.26 | 0.10-0.14 % | billboard face (changing video) at 1179,263 and 1064,251; small twinkles |
| Checkout, 29700 | 0.13-0.15 | 0.05-0.06 % | 42 x 83 px near the card; small twinkles |

Reading: no continuing drift or zoom at rest. What moves at rest is limited to the billboard video, small light sparkles (about 80-100 tiny blobs) and the 3D cards.

---

## 2. The chapter word

All values from the DOM, every step.

| Property | Value |
|---|---|
| Element | heading inside an outer heading box; the inner span is the visible word |
| Font | NeueMontreal (a neo-grotesque sans), weight 700 |
| Size | 193.684 px (13.45 vw at 1440; scales with width) |
| Letter spacing | -5.81 px (-0.03 em) |
| Line height | 174.3 px (0.9 em), word box 1152 x 174.3 |
| Colour | rgb(247, 247, 238), opacity 1, no transform, blend mode normal |
| x | box left = 288 (20 % of window), runs to 1440 |
| Path | y(scroll) = y0 - (scroll - s0), slope -1.000 exactly |
| Fade | none (opacity stays 1 until it leaves the window) |

Entry and exit, by chapter (word box top = 810 at "enter", word box bottom = 0 at "exit"; the box is 984 px of scroll long in every chapter):

| Chapter | Section top | Word enters window | Offset to section top | Word at section top: y (share of 810) | Word leaves | Share of chapter length (enter to leave) |
|---|---|---|---|---|---|---|
| Sidekick | 1215 | 808 | -407 | y = 403 (50 %) | 1792 | 984 / 8430 = 11.7 % |
| Agentic | 9645 | 9270 | -375 | y = 435 (54 %) | 10255 | 984 / 2609 = 37.7 % |
| Online | 12254 | 11879 | -375 | y = 435 | 12864 | 984 / 5638 = 17.5 % |
| Marketing | 25474 | 25108 | -366 | y = 444 (55 %) | 26092 | 984 / 3981 = 24.7 % |
| Checkout | 29455 | 29208 | -247 | y = 563 (70 %) | 30192 | 984 / 2066 = 47.6 % |
| Operations | 31522 | 31274 | -248 | y = 562 | 32258 | 984 / 2736 = 36 % |

First visible position: the word's top edge slides in from the bottom edge of the window at x = 288. At the section top the word sits between 50 % and 70 % of the window height. It travels the whole window and exits at the top, passing under the top bar (the bar is transparent, 50 px).

Front or back: the word is in front of the painting and in front of the foreground figures. Frames at Checkout 29605 to 29740 show the word crossing the woman's chest and the pink card with the letters on top (card partly hidden behind the letters). In Agentic (9740-10100) the word is in front of the book and cards at first; later the floating cards drift across it and sit in front of some letters (3D objects are drawn in the canvas, the word is page text over the canvas, so the word is always on top in the DOM sense; the cards appear to pass in front only where they are lighter than the cream letters, which I could not confirm).

---

## 3. The tagline

| Property | Value |
|---|---|
| Font | HWCigars (a serif with script first letter, a drop-cap shifted -14.4 px left), weight 400 |
| Size | 43.79 px (3.04 vw) |
| Letter spacing | -2.19 px (-0.05 em) |
| Line height | 42.04 px (0.96 em); two lines, height 73.6 px |
| Colour | rgb(247, 247, 238), opacity 1 |
| Box | x = 273.6 (container) / 288 (text), width 864 (60 % of window) |
| Path | slope -1.000, no fade, no transform except the -14.4 px drop-cap shift |

Offsets between word and tagline (tagline top minus word top): 263 px in Marketing, Agentic and Online; 458 px in Checkout and Operations (the chapter box is taller there). Tagline enters (top = 810) and leaves (bottom = 0):

| Chapter | Enters | Leaves | Length |
|---|---|---|---|
| Sidekick | 1425 | 2309 | 884 |
| Agentic | 9534 | 10417 | 884 |
| Online | 12143 | 13026 | 884 |
| Marketing | 25371 | 26254 | 884 |
| Checkout | 29666 | 30549 | 884 |
| Operations | 31732 | 32616 | 884 |

So the tagline leaves 160 to 460 px after the word, and in Checkout it is still on screen when the sheet top has already risen into the window (sheet top enters at 29779; tagline leaves at 30549), so the tagline passes over the sheet's top edge and over the sheet's first cards (visible at 30145 and 30280: tagline text over the pale cards).

---

## 4. The modern objects

| Chapter | Object | In the first frame of the chapter? | Motion measured | Fade or pop |
|---|---|---|---|---|
| Opening | Skateboard, bag, cup | Yes, all present at scroll 0 | Pink-pixel centre of the skateboard wheels: (526,737) at 0, (486,726) at 90, (418,683) at 180, (369,684) at 270; then the board turns on its edge (few pink pixels left) and wheels reappear at (453,683) at 450, (568,673) at 540, (613,670) at 630. Bag: (1354,439) at 0, (1368,461) at 90, (1388,502) at 180, (1390,526) at 270, (1357,529) at 360, (1283,510) at 450, (1217,467) at 540, (1203,449) at 630 (down and right, then back up and left toward the centre). Cup: (179,313) at 0, (151,304) at 90, then hidden by the figure | no |
| Agentic | Open book with cards, floating cards, phone and painted hand | Book and cards: present when the word is only 2 lines in (frame 9470 shows book fanned at the right); the book is seen from the earliest frame in which the word is visible. Phone and hand: NOT present at the start; the phone's top edge rises from the bottom at about 10010-10145 and the hand with the phone is up by 10415-10550 | book flies up-left across the word (from about (1230, 360) at 9605 to (850, 590) at 9875 and (410, 650) at 10100, read from frames); cards spin on the way; the phone rises as a video element 660 x 638 at x = 768 (y = 79 at 10800, scrolls 1:1) | Book and cards: no. Phone: it enters from below the window edge (slides in), no fade |
| Marketing | Billboard (a video face on a pole) | Yes, in the first frame in which the painting shows (25140) | Moves with the zoom; relative to the background it shifts left about 68 px and up a little between 25545 and 26220 (feature matches); the face's content changes (skater moves) while still | no |
| Checkout | Pink card in the woman's hand | Yes: present at 29290, rising into the picture (pink pixel centre y = 586 at 29200 to 499 at 29290 to 373 at 29470) | The card's centre does not follow the face. From 29470 to 29740 it goes down while the hat goes up (hat centre y 130 to 94). The word passes over it, so later figures are partly hidden | no |

---

## 5. The pale sheet (and the Agentic and Marketing panels)

### 5a. Sheet geometry (DOM, Marketing and Checkout)

| Property | Value |
|---|---|
| Element | one box, class light, colour rgb(247, 247, 238), text black |
| x and width | x = 288, width 1152 (80 % of window) to the right window edge; left margin 288 px shows the painting |
| Corner radius | 0 px; no clip, no mask, no shadow, no transform |
| Top edge | straight (Marketing, Checkout). In Sidekick a torn paper edge (raster drawn into the canvas; see frames 1890-2300) and the sheet spans the full width (x = 0 at 2295: it also covers the left column) |
| Speed | 1.000 of scroll, in all chapters; no parallax |
| Inner grid | 12 columns of 80.4 px, column gap 14.4 px, row gap 64 px, padding 20 px top, 14.4 px sides |
| Cards | 554.4 px wide (6 columns), x = 302.4 and 871.2 (gap 14.4 px); media 554 x 326 to 554 x 532 px; card total height 414-620 px; radius 0 px, no background, no shadow |
| Card text | title 14 px NeueMontreal 700 black (line height 15.4 px) 20 px below the media; description 14 px colour rgb(92,92,78); link label 11 px rgb(41,41,25) |
| Dense list panel | darker band rgb(220, 220, 208), full sheet width (1152 px), 419-435 px high; list rows are two columns of 6 grid columns; title 14 px black, description 14 px rgb(144,144,131) at x = 492 and 1061 |

### 5b. Where the sheet top enters (top edge = bottom of the window, y = 810)

| Chapter | Scroll at entry | Section top | Distance after section top | Share of chapter length | Sheet height |
|---|---|---|---|---|---|
| Sidekick (torn) | about 1960 | 1215 | +745 | 8.8 % | long (rest of chapter) |
| Marketing | 26967 | 25474 | +1493 | 37.5 % | 1678 px |
| Checkout | 29779 | 29455 | +324 | 15.7 % | 932 px |
| Operations | about 31820 | 31522 | +300 | 11 % | not measured |

Top edge reaches the top of the window: Checkout 30560 (39.4 px at 30550), Marketing 27777 (doc position) = 28587 scroll. Sheet bottom leaves the top of the window at about the chapter's end (Marketing 25474 of the next section equal to Retail's sheet end at 25474; Checkout at 31482).

### 5c. What the painting does behind the sheet

The painting is not dimmed and not pinned: its zoom and shift continue to the end of the hero (Checkout 29875), and the canvas is covered by the sheet from x = 288. In the 288 px left margin the painting stays visible all the way and the melt happens there (see section 6). The pale sheet leaves the painting at full brightness (measured mean value in the margin strip stays 40-56 in Checkout and Marketing).

### 5d. Agentic (no pale sheet) and Marketing's video panel

Both use a media box scrolling 1:1:
- Marketing: a video 1152 x 648 at x = 288; its top at y = 689 at 26400, 509 at 26580, 14 at 27075; top enters the window at 26521 and its bottom is at y = 797 at 26940, then the pale sheet (top y = 792 at 26985) follows after a 40 px gap. In my frames the video area is black where it had not loaded (the contact sheet shows black rectangles in several places); real content: a window with interface mock and search results.
- Agentic: a video 1169 x 657 at x = 274 (to 1443), y = 717 at 10800, -83 at 11600, -283 at 11800; the top enters the window at 10893, 1:1. Above it a 660 x 638 phone box at x = 768 (y = 79 at 10800, -121 at 11000, scrolls 1:1) over the painting with the hand. The painting is not pinned; the hand and picture drift up with the same 1:1 scroll while the video comes up. The panel has no corner radius (0 px) and the zoom of the painting stops.
- Text blocks ("Shopify Product Network" in Marketing at 26355-26760, "Shopify Agentic Storefronts" in Agentic at 10415-11090) sit on the painting before the video arrives and move 1:1.

---

## 6. The melt between chapters

Measured on the painting in the left margin strip (x 0-288, y 150-500), which stays visible beside the sheet. Columns: mean colour saturation / mean brightness / image sharpness (Laplacian variance) / % of pixels brighter than 200. The line-drawing stage is where saturation is near zero and sharpness is highest.

| Melt | Starts (colour starts to drain) | Lowest saturation (line drawing) | Colour back | Total | Next word enters | Notes |
|---|---|---|---|---|---|---|
| Opening to Sidekick | about 630 (burst at 675) | 945-990 (saturation 19-22 of 255, 6.6-8.4 % white pixels) | 1080 to 1215 (saturation 76 to 122) | about 630 to 1170 = 540 px (0.67 vh) | 808 (the word enters in the middle of the melt, before the line-drawing peak) | Burst at the fingertip gap, about (690, 330) |
| Sidekick to Agentic | before 9200 (not in range) | before 9200 | about 9335-9470 | not fully measured | 9270 | torn sheet bottom, engraved lines at the bottom of frame 9200 |
| Agentic to Online | 11540-11585 | 11630-11675 (saturation 22) | 11765-11810 | about 11540 to 11800 = 260 px | 11879 | narrow because the previous stage is a dark panel |
| Retail to Marketing | before 24600 | 24870-24960 (saturation 22-30, sharpness 5202) | 25050-25140 | start earlier than the measured range; end 25050-25140 | 25108 (word enters as the melt ends) | seen on the sheet's side edge and bottom |
| Marketing to Checkout | 28650 (saturation falls from 72) | 28830-28920 (saturation 5-10, sharpness 1813 at 28920) | 29100 (48) rising to 70 by 29415 | 28650 to 29100 = 450 px (0.56 vh) | 29208 (about 110 px after the melt ends) | |
| Checkout to Operations | 30685 (63 from 72) | 30865-30955 (saturation 3-6, sharpness 3831 at 30955) | 31135-31180 (93 to 105) | 30685 to 31180 = 495 px (0.61 vh) | 31274 (about 95 px after) | |

Stages (opening melt, read from frames and metrics):
- 0 % (scroll 630): painting full colour, soft white glow starts at the fingertip gap.
- 25 % (675 to 765): a white disc (radius about 90 px at 675) opens at (690, 330), then a ring of dark dots and white sparks about 180 px radius (765) with the line drawing inside the ring and colour outside.
- 50 % (about 810 to 900): line drawing covers most of the frame: grey and brown engraved lines with white contours, dark centre full of white sparks (sat 27-44).
- 75 % (945 to 1035): lowest colour (sat about 20): the picture is a pure grey line drawing with white sparks and large bright stars; the next picture starts to show beneath (1035: brightness peak 110, 12 % white).
- 100 % (1080 to 1215): colour returns from the line drawing, the next painting (Sidekick) fills the frame; at 1080 white swirling lines remain at the left edge, which are gone by 1215.

For the later melts (sheet in front): the line drawing appears where the painting is visible, which is the left margin (x < 288) and the strip below the sheet's bottom edge: white-grey outlines with shiny white contours and sparkle points, dark grey fill, and the next picture seen in colour below the sheet edge. A bright white contour line follows the sheet's edge at the point where the melt front crosses.

Line drawing colours (mean of bright pixels; dark pixels): white contour near rgb(235,235,228), engraved fill grey and brown-grey, dark ground near rgb(20-40) (read from frames; the mean brightness of the strip is 51-100 of 255 at the lowest saturation in Marketing to Checkout and 57-66 in Checkout to Operations).

---

## 7. The fixed interface

Left column (aside, fixed, x 0-288, full window height):

| Element | Measured |
|---|---|
| Edition title | at scroll >= 135: x = 12, y = 62, 165 x 71.5 px (three lines, bold sans, script "ai" in the middle); at 0-90 it is at x = 570, y = 193 inside a thin 340 x 464 frame at (550, 173) |
| Opening state | frame (550,173,340,464): title (570,193), tagline "A new world of commerce" 17 px at y = 366, list at (570, 414.5) |
| Hand-over to corner | happens between scroll 90 and 135 as a timed transition (not scroll-linked): by the 700 ms snapshot the title is at (12, 62), the list at (12, 526.5), the line of text under the title has opacity 0 |
| List | 12 items, each 145 x 16.9 px, pitch 16.9 px (17 px), first item y = 526.5, last about y = 712; NeueMontreal 700, 18 px, letter spacing -0.36 px, white rgb(255,255,255) (on a light sheet rgb(144,144,131)) |
| Numerals | roman numerals I to XII right-aligned at x about 157 (item right edge), serif, about 12 px, grey; not readable in the DOM (drawn by the style sheet); read from frames |
| Legal lines | bottom-left, x = 14.4, y = 766.7, 259 x 31 px: company line (small sans) and two serif lines at 10 px |
| Current chapter | the item with class "active"; in frames the name stays solid white and a dotted leader line runs from the name to its numeral. Others are the same white (no dimming measured in the DOM) |
| When the mark changes | exactly when the section top reaches the window top: Sidekick 1215, Agentic 9650 (section 9645), Marketing 25500 (section 25474), Checkout 29460 (section 29455), Operations 31540 (section 31522) |

Top bar (fixed, full width, 50 px, transparent):
- Left brand "Shopify Editions Winter '26": x = 12, y = 11, 208 x 28 px, Inter 14 px weight 500; Editions menu x = 260, 89 x 34 px; Search x = 373, 83 x 34 px; right: "Shopify.com" x = 1198, 99 x 34 px and the pill "Start for free" x = 1316.5, y = 8, 111.5 x 34 px, white fill, black 14 px text.
- States: the page sets three attributes: bar background (transparent or solid), bar theme (dark or light) and left-column theme (dark or light).
  - Opening: transparent, dark, dark.
  - Changes to solid background at about 1440 (between 1395 and 1440).
  - Left column turns light (list text rgb(144,144,131)) at 1845, which is about 60-100 px before the torn sheet top shows (first frame with the sheet 1890).
  - Bar turns light (brand text rgb(41,41,25)) at 2475, when the sheet reaches the top bar.
  - At the end of Sidekick: bar is light at 9200 (when the sheet bottom is still near the top), turns dark at 9470, left column is already dark at 9200.
  - In Agentic, Online, Marketing and Checkout the attributes stayed dark/dark all the way (my C and D ranges): the left column sits beside the sheet, never under it, so it does not need to change. The bar text stayed white over the sheet in the DOM values (the pill stays white with black text); frames show a white fade at the top under the bar where the pale sheet passes (contrast of the white text on it is low).
- The fixed left column, top bar and numerals do not move with the scroll.

---

## 8. Phone (390 x 844, range D)

Source: `dom/mD-*.json`, `frames/mD-*.jpg` (saved at 1x), sheet `M-checkout-phone-29900-32800.jpg`.

| Item | Phone | Wide window |
|---|---|---|
| Section box | Checkout 30374 to 32487 (2113 px, 2.5 vh); page 57,897 px | 29455 to 31521 (2066 px) |
| Top bar | 60 px tall, solid black, brand mark and two-line title at left (x 20, 140 x 40 px), "Start for free" pill in the middle, menu button at right; no left list while scrolling | transparent 50 px bar |
| Chapter word | NeueMontreal 700 72 px, letter spacing -2.16 px, line height 64.8 px, x = 12, box width 366 (full width minus 12 px each side); colour same cream; scroll slope -1.000 | 193.7 px, x = 288 |
| Word enters / leaves | 29845 / 30754 (909 px of scroll); 529 px before the section top; Operations 31985 / 32894 | 984 px; 247-407 px before |
| Tagline | HWCigars 28 px, letter spacing -1.4 px, line height 26.88 px, x = 12, width 366, 3-4 lines (height 100.8 px); enters 29950, leaves 30895; Operations enters 32090 | 43.8 px, two lines |
| Active chapter flips | 30395 (section top 30374) | section top |
| Sheet | full width (x = 0 to 390, flush edges), square corners; the sheet top (y = 844) enters at about 30122 and rises 1:1 (45 px for 45 px: y = 796 at 30170 to 77 at 30890), pinned under the 60 px bar by 30935 | x = 288 to 1440 |
| Sheet content | cards in a single column: width 366 at x = 12 (card 1 at y = 409.9, 311 px high; card 2 at y = 761, 329 px high at 30575), then the dense list as one column (title above description) | cards two per row |
| Sheet end | the sheet is gone by about 31610 (bottom edge under the bar); the next chapter's sheet top enters at about 32237 | |
| Painting | the hero picture changes crop between frames (face fills the width: at 30035 the face is large, at 30305 the hat and eyes) and the picture scrolls under the word; the zoom was NOT measured numerically (the flow masks were made for the wide window) | zoom 1.105 to 1.0 |
| Melt | line drawing on the picture is seen at 31925 (the bottom strip of the frame: engraved map lines, then colour) when the sheet has left | |

Differences: single column, edge-to-edge sheet, smaller type in the same proportions (the word is 18.5 % of the window width vs 13.45 % on the wide window), bar is solid and taller, no left list.

---

## 9. Timing that is not tied to scroll

Test: from rest at 29300, a 400 px move to 29700, recorded with a frame stream and an in-page scroll log. The test machine renders about 4 frames a second (page animation frame about every 250-300 ms; a screenshot takes 1.4-1.7 s), so timings below are coarse.

| Input | Page scroll reaches 29700 | Picture (difference to the final picture, 0-255 mean) |
|---|---|---|
| Direct scroll set (instant) | at once (first sample 306 ms) | 55.2 at 0-286 ms, 39.6 at 536 ms, 39.2 at 786 ms, 0.5 at 1019 ms, then 0.6, 0.5, 0.4, 0.3, 0.2 up to 2.2 s |
| Wheel, one 400 px notch | first change at 1213 ms (the machine was slow to deliver the wheel event), 29669 at 1213 ms, 29697 at 1473 ms, 29700 at 1732 ms (smooth glide about 520 ms from first change to within 1 px; a steep ease-out) | 55.1 until 1215 ms, 45.6 at 1465 ms, 40.2 at 1715 ms, 10.8 at 1981 ms, 2.9 at 2215 ms, 1.0 at 2465 ms, 0.8 at 2698 ms |
| Four wheel notches of 100 px | glide in four segments over about 2.1 s (29390 at 861 ms, 29491 at 1452, 29587 at 1959, 29688 at 2445, 29700 at 2930 ms) | 53.0 at 1154 ms down to 0.8 at 3820 ms, 0.2 at 4087 ms |

Reading: the page text follows the (smoothed) scroll value in the same frame. The painting is redrawn within about 0.5 s after the scroll value changes (in the direct case the picture moved from the old to the new state between 286 and 1019 ms). After the picture has jumped there is a small residual change (difference below 0.6) for 1-2 s: sparkles and video. A wheel notch is eased over about 0.5 s; I could not separate the smoothing of the scroll from the redraw delay of the canvas.

---

## Not measured or uncertain

- The zoom anchor point: only roughly (y between 0 and -300 above the window top, x about 550-760); it is derived from the translation to scale ratio and varies with noise.
- The zoom in Operations (only 360 px of its hero is in my range) and the opening (no clear zoom; small oscillations).
- The melt starts for Retail to Marketing and Sidekick to Agentic (they begin before my range). Melt "stage" colours are described from frames and mean values only; I did not extract exact line colours.
- Phone: the zoom of the picture, the parallax and the melt were not measured numerically; only DOM positions and frame reading.
- Parallax speeds of single layers (card, hair, leaves, sphere) were not isolated one by one. The tables give residuals per region, not layer speeds. Card and bag paths were tracked by pink pixels and the word covers the Checkout card from about 29560 to 29700, so the card path after that is not reliable.
- The video panels (Marketing, Agentic) show black or half-loaded frames in my recordings (video not playing in this browser). Their contents and the text positions on them were not measured.
- Numerals (roman) and the dotted leader of the active item are drawn by style rules, so only read from frames (sizes about 12 px; the leader width not measured).
- The torn sheet edge (Sidekick) shape and the exact sheet top scroll for Sidekick and Operations were read from frames, not from the DOM.
- Timing at rest and for jumps was taken on a slow, software-drawn browser (about 4 frames a second); real figures on a normal machine will be faster. The "resting" screenshots were 1.4-1.7 s apart, not 0.5 s.
- The sheet corner radius, shadow and the card radius are 0 in the style values; the torn edge and the soft painted edges inside card pictures are raster content and were not measured.
- The top-bar colour over the pale sheet: DOM values stay white while frames show a pale fade; I did not confirm which one a viewer would perceive as the final look.
