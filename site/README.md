# The proof scene

An opening, two chapters and the two melts between them: the test of whether the site can reach the reference's level before the other chapters are produced. Round four, after the owner's three reviews (see the last sections of `control-room/DECISIONS.md`).

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page: real text over a fixed stage; Russian with an English switch. The frame of the reference: a list of the twelve chapters at the bottom left (a small button on a phone), the language as a pill, and a sheet of paper that rises under each chapter and carries the content of `sources/`; over a sheet the frame turns to ink. No shade under text, no black lettering in the scenes. Every text block has one place on the screen and holds it while its part of the scene acts. Title lines are sized by script so that each line is exactly as wide as its block. In the moving version the page's words are transparent and the stage paints the same words into the scene |
| `js/stage.js` | The stage. Painted layers at different depths, and the pass that melts one scene into engraved lines and into the next. A room has a real floor (the lower part of its painting laid flat and seen in true perspective), figures stand on it by their feet, throw a shadow and are given back by the polished floor. The camera travels between named stops; its place at each stop is worked out for the window at hand and never looks past the painting's edges. Every text block is painted into the scene (so it takes the grain and melts with it); title blocks can hang inside the room, behind the figures. Layer kinds: picture, floor, words, glow, sun rays, eyelid, dust. Movements outside the scroll: floating, drifting, a periodic leap, breathing, rocking when touched. Pictures are decoded off the main thread and handed to the graphics card before their scene shows; a device that cannot keep up draws fewer pixels instead of stuttering |
| `js/scenes.js` | The scene sheets: layers, the room's floor, the figures, the stops and the camera's road, wide and narrow framing, the list of still pictures per moment |
| `js/main.js` | Reads the scroll once per frame, smooths it, and drives pictures, camera and texts from that one value. Fits the title lines. A still-picture mode for reduced motion and for devices without graphics support, with one still per moment |
| `vendor/` | three.js 0.187.0 as one file, with its licence |
| `fonts/` | NJO's brand typefaces: Oswald (display, capitals) and Manrope (text). Both under the SIL Open Font Licence, each with its licence file |
| `art/` | The painted layers, cut and compressed, and the still pictures (wide and upright, `-p`) |

Scroll map, in screen heights (the same numbers are in `css/site.css` and `js/scenes.js`): opening 0–460, melt 460–630, chapter I 630–1260, melt 1260–1430, chapter II 1430–2210.

"Narrow" means a window up to 760 px wide or any window taller than it is wide; the rule is the same in `css/site.css` and `js/main.js`.

All pictures in `art/` were generated for this project (recorded with their cost in `control-room/DECISIONS.md`); generated pictures are not exclusive property.

Run it: `python3 -m http.server 8765 --directory site`, then open `http://localhost:8765/`. Add `?mode=stills` to see the still-picture mode.

Checked in a test browser at 1440 × 810, 1920 × 1080, 1200 × 900, 1000 × 1000, 554 × 755 and 390 × 844: no page errors, no failed requests, no sideways scroll, no text past the screen's edge at any of twelve stops, both languages, the still-picture mode, a click on the captain and on the cat. Smoothness cannot be judged there (no graphics card): it is judged on the owner's phone and laptop.

The owner sees it as a private page published from this folder as it is (the licence files get a `.txt` ending there). One `meta` line in `index.html` exists only for that preview page and is removed when the production site is built.
