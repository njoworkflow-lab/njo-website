# Reference study

**Studied:** Shopify Editions Winter '26, "The Renaissance Edition" (`shopify.com/editions/winter2026`), on 10 Dec 2026, in a real browser at 1440×900 and at phone size, scrolled end to end. This file records what the page does and how, in our own words and numbers. It is a style and method reference. **No file, picture, 3D object, text, typeface file or code from it is in this repo, and none may be added.** Screenshots and downloaded code used for the study are kept outside the repo.

## What it is

One long page, about 54,000 px tall at 1440 px wide (about 60 screens), in twelve chapters after an opening. Counted in the page: 13 scenes, 38 3D model files, 40 compressed GPU textures, 27 animated interface files, 77 short videos, and several hundred small images. One full desktop scroll downloaded about 75 MB (about 27 MB video, 20 MB 3D models, 10 MB textures). A phone-size visit loaded no 3D models.

## The seven building blocks

1. **One 3D stage behind the whole page.** A single fixed full-screen canvas. Each chapter is a painting split into layers with real 3D objects inside, so the camera can move through it. A second small canvas appears inside the content for one product feature.
2. **The scroll is the play button.** Each scene has its own timeline (camera position, rotation, field of view and target; object transforms; light; bloom; particle opacity), about ten seconds long at 30 frames a second, mapped to the scroll. Scrolling back plays it in reverse. The pointer pans the camera by about ±0.05 and tilts it by about ±0.02.
3. **The melt between chapters.** A light bursts at a point in the picture; from that point outward the painting turns into white engraved lines (an edge-detect of the picture) with sparks; the next painting forms out of the lines; the chapter word rises. One effect, used for every chapter change. Ambient gold particles and butterflies drift in some scenes.
4. **Three kinds of lettering.** A huge plain bold word for the chapter; an elegant narrow serif for the lead sentence and for card text; one calligraphic capital at the start of the lead.
5. **A quiet reading sheet.** After each scene a pale sheet slides up over the stage. It holds serif sub-headings, feature cards (a painted texture, a glassy interface mock that loops, a title, two lines, one small link), in rows of two or one wide and two narrow, and then a dense two-column list of smaller items.
6. **Always knowing where you are.** A fixed list of all chapters on the left with Roman numerals in a second column; the current chapter is marked with a line. A slim top bar stays in place.
7. **A lighter version for phones.** Each chapter has a still painting made for phones, shown with the light burst and the lettering on top. The chapter list sits inside the opening. Cards stack in one column.

## Art direction

Old-master oil paintings with a few bright modern objects in each: the opening shows two robed figures reaching toward each other across a sky, with a hot-pink skateboard and shopping bag; later scenes include a masked portrait with a laptop and an armillary sphere, a portrait with a phone, drapery and clouds, a vaulted hall with 3D hardware, a landscape with a billboard, a rider with a cap and a phone, a figure among falling coins, and an animal carrying a parcel. The joke is always the same: a serious old painting with one modern commercial object. **Our scenes use the same manner and the same kind of joke with NJO's own subjects; none of these compositions is redrawn.**

## Measured style (laptop, 1440 px wide)

| Part | Measured |
|---|---|
| Chapter word | Neo-grotesque, bold; 194 px (13.45% of the width); line height 0.9; letter-spacing −3%; warm white `#F7F7EE`; starts 20% in from the left |
| Lead sentence | Narrow display serif, regular; 44 px (3.04% of the width); line height 0.96; letter-spacing −5%; block about 850 px wide; calligraphic first capital |
| Sub-heading on the sheet | The same serif, 44 px, dark olive-black `#292919` |
| Card text | The same serif, 28 px (1.94% of the width), line height 0.97, letter-spacing −5% |
| Reading sheet | Two paper tones: `#F7F7EE` and `#DCDCD0`; square corners; no shadows |
| Top bar | 14 px medium sans, letter-spacing −1%; one white pill button on the right |
| Small link button | 14 px; paper-coloured tag; 3 px corner radius; small arrow |
| Opening title | Bold grotesque 32 px inside a thin frame, with one calligraphic syllable set in the script |
| Content column | Begins at 20% of the width; 1152 px wide at 1440 |

Typefaces seen: a commercial neo-grotesque, a commercial display serif and a script. Which of them carry Russian letters, and their licences, are recorded in `../DECISIONS.md` once the research is in.

## How it is built (for our own engineering choices)

A server-rendered app with real HTML text for every word; a WebGL scene library with a post-processing chain (bloom, noise, the engraving pass); a timeline tool whose keyframes are stored per scene; smooth scrolling; compressed GPU textures with a separate set of phone stills; compressed 3D models with baked materials; a vector-animation format for the looping interface mocks; short muted videos for the rest. The engraving pass is controlled by a fade centre point and a progress value; the same values drive the transition between scenes.

**What we take from this:** the architecture idea (one stage, one timeline per scene, one transition pass, real text on top, stills for phones). **What we do not take:** any of its code. Our engine is written from this description.

## What our cloud tools can and cannot check

The cloud test browser renders 3D in software, so it proves correctness and takes pictures, but it cannot judge smoothness. Smoothness is judged by the owner on a real phone and laptop.
