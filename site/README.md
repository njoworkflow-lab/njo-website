# The proof scene

One opening, one chapter and the melt between them: the test of whether the site can reach the reference's level before the other eleven chapters are produced.

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page: real text in normal flow over a fixed stage; Russian with an English switch |
| `js/stage.js` | The stage: painted layers at different depths, a camera driven by scroll, and the pass that melts one scene into engraved lines and into the next scene |
| `js/scenes.js` | The scene sheets: layers, depths, movement, placing for upright phones |
| `js/main.js` | Reads the scroll, picks the scene and the melt progress; a still-picture mode for reduced motion and for devices without graphics support |
| `vendor/` | three.js 0.187.0 as one file, with its licence |
| `fonts/` | Free typefaces with Russian letters (Inter Tight, Noto Serif Display, Great Vibes), each with its licence |
| `art/` | **Stand-in layers** cut from the brand kit, for testing the engine only. Not for review |

Run it: `python3 -m http.server 8765 --directory site`, then open `http://localhost:8765/`. Add `?mode=stills` to see the still-picture mode.

Checked in a test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, both modes, both languages. Smoothness cannot be judged there (no graphics card): it is judged on the owner's phone and laptop.
