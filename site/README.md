# The proof scene

One opening, one chapter and the melt between them: the test of whether the site can reach the reference's level before the other eleven chapters are produced. Round three, after the owner's two reviews (see the last sections of `control-room/DECISIONS.md`).

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page: real text in normal flow over a fixed stage; Russian with an English switch. No reading sheets, no buttons, no shade under text. Every text block has one place on a shared grid and holds it while the scene acts. Title lines are sized by script so that each line is exactly as wide as its block |
| `js/stage.js` | The stage: painted layers at different depths, a camera driven by scroll, and the pass that melts one scene into engraved lines and into the next. Layer kinds: picture (with ripple, shading, multiply blending), a word of the page painted inside the scene, glow, sun rays, eyelid, dust. Movements outside the scroll: floating, drifting across the view, a periodic leap, rocking when touched |
| `js/scenes.js` | The scene sheets: layers, depths, movement, the camera's stops, a separate arrangement for upright phones, and the list of still pictures per moment |
| `js/main.js` | Reads the scroll, picks the scene and the melt progress, fades the texts in and out, fits the title lines; a still-picture mode for reduced motion and for devices without graphics support, with one still per moment |
| `vendor/` | three.js 0.187.0 as one file, with its licence |
| `fonts/` | NJO's brand typefaces: Oswald (display, capitals) and Manrope (text). Marck Script stands in for the brand's handwritten accent until that face's web licence is confirmed. All three under the SIL Open Font Licence, each with its licence file |
| `art/` | The painted layers, cut and compressed, and the still pictures (wide and upright, `-p`) |

Scroll map, in screen heights (the same numbers are in `css/site.css` and `js/scenes.js`): opening 0–460, melt 460–630, chapter I 630–1470.

Run it: `python3 -m http.server 8765 --directory site`, then open `http://localhost:8765/`. Add `?mode=stills` to see the still-picture mode.

Checked in a test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, both modes, both languages, a click on the captain. Smoothness cannot be judged there (no graphics card): it is judged on the owner's phone and laptop.

The owner sees it as a private page published from this folder as it is (the licence files get a `.txt` ending there). One `meta` line in `index.html` exists only for that preview page and is removed when the production site is built.
