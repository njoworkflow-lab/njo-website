# The proof scene

One opening, one chapter and the melt between them: the test of whether the site can reach the reference's level before the other eleven chapters are produced.

| Path | What it is |
|---|---|
| `index.html`, `css/site.css` | The page: real text in normal flow over a fixed stage; Russian with an English switch |
| `js/stage.js` | The stage: painted layers at different depths, a camera driven by scroll, and the pass that melts one scene into engraved lines and into the next scene |
| `js/scenes.js` | The scene sheets: layers, depths, movement, placing for upright phones |
| `js/main.js` | Reads the scroll, picks the scene and the melt progress; a still-picture mode for reduced motion and for devices without graphics support |
| `vendor/` | three.js 0.187.0 as one file, with its licence |
| `fonts/` | Free typefaces chosen by measurement against the reference (Inter Tight, Literata, Imperial Script for English, Great Vibes for Russian), each with its licence |
| `art/` | The painted layers of the two scenes, cut and compressed, plus one still picture per scene for the still-picture mode |

Run it: `python3 -m http.server 8765 --directory site`, then open `http://localhost:8765/`. Add `?mode=stills` to see the still-picture mode.

Checked in a test browser at 1440 × 810 and 390 × 844: no page errors, no failed requests, no sideways scroll, both modes, both languages. Smoothness cannot be judged there (no graphics card): it is judged on the owner's phone and laptop.

The owner sees it as a private page published from this folder as it is (the licence files get a `.txt` ending there). One `meta` line in `index.html` exists only for that preview page and is removed when the production site is built.
