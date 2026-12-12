# Reference study, part by part

**What this is.** A scene-by-scene reading of the reference page (Shopify Editions Winter '26, "The Renaissance Edition", on a 1440 x 810 desktop window, 51,924 px tall, 64 viewport heights). It is a description of structure, screen arrangement and motion for our own original site. Nothing from the page is saved here: no picture, text, file or code. Headings of feature blocks are used only as short labels.

**How it was read.** 115 frames taken every 405 px (half a viewport) from 0 to 46,170, plus 13 more frames over the end of the page (46,575 to 51,114, the last possible scroll position), the DOM structure, the list of files the page loads, and the phone-size contact sheet. Motion is read from consecutive still frames, not from video (see "Not verified").

**Units.** 1 vh = one viewport height = 810 px of scroll. Scroll positions are page pixels.

---

## 1. The fixed interface

Everything below stays on screen while the page scrolls. The pictures and the sheets move underneath it.

| Element | Where | What it does |
|---|---|---|
| Top bar | Full width, 50 px high, transparent, always on top | Left: "Editions" with a small drop-down arrow, then "Search" with a magnifier, side by side starting about 130 px in. Right: a plain text link to the main company site and one pill button "Start for free". No logo on desktop; the edition title is in the left column instead. |
| Edition title | Top-left corner, under the bar, about 12 px in. Three short lines of bold sans: "The / Ren///ssance / Edition". The middle syllable is replaced by slashes in the script style | Stays the whole way. Only its colour changes. |
| Chapter list | Bottom-left, a column about 70 px wide plus a numeral column. Twelve lines, tight (about 15 px pitch), bold sans at body size. Roman numerals I to XII in a second column, flush right, small | Always visible. Under it, three tiny legal lines (company line, terms, privacy). It is a position marker, not a menu you need to use. |
| Current-chapter marker | In the list | The current chapter name is solid; the others are lighter (grey on pale sheets, white on dark paintings). A line of dots / dashes runs from the current name to its numeral ("Developer ------ XII"). Moving to the next chapter moves the marker one line down. |
| Opening state of the list | Centre-left, inside a thin 1 px frame together with the title and the line "A new world of commerce. 150+ product updates." | It is the same list; during the first half viewport of scroll it travels from this frame to the bottom-left corner and the title shrinks to the top-left corner (frames 0 and 405). |

**Colour change over light scenes.** The page has a "dark" and a "light" interface state, set per scene (read from the page's own flags). Over paintings: the list, title and bar text are warm white, the pill is white with dark text. Over the pale reading sheets: the list and title go mid-grey, the bar text goes black, the pill turns black with white text. The change happens at the moment the sheet covers the left column, not gradually, and so it is seen about twenty times in one scroll. In chapter XII the whole chapter is on pale paper and the interface stays in its dark-text state.

**On a phone.** There is no left list while scrolling. The bar becomes: a small logo mark with a two-line edition title at left, the "Start for free" pill in the middle, a two-line menu button at right, on a black strip. The chapter list appears once, inside the framed box of the opening (with large numerals). See section 6.

---

## 2. The rhythm of one chapter

One full-screen painting layer is fixed behind everything (a sticky stage). Text and sheets are ordinary page content scrolling over it. Each chapter does this, in this order:

1. **Arrival (about 0.5 vh).** The previous chapter's stage melts into white engraved lines with sparks; the new painting forms out of the lines. The giant word is already entering from the bottom edge, bottom-left, on the left margin (starts 20% in from the left).
2. **Hero hold (about 1 vh).** The painting is full screen. The giant bold word rises from the lower third to the top of the screen at normal scroll speed (it moves about 405 px per 405 px of scroll, so it behaves as plain page text). Under it the serif line with a script first letter follows about one line behind. Meanwhile the painting itself moves: the camera pushes in a little, and the modern object and background layers shift against the figure.
3. **Word and line leave (about 0.5 vh).** The word scrolls off the top first, the line after it, up behind the top bar. As they go, the first pale sheet rises from the bottom edge underneath them; the line is still visible over the sheet's top edge for a moment. On chapters I and III the sheet's top edge is torn paper; on the later chapters seen it is a straight, hard edge.
4. **Feature blocks on the sheet (variable).** The sheet fills the content column (starts 20% in from the left, about 1150 px wide) while the left list stays over the painting beside it, so the painting remains visible in the left margin. Order inside every chapter: (a) one or two wide feature cards, (b) rows of two or three cards, each card a painted texture, a glassy interface mock, a title, two lines and a small link; (c) at the end, a dense two-column list of small items (title left, grey one-line text right). Chapters with few updates skip (a). Chapters I and XII add sub-headings between groups.
5. **Hand-over (about 0.5 to 1 vh).** While the last list scrolls out, the painting behind has begun to dissolve into engraved white lines (visible at the sheet's bottom and side edges), and the next chapter's painting is already showing under the departing sheet. When the sheet's bottom edge leaves the top of the screen, the new painting is full screen and the next word is arriving. There is no empty screen and no hard cut between chapters.

Approximate lengths in vh: hero (steps 1 to 3) about 1.5 to 2; sheet 0.5 per two-card row, 0.6 for a wide card, 1 for a dense list of 8 to 10 items; hand-over 0.5. Chapters with a 3D hero (II, IV) stretch the hero hold to 3 to 6 vh.

---

## 3. The parts

Scroll ranges and lengths are from the page's section boxes. Block counts are what is visible on the sheet or stage.

### Opening (0 to 1,215 px; 1.5 vh)

- **Scene idea:** Two robed figures leap toward each other across a cloudy sky over parkland, almost touching fingers. Modern items fused in: a pink skateboard at the bottom, a bright pink shopping bag held by the right figure, a takeaway cup in the left figure's hand, trainers on the left figure. Meaning: the "creation of Adam" gesture, but the two are shoppers; commerce as a classical encounter.
- **Formation:** Figures fill the middle, split by the gap between the fingers. The framed title box with the list sits left of centre, over the trees. Skateboard bottom-left in front of everything. Bag right, in front of the figure.
- **Motion:** 0 to 405: the title box and list slide out to the corners; the skateboard rises from bottom-left toward the centre and turns upright; figures drift apart slightly. 405 to 810: the skateboard is in front of the left figure, a burst of white sparks opens between the two fingertips and the painting starts to turn into engraved outline from the burst outward (frame 810, half painted, half line drawing). 810 to 1215: the outline spreads, then the next painting forms.
- **Inside:** nothing; only title, one-line promise, list.
- **Length:** 1.5 vh. **Palette:** day sky, cream and grey clouds, dark green trees; hot pink as the single accent.

### I. Sidekick (1,215 to 9,645; 10.4 vh)

- **Scene idea:** A night-time portrait of a young nobleman in plum velvet and a ruff, wearing a bright purple eye mask, working at a laptop on a table, with a brass armillary sphere beside him, under a starry navy sky. The assistant theme: the mask makes him a masked helper ("sidekick"); the laptop is the work. The purple is the product's colour.
- **Formation:** Head at the upper right, body across the bottom. The word starts bottom-left (beside the sphere) and rises to the top, crossing the head; the serif line sits under it and passes over the laptop. The sphere is bottom-left in front of the figure; stars drift in the background.
- **Motion:** 1215 to 1620: the picture pushes in (head larger, sphere moves toward the left edge), stars shift. 1620 to 2025: the word leaves, the line follows, a small video card with a play button rises under the line. 2025 to 2430: the sheet rises with a torn edge.
- **Inside the chapter** (in order):
  1. Sub-heading (serif, script capital) "Insights, proactively delivered": 1 wide card with a looping interface mock (a report with a coloured gradient disc).
  2. Sub-heading "Complexity, delegated": 1 wide card where prompt bubbles float up and fade; 1 wide card where a workflow chart sits among 3D skate-shop objects floating around it (beanie, wheels, a deck); 1 row of two cards on olive and moss painted textures.
  3. Sub-heading "Designs, refined": 1 wide card with a storefront mock and expanding concentric rings; 1 row of three cards (photo editor, phone, email editor) on teal, moss and plum textures.
  4. Sub-heading "Tedious tasks, simplified": 1 wide area where slash-command words float in a loose cloud; 1 row of two cards; then a dense list of 7 small items.
  Total: 4 sub-headings, 3 wide cards, 3 rows (2, 3, 2 cards), 1 dense list; about 12 cards.
- **Length:** 10.4 vh (hero 2, sheet 7.5, hand-over 1). **Palette:** night navy and plum on the hero; sheet cream-grey with violet interface accents. At 9315 the sheet's torn lower edge reveals the next scene (a dark library with a cat) before the next word arrives.

### II. Agentic (9,645 to 12,254; 3.2 vh)

- **Scene idea:** A dark library; a seated woman in a rust gown, hands folded in the pose of the best-known portrait of a woman in front of a landscape window, but here the window is a library. Modern items: a 3D open book or folded catalogue sheet floating in front of her, small floating cards, then a painted hand holding a real phone screen in front of the picture. The AI-chat shopping theme: the sitter is the "agent"; products float out of her library into a chat on the phone.
- **Formation:** Sitter lower centre-left; the book and cards float in front, drifting across the word so some letters are partly hidden behind a card. The hand and phone come from the lower right, in front of her.
- **Motion:** 9720 to 10125: word rises; the 3D book opens and its pages fan out; cards spin up. 10125 to 10530: camera lifts; the hand with phone rises from the bottom; the feature text appears over the painting (no sheet). 10935 to 11340: the picture is cropped to a band at the top; below it a wide dark panel with a purple field and a collage of phone screens slides up. 11745: the panel becomes a rail of white product cards over black with engraved lines at the left edge; then a hand-over to Online.
- **Inside the chapter:** 1 feature shown in three stages: (a) text over the painting with hand and phone; (b) a collage panel of 6 phone chat screens in 3 sizes; (c) a card carousel with a play button. No dense list.
- **Length:** 3.2 vh. **Palette:** brown-black library, rust red, cream skin; the phones are white. The only chapter with no pale sheet.

### III. Online (12,254 to 17,892; 7 vh)

- **Scene idea:** A person seen from behind in a white shirt and red velvet cloak, drawing on a board with a pencil, between a screen full of code at the left and a vast red drape and cloudy blue sky. The board holds a wireframe of a store page. Meaning: the maker of the storefront as an old-master painter at the easel; the code screen is the studio. (The owner singled this screen out.)
- **Formation:** Figure centre-right, back to us; code screen left, board right; red drape across the top. The word rises from lower-left across the figure's shoulder to centre; the serif line sits below it across the cloak.
- **Motion:** 12150 to 12555: slow push-in; the word rises; the drape sways slightly. 12960: the sheet rises with a torn edge across the figure's back.
- **Inside the chapter:** 1 wide card with a drawn A/B split (two storefronts, two large percentages, thin lines radiating); 1 wide card with a storefront on a vertical timeline with date chips; 1 wide card with agent chat bubbles floating around two store thumbnails; 1 row of three cards (editor, phone, plugin); a dense list of 17 items in two columns on pale paper over the dark painting; then a closing feature on black with an engraved drapery texture (a heading, one line, a small link) and a full-width video of a hand holding a phone, 2 stages.
- **Length:** 7 vh. **Palette:** blue sky, red velvet, cream; then charcoal, black and white engraved texture for the closing block.

### IV. Retail (17,892 to 25,474; 9.4 vh)

- **Scene idea:** A Renaissance loggia or library: marble counter, arches opening on a Tuscan landscape, a wall of skateboard decks hung like framed panels, shelves of decks. Modern items fused in: real 3D POS hardware (a hub box, a tablet on a stand, a card reader, a scanner, pink wheels and gold trucks of a skateboard on the counter). The hall becomes the shop; the 3D box is the hero.
- **Formation:** The word sits upper left over the wall of decks, the serif line under it, the hub box huge in the lower centre. The counter is lower right.
- **Motion:** The longest camera journey on the page, about 6 vh without a sheet: 18225 the box is big and close; 18630 it rotates and passes in front of the word, ports facing us; 19035 the first text block appears; 19440 the box tilts, the camera pulls back and shows the counter with the tablet; 20250 the camera drops to table height with items laid out; 20655 text switch; 21060 the room goes dark around a small floating box, the camera looks up; 21465 the camera tilts to a coffered ceiling; 21870 to 23085 the ceiling has round openings painted with doves and clouds, and the hub is shown exploded in mid-air, turning to show its underside and internals, with a short icon list at the left.
- **Inside the chapter:** 3 text stages over the 3D scene (each a bold heading, 2 lines, a small link); the third adds a list of 5 icon rows. Then the sheet (straight edge): 1 row of two cards (scanner on green silk with a red laser; subscriptions on a tablet), 1 row of three cards (counting, customisation, delivery), a dense list of 12 items. At the end the sheet leaves over a calm landscape painting, which becomes Marketing.
- **Length:** 9.4 vh. **Palette:** warm terracotta, marble and ochre; blue-gold ceiling; hardware charcoal; pink accents on wheels.

### V. Marketing (25,474 to 29,455; 4.9 vh)

- **Scene idea:** A romantic forest-and-lake landscape with a shepherd and goats at the right and, in the trees, a modern roadside billboard showing a skater. Meaning: advertising invades the pastoral picture. The owner said this fusion works particularly well.
- **Formation:** Billboard upper centre-right on a pole among trees; the word lower-left, rising to the top across the billboard base; the serif line below; the shepherd and goats bottom-right stay uncovered.
- **Motion:** 25515 to 26325: gentle push in; the billboard face changes between frames (the skater moves, a short loop); tree layers shift. 26730: instead of a torn sheet, a wide black panel with an interface video rises.
- **Inside the chapter:** 1 wide feature on black with an interface video (play button) in 2 stages (panel, then a close-up search-results mock); 1 row of two cards (campaign mock on moss, phone message on plum); 1 row of two cards (translation form on ochre, segment search on teal); a dense list of 8 items.
- **Length:** 4.9 vh. **Palette:** olive-green and gold daylight, blue-grey hills; the sheet is cream.

### VI. Checkout (29,455 to 31,522; 2.6 vh)

- **Scene idea:** A portrait of a young woman with long red hair in a pink knitted hat, holding up a bright pink payment card; a lake and mountains behind; large leaves frame the left. Meaning: a classical sitter showing her card; payment as presenting your credentials.
- **Formation:** Face centre; the card at her lower left; the word starts across her chest at the bottom and rises to the top, passing in front of the card; the serif line below it. A small blue bird crosses the sky in one frame.
- **Motion:** 29565 to 29970: word rises to the top; leaves sway; 30375: the sheet is up and the hat peeks above its edge.
- **Inside the chapter:** 1 row of two cards (a payment button on green leaves, a checkout editor mock); a dense list of 8 items.
- **Length:** 2.6 vh (shortest chapter). **Palette:** blue lake, green leaves, red hair, hot pink as the single accent.

### VII. Operations (31,522 to 34,258; 3.4 vh)

- **Scene idea:** A group portrait of five richly dressed figures (varied ages, faces, costumes) around a glowing 3D globe, in the manner of a Northern Renaissance group portrait. Meaning: the people who keep a business running, gathered around the world. The owner noted it suits talking about a team.
- **Formation:** The globe in the middle, lit from within, at the table edge; faces in a row behind it; the word lower-left across the globe and the left figure's chest; the serif line below it, also across the globe.
- **Motion:** 31590 to 31995: globe turns slowly, its light pulses; word rises; 32400: the sheet rises. At 33615, on the right side, the painting has turned into engraved white lines (a draped shoulder), showing the melt.
- **Inside the chapter:** 1 row of three cards (transfer table, phone checkout, smartwatch); a dense list of 19 items; then hand-over.
- **Length:** 3.4 vh. **Palette:** dark teal and green, gold brocade, warm skin tones.

### VIII. Shop app (34,258 to 36,534; 2.8 vh)

- **Scene idea:** An equestrian portrait: a young figure in a green and red cloak and a bright purple baseball cap beside a white horse, holding a purple phone, with a dark rocky night sky. Meaning: the mounted noble becomes a shopper on the move; the purple is the app's colour.
- **Formation:** Figure left of centre; the horse's head lower right; the word crosses the horse's neck and the phone; the serif line below.
- **Motion:** 34425: push-in; the horse's head turns slightly; star-like specks drift; 34830: word at the top.
- **Inside the chapter:** 1 row of three tall phone cards (a store page, a deals feed, a shoppable video feed) on ochre, teal and moss; a dense list of 3 items. At the end a detail of a painted figure's pink sleeve fills the screen under the leaving sheet (the next scene forming).
- **Length:** 2.8 vh. **Palette:** deep blue night, green cloak, white horse, violet accent.

### IX. B2B (36,534 to 39,298; 3.4 vh)

- **Scene idea:** Two figures on a palace terrace: a young man in a grey-blue jacket holding an open silver laptop, and a woman in a peach-pink dress, facing each other, with arches and a garden behind. Meaning: a deal across a table in a pre-Raphaelite courtyard; business to business.
- **Formation:** Figures centre-left; the laptop lower centre; the word lower-left over the man's lap; the serif line lower right over the woman's dress.
- **Motion:** 36450 to 36855: push-in; word rises; 37260: sheet; foliage in front of the arches sways.
- **Inside the chapter:** 1 row of two cards (shoes on teal, payment panel on plum); 1 row of two cards (a retailer search mock, a payment-request mock); a dense list of 12 items.
- **Length:** 3.4 vh. **Palette:** muted green, grey-blue, peach.

### X. Finance (39,298 to 41,576; 2.8 vh)

- **Scene idea:** A night garden; a woman in a pink and white gown throws her arms up, coins flying; she holds a modern phone showing a green finance screen. Meaning: a classical allegory of fortune, with coins in the air ("getting that coin").
- **Formation:** Figure lower centre; the phone in her raised hand, upper left; coins scatter across the upper half; branches frame the sides; the word lower-left; the serif line below.
- **Motion:** 39285: coins hang in mid-air at different heights, each turning; 39690: a moon-glow rises; word rises; at 40905 engraved white lines (a hand) are visible at the sheet's lower right.
- **Inside the chapter:** 1 wide card plus two narrow cards (a request-funds mock, a transfer-rules mock, a black staff card); a dense list of 9 items.
- **Length:** 2.8 vh. **Palette:** near-black green-brown, pale pink and cream, copper coins, mint green on the phone.

### XI. Shipping (41,576 to 43,669; 2.6 vh)

- **Scene idea:** A cheetah in a gold-trimmed red cloak walking along a stone ledge with an orange parcel with a shipping label on its back; a small church tower behind; a glowing golden key in the sky. Meaning: "cheetah-fast" parcel delivery as a noble animal portrait; the key is the unlock.
- **Formation:** Cheetah centre; the parcel on top of it; the word crosses the animal's body low; the serif line below; the key upper right.
- **Motion:** 41310 to 41715: the cheetah enters, the cloak hangs; 42120: the key turns and glints, the camera is steady; 42525: the sheet rises.
- **Inside the chapter:** 1 row of two cards (a return label on plum, a package picker on green); a dense list of 5 items.
- **Length:** 2.6 vh. **Palette:** dusk blue-grey sky, gold, orange parcel, olive.

### XII. Developer (43,669 to 51,924; 10.2 vh, the end of the page)

- **Scene idea:** A different treatment: not an oil painting but a sepia drawing in chalk or pen on aged paper. A woman in profile wears large modern headphones and raises one finger, with faint notebook sketches and machine diagrams around her. Meaning: an inventor's notebook page with a modern listener; the only chapter that switches to a drawing, because it is about building.
- **Formation:** The figure on the right half; the word in dark olive (not white) lower-left; the serif line below, also dark.
- **Motion:** 43740 to 44145: word rises; 44550: the sheet rises and it is parchment-coloured, so sheet and background are nearly the same tone.
- **Inside the chapter:**
  1. Group "Agentic Commerce": 1 wide card with a dark dashboard behind a phone; 1 row of two (code and a floating deck; a checkout panel).
  2. Group "Sidekick": 1 row of two (app list mock; chat panel).
  3. Group "Apps + Themes": a list of 3 items.
  4. Group "Platform + Tools": 1 wide card with a full-width video (a person at a desk, play button, text on the video); 1 row of two (code with a floating deck; chart nodes); 1 row of two (flowchart; code); a dense list of 9 items.
  5. Group "Storefronts + Extensions": 1 row of two (a phone app screen; code); then a dense list of about 20 items (title left, text right, no pictures) which runs to the end of the page.
  Sub-headings here are bold sans, not serif.
- **Ending / footer:** None as a screen. After the last list item the page ends at 51,924 (the last frame, at maximum scroll, shows the list with blank paper below). The only footer content is the three tiny legal lines in the fixed left column. There is no closing painting, call to action or sign-off panel.
- **Length:** 10.2 vh (hero 1.5, sheet 8.7). **Palette:** parchment and pale grey-green paper, olive-black text, a few pale teal and green card textures; code cards dark charcoal.

---

## 4. Catalogue of screen types

The working table. Every distinct kind of screen or block seen anywhere.

| # | Screen type | Description | Chapters |
|---|---|---|---|
| 1 | Framed title opening | Full painting; a 1 px frame left of centre holding title, one line, chapter list | Opening |
| 2 | Chapter hero | Full-screen painting, giant plain bold word lower-left (starts 20% in), serif line with script first letter beneath; word and line rise with scroll | Opening to XII |
| 3 | Melt transition | White burst, picture turns to engraved line drawing outward from the burst, sparks, next picture forms from the lines; lines also visible at sheet edges | Opening to I; every hand-over |
| 4 | Torn-edge sheet rise | Pale paper sheet with a ripped top edge rises over the painting | I, III |
| 5 | Straight-edge sheet rise | Same sheet with a hard straight top edge | IV to XII (II uses a panel) |
| 6 | Wide feature card | One card across the whole column: a mock, title, short text, one small link | I, II, III, V, X, XII |
| 7 | Looping interface mock | Glassy product screen playing a short loop; the card's art | I to XII |
| 8 | Floating-object card | A mock surrounded by 3D objects or bubbles floating around it | I, III |
| 9 | Two-card row | Two equal cards side by side on painted textures | I, III, IV, V, VI, IX, XI, XII |
| 10 | Three-card row | Three cards, often with tall phones | I, III, IV, VII, VIII |
| 11 | Wide plus two narrow | One wide card and two narrow cards in a row | X |
| 12 | Phone-card row | Three tall phone mockups on painted colour fields | I, VIII |
| 13 | Dense two-column list | Small items: bold title left, grey one-line text right, rows tight; on pale paper | I, III to XII |
| 14 | Serif sub-heading group opener | Script-initial serif line as a heading above a group of cards | I |
| 15 | Bold sans sub-heading group opener | Plain bold heading above a group, on parchment | XII |
| 16 | Camera-flight text stages | Text blocks swap in over a 3D scene while the camera moves round a product | II, IV |
| 17 | 3D object in a painting | A real 3D item (book, hub, tablet, globe, key) in front of or inside the painting, moved by scroll | II, IV, VII, XI |
| 18 | Exploded product view | The product opens in mid-air; internals shown; icon list at the left | IV |
| 19 | Painted hand with real screen | A painted hand holds a real phone screen; the picture continues around it | II |
| 20 | Phone-screen collage panel | Wide dark panel with 5 to 6 phone chat screens at mixed sizes | II |
| 21 | Product carousel panel | Row of white product cards over black | II |
| 22 | A/B comparison graphic | Two storefronts with large percentages and radiating thin lines | III |
| 23 | Timeline graphic | Store image on a vertical timeline with date chips | III |
| 24 | Agent bubble cloud | Chat bubbles with small avatars floating around two thumbnails | III |
| 25 | Full-width video panel | Muted video in the content column with a play button, on black or paper | III, V, XII |
| 26 | Engraved-texture feature on black | Feature text over an engraved drapery drawing, then a video | III |
| 27 | Painting in the left margin | The painting stays visible beside the sheet, left of the content column | I to XII |
| 28 | Radar rings over a mock | Concentric blue rings pulse around a storefront mock | I |
| 29 | Slash-command word cloud | Faint words drifting in a net on pale paper | I |
| 30 | Code card | Dark code editor floating over a pale card with a floating item | XII |
| 31 | Parchment chapter | Chapter on paper, drawing hero instead of painting, dark word, dark-text interface | XII |
| 32 | Detail crop of next painting | Part of the next painting shown under the departing sheet | I to XI |
| 33 | Fixed interface | Top bar, title, chapter list, legal lines (section 1) | all |
| 34 | Page end | List runs to the last pixel; no footer panel | XII |

Most used (every chapter): 2, 3, 5, 7, 13. Rare: 4, 11, 20, 21, 22, 23, 29, 31.

---

## 5. Painting sources

**Evidence (from the file list, not from looking).**
- The page loads one background picture per chapter as a compressed GPU texture, with names like `Hero-bg-hires`, `Agentic_Bg_windowscene`, `Online_bg-brighter`, `Marketing_bg_retouched`, `Checkout_bg_diffuse`, `B2B_Bg_Dark`; 14 such textures in all. It also loads 13 per-scene timeline files, 38 3D model files named by chapter and date (hero objects, the hub, the globe, the key, a rigged open book), 8 looping interface-animation files, 10 short web videos plus 9 mp4s, and 107 small web images (card textures and posters).
- "retouched" and "brighter" in names show someone edited a base picture by hand. "diffuse" suggests the picture is also used as a lit texture in the 3D stage. The file names give no source, artist, museum or licence.
- The objects (hub, tablet, scanner, book, key, globe) are made 3D models; the figures and rooms are flat pictures behind and around them.

**What the frames show.**
- The style is consistent across twelve chapters (oil-paint surface, period costume, one saturated modern object). The Developer chapter changes to a chalk drawing.
- Some compositions echo known types: a seated woman before a landscape window (Agentic), a group around a globe in Northern Renaissance dress (Operations), a mounted figure with a white horse (Shop app), an animal portrait with a cloak (Shipping), a notebook page of sketches (Developer). The echo is of a type, not a visible copy of one picture.
- The casting is varied and the modern items are fused with matching light and brushwork. A skater billboard in a classical landscape, a pink card in a sitter's hand, a cheetah carrying a parcel and a headphone drawing cannot be in any original work.

**Assessment (a guess, marked as such).** Most likely: **newly made pictures in an old-master manner** (painted, generated or composited), then retouched, with period works as reference for composition and costume. A mix in which some parts (skies, landscapes, ceilings, clouds) are real public-domain painting crops is possible and cannot be ruled out. Nothing in the files confirms either. The safe reading for us: treat them as new images built in an old style, with modern objects added as separate layers, and do not assume any one of them is a real historical work. Our own scenes should be made as original pictures using the same layered approach (background picture, figure layer, front-layer objects).

---

## 6. Phone layout

From the phone-size contact sheet and the first study.
- The bar becomes a black strip: logo mark with a two-line title at left, the "Start for free" pill, a menu button. No left column while scrolling.
- The opening shows a cropped, taller version of the two leaping figures with the skateboard at the bottom; the framed title box holds the list with large Roman numerals and wide tap spacing.
- Each chapter has a still painting made for phones (portrait crop) with the light burst and the word and serif line on top. The word is much smaller relative to the screen; the serif line wraps to 3 lines; in the Sidekick frame the word and line sit on a solid black block that cuts into the painting.
- No 3D models load on a phone (first study), so chapters II and IV have no camera flight; their stages are stills.
- Cards stack in one column at full width; each keeps title, 2 lines and a small link. Wide-plus-narrow rows become single cards.
- The dense list becomes a stack of titled items with the grey text under each title, on a dark or pale background depending on the scene.
- The sheet still rises over the painting.

---

## 7. Not verified

- **Motion was read from still frames only.** Frames are half a viewport apart (405 px). Anything faster than that (easing, how fast the burst opens, how the word eases at the top, particle motion, whether the painting moves by itself when you stop scrolling) is unknown. No video of the scroll was recorded.
- **Time-based loops** (video panels, interface mocks, the billboard face, the bird, the coins) were seen as single frames; whether each loops, plays once or waits for a click is unknown.
- **The melt transition** is seen at one or two frames per chapter. Its exact path, duration and point of origin per chapter were not checked frame by frame.
- **Sheet edge style** (torn versus straight) is true for the frames seen; a torn edge in a chapter could have been missed between frames. Sheet-rise moments are approximate.
- **Counts** of cards and list items come from the frames and the page's heading list; a dense list may be off by one or two. Item text was not recorded.
- **Colours** are read from reduced frames and the first study; they are approximate.
- **Pointer response** (the camera moving with the mouse) was not tested here; the first study reports it.
- **Painting sources** are guessed from file names and looks only (section 5).
- **End of page:** the last frame (scroll 51,114, the maximum) was captured and shows no footer panel. Whether a footer appears under other conditions (another window height, a late-loading part) was not tested.
- **Phone details** come from one contact sheet of 8 frames at one phone width.
- **Hover and click states** (the drop-down, search, links, the chapter list) were not tested.
